import { FC, useEffect, useState } from "react";
import { useContextSelector } from "use-context-selector";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { Icon, Button, Modal, GetReward, Auth, VideoQuest } from "@components";
import { ILoyaltyTask, ELoyaltyTasks, ETaskStatus } from "@models";
import { LoggerService } from "@services";
import { loyaltyService } from "@api";

import st from "./onbording.module.css";

// {
//   "title": "Task title",
//   "points": 50,
//   "startAt": null,
//   "endAt": null,
//   "type": "watchVideo",
//   "description": "Task description",
//   "onboardingTitle": "Onbording title",
//   "onboardingDescription": "Onbording description",
//   "videoId": "ATJKnd_mHrw",
//   "isOnboardingTask":	true
// }

interface OnbordingTaskProps {
  isPopupOpened: boolean;
  anchorId: string;
  setIsPopupOpened: React.Dispatch<React.SetStateAction<boolean>>;
}

const enum ETasks {
  SIGN_UP = "sign up",
  YOUTUBE = "youtube",
  REWARD_SIGN_UP = "reward sign up",
  COMPLETED_ONBOARDING = "completed onboarding task",
  DONE = "done",
}

export const OnbordingTask: FC<OnbordingTaskProps> = ({
  isPopupOpened,
  anchorId,
  setIsPopupOpened,
}) => {
  const navigate = useNavigate();

  const [authType, setAuthType] = useState<"login" | "sign-up">("sign-up");
  const [signUpTask, setSignUpTask] = useState<ILoyaltyTask | null>(null);
  const [youtubeTask, setYoutubeTask] = useState<ILoyaltyTask | null>(null);
  const [currentTask, setCurrentTask] = useState<ETasks | null>(null);
  const [completedOnboardingTask, setCompletedOnboardingTask] =
    useState<ILoyaltyTask | null>(null);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const getTasksInfo = async () => {
    setIsLoaded(false);

    try {
      const { data } = await loyaltyService.getOnbordingTasks();

      const youtubeTask = data.find(
        (task: ILoyaltyTask) => task.type === ELoyaltyTasks.WATCH_VIDEO,
      );
      const signUpTask = data.find(
        (task: ILoyaltyTask) => task.type === ELoyaltyTasks.SIGN_UP,
      );
      const completedOnboardingTask = data.find(
        (task: ILoyaltyTask) =>
          task.type === ELoyaltyTasks.COMPLETED_ONBOARDING,
      );

      if (youtubeTask !== -1) {
        setYoutubeTask(youtubeTask);
      }

      if (signUpTask !== -1) {
        setSignUpTask(signUpTask);
      }

      if (completedOnboardingTask !== -1) {
        setCompletedOnboardingTask(completedOnboardingTask);
      }
    } catch (error) {
      LoggerService.error("Error during response", error);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    if (!isLoaded) {
      return;
    }

    if (!accountInfo?.connected) {
      setCurrentTask(ETasks.SIGN_UP);

      return;
    }

    if (accountInfo?.connected && signUpTask?.status === ETaskStatus.ACTIVE) {
      setCurrentTask(ETasks.REWARD_SIGN_UP);

      return;
    }

    if (
      accountInfo?.connected &&
      signUpTask?.status === ETaskStatus.DONE &&
      youtubeTask?.status === ETaskStatus.ACTIVE
    ) {
      setCurrentTask(ETasks.YOUTUBE);

      return;
    }

    if (
      accountInfo?.connected &&
      signUpTask?.status === ETaskStatus.DONE &&
      youtubeTask?.status === ETaskStatus.DONE &&
      completedOnboardingTask?.status === ETaskStatus.ACTIVE
    ) {
      setCurrentTask(ETasks.COMPLETED_ONBOARDING);

      return;
    }

    if (
      accountInfo?.connected &&
      signUpTask?.status === ETaskStatus.DONE &&
      youtubeTask?.status === ETaskStatus.DONE &&
      completedOnboardingTask?.status === ETaskStatus.DONE
    ) {
      setIsPopupOpened(false);
      setCurrentTask(ETasks.DONE);
    }
  }, [signUpTask, youtubeTask, completedOnboardingTask]);

  useEffect(() => {
    getTasksInfo();
  }, [accountInfo?.connected]);

  return (
    <>
      {currentTask === ETasks.DONE ? (
        <a className={st.anchor} href={`#${anchorId}`}>
          <Trans>Explore more quests</Trans>
        </a>
      ) : (
        <Button
          className={st.button}
          type="button"
          style="primary"
          loading={!isLoaded}
          onClick={() => setIsPopupOpened(true)}
        >
          <p>
            <Trans>Complete</Trans>{" "}
            <span className={st["mobile-hide"]}>
              <Trans>first</Trans>
            </span>{" "}
            <Trans>task and get reward</Trans>
          </p>
        </Button>
      )}

      <Modal
        isOpen={
          isPopupOpened && currentTask !== null && currentTask !== ETasks.DONE
        }
        closeByOutsideClick={false}
        handleClose={() => setIsPopupOpened(false)}
      >
        <div className={st.wrapper}>
          <div className={st.header}>
            {(currentTask === ETasks.SIGN_UP ||
              currentTask === ETasks.REWARD_SIGN_UP) && (
              <Box
                className={classnames(
                  st.title,
                  "c-font-24-26 c-fw-500 c-font-color",
                )}
                component="p"
              >
                <Trans>Create Account</Trans>
              </Box>
            )}

            {currentTask === ETasks.YOUTUBE && (
              <Box
                className={classnames(
                  st.title,
                  "c-font-24-26 c-fw-500 c-font-color",
                )}
                component="p"
              >
                <Trans>How it works?</Trans>
              </Box>
            )}

            {currentTask === ETasks.COMPLETED_ONBOARDING && (
              <Box
                className={classnames(
                  st.title,
                  "c-font-24-26 c-fw-500 c-font-color",
                )}
                component="p"
              >
                <Trans>Let’s Start</Trans>
              </Box>
            )}

            <Button
              className={classnames(st.close, "c-font-color")}
              style="icon"
              type="button"
              onClick={() => setIsPopupOpened(false)}
            >
              <Icon name="menu-close" size="24" />
            </Button>
          </div>

          <div className={st.content}>
            {currentTask !== null && (
              <Box className={st.steps} mb={3}>
                <p
                  className={classnames(st.step, "c-font-12-12", {
                    "c-font-color": currentTask === ETasks.SIGN_UP,
                    "c-font-color-3":
                      currentTask === ETasks.REWARD_SIGN_UP ||
                      currentTask === ETasks.YOUTUBE ||
                      currentTask === ETasks.COMPLETED_ONBOARDING,
                  })}
                >
                  <Trans>Task 1</Trans>
                </p>

                <p
                  className={classnames(st.step, "c-font-12-12", {
                    "c-font-color-2":
                      currentTask === ETasks.REWARD_SIGN_UP ||
                      currentTask === ETasks.SIGN_UP,
                    "c-font-color": currentTask === ETasks.YOUTUBE,
                    "c-font-color-3":
                      currentTask === ETasks.COMPLETED_ONBOARDING,
                  })}
                >
                  - <Trans>Task 2</Trans>
                </p>

                <p
                  className={classnames(
                    st.step,
                    "c-font-12-12",
                    "c-font-color-2",
                    {
                      "c-font-color-3":
                        currentTask === ETasks.COMPLETED_ONBOARDING,
                    },
                  )}
                >
                  - <Trans>Reward</Trans>
                </p>
              </Box>
            )}

            {currentTask === ETasks.SIGN_UP && (
              <Auth
                authHeader={
                  <>
                    {signUpTask?.body.onboardingTitle && (
                      <Box
                        className="c-font-20-24 c-fw-500 c-font-color"
                        component="h3"
                      >
                        {signUpTask.body.onboardingTitle}
                      </Box>
                    )}

                    {signUpTask?.body.onboardingDescription && (
                      <Box
                        className="c-font-16-22 c-font-color"
                        component="p"
                        mb={{ xs: 3 }}
                      >
                        {signUpTask.body.onboardingDescription}
                      </Box>
                    )}
                  </>
                }
                twitterButtonText={
                  authType === "sign-up" ? "Sign Up via Twitter" : "Twitter"
                }
                discordButtonText={
                  authType === "sign-up" ? "Sign Up via Discord" : "Discord"
                }
                googleButtonText={
                  authType === "sign-up" ? "Sign Up via Google" : "Google"
                }
                authFooter={
                  <Box
                    className="c-font-20-24 c-fw-500 c-font-color"
                    component="p"
                    mb={{ xs: 2, md: 3 }}
                  >
                    {authType === "sign-up"
                      ? "Already have an account?"
                      : "No account?"}{" "}
                    <Button
                      style="link"
                      type="button"
                      onClick={() =>
                        setAuthType(
                          authType === "sign-up" ? "login" : "sign-up",
                        )
                      }
                      className={classnames(st.link, "c-font-color-3")}
                    >
                      {authType === "sign-up" ? "Login" : "Create one!"}
                    </Button>
                  </Box>
                }
              />
            )}

            {currentTask === ETasks.REWARD_SIGN_UP &&
              signUpTask?.points &&
              signUpTask && (
                <GetReward
                  points={signUpTask.points}
                  taskId={signUpTask?.id}
                  title={""}
                  description={
                    "Congrats! 🎉 You've completed your first task and got points! Continue to get reward!"
                  }
                  buttonText="Continue"
                  cb={() => {
                    setSignUpTask({
                      ...signUpTask,
                      body: {
                        ...signUpTask.body,
                      },
                      status: ETaskStatus.DONE,
                    });
                  }}
                />
              )}

            {currentTask === ETasks.YOUTUBE &&
              youtubeTask?.points &&
              youtubeTask?.id && (
                <VideoQuest
                  data={youtubeTask}
                  title={youtubeTask.body.onboardingTitle}
                  description={youtubeTask.body.onboardingDescription}
                  cb={() => {
                    setYoutubeTask({
                      ...youtubeTask,
                      body: {
                        ...youtubeTask.body,
                      },
                      status: ETaskStatus.DONE,
                    });
                  }}
                />
              )}

            {currentTask === ETasks.COMPLETED_ONBOARDING &&
              signUpTask?.points &&
              youtubeTask?.points &&
              completedOnboardingTask && (
                <GetReward
                  points={youtubeTask.points + signUpTask.points}
                  preHead="TOTAL"
                  isDecor={true}
                  taskId={completedOnboardingTask.id}
                  title={completedOnboardingTask.title}
                  description={completedOnboardingTask.body.description}
                  buttonText={completedOnboardingTask.body.buttonText}
                  cb={() => {
                    if (completedOnboardingTask.body.linkTitle) {
                      navigate(
                        `/quest/${completedOnboardingTask.body.linkTitle}`,
                      );

                      return;
                    }

                    setIsPopupOpened(false);
                  }}
                />
              )}
          </div>
        </div>
      </Modal>
    </>
  );
};
