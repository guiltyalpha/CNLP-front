import { FC, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { t, Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { Icon, Button, Modal, GetReward, Auth, VideoQuest } from "@components";
import { ILoyaltyTask, ELoyaltyTasks, ETaskStatus } from "@models";
import { LoggerService } from "@services";
import { loyaltyService } from "@api";

const enum ETasks {
  SIGN_UP = "sign up",
  YOUTUBE = "youtube",
  REWARD_SIGN_UP = "reward sign up",
  COMPLETED_ONBOARDING = "completed onboarding task",
  DONE = "done",
}

import st from "./onbording-popup.module.css";
import { amplitude } from "@analytics";

interface indexProps {
  className?: string;
}

export const OnbordingPopup: FC<indexProps> = ({ className }) => {
  const navigate = useNavigate();

  const [authType, setAuthType] = useState<"login" | "sign-up">("sign-up");
  const [signUpTask, setSignUpTask] = useState<ILoyaltyTask | null>(null);
  const [youtubeTask, setYoutubeTask] = useState<ILoyaltyTask | null>(null);
  const [currentTask, setCurrentTask] = useState<ETasks | null>(null);
  const [completedOnboardingTask, setCompletedOnboardingTask] =
    useState<ILoyaltyTask | null>(null);

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const getAccountInfo = useContextSelector(
    AppContext,
    state => state.getUserInitialInfo,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const isOnbordingPopupOpen = useContextSelector(
    AppContext,
    state => state.isOnbordingPopupOpen,
  );

  const onbordingPopupFlow = useContextSelector(
    AppContext,
    state => state.onbordingPopupFlow,
  );

  const isObrodringPopupDataLoaded = useContextSelector(
    AppContext,
    state => state.isObrodringPopupDataLoaded,
  );

  const setIsObrodringPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsOnbordingPopupOpen,
  );

  const setOnbordingPopupFlow = useContextSelector(
    AppContext,
    state => state.setOnbordingPopupFlow,
  );

  const setIsObrodringTaskDone = useContextSelector(
    AppContext,
    state => state.setIsObrodringTaskDone,
  );

  const setIsObrodringPopupDataLoaded = useContextSelector(
    AppContext,
    state => state.setIsObrodringPopupDataLoaded,
  );

  const getTasksInfo = async () => {
    if (!setIsObrodringPopupDataLoaded) {
      return;
    }

    setIsObrodringPopupDataLoaded(false);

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
      setIsObrodringPopupDataLoaded(true);
    }
  };

  useEffect(() => {
    if (!isObrodringPopupDataLoaded) {
      return;
    }

    if (!accountInfo?.connected && setIsObrodringTaskDone) {
      setCurrentTask(ETasks.SIGN_UP);
      setIsObrodringTaskDone(false);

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
      completedOnboardingTask?.status === ETaskStatus.DONE &&
      setIsObrodringPopupOpen &&
      setOnbordingPopupFlow &&
      setIsObrodringTaskDone
    ) {
      setIsObrodringPopupOpen(false);
      setOnbordingPopupFlow("auth");
      setIsObrodringTaskDone(true);
      setCurrentTask(ETasks.DONE);
    }
  }, [
    signUpTask,
    youtubeTask,
    completedOnboardingTask,
    isObrodringPopupDataLoaded,
    accountInfo?.connected,
  ]);

  useEffect(() => {
    if (accountInfo?.connected) {
      getTasksInfo();
    }
  }, [accountInfo?.connected]);

  return (
    <Modal
      isOpen={
        isOnbordingPopupOpen !== undefined &&
        isOnbordingPopupOpen &&
        currentTask !== null &&
        currentTask !== ETasks.DONE
      }
      closeByOutsideClick={false}
      handleClose={() => {
        if (
          setIsObrodringPopupOpen !== undefined &&
          setOnbordingPopupFlow !== undefined
        ) {
          setIsObrodringPopupOpen(false);
          setOnbordingPopupFlow("auth");
        }
      }}
    >
      <div className={st.wrapper}>
        <div className={st.header}>
          {(currentTask === ETasks.SIGN_UP ||
            currentTask === ETasks.REWARD_SIGN_UP) &&
            onbordingPopupFlow === "task" && (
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

          {(currentTask === ETasks.SIGN_UP ||
            currentTask === ETasks.REWARD_SIGN_UP) &&
            onbordingPopupFlow === "auth" && (
              <Box
                className={classnames(
                  st.title,
                  "c-font-24-26 c-fw-500 c-font-color",
                )}
                component="p"
              >
                <Trans>Welcome to AlphaQuest</Trans>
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
            onClick={() => {
              if (
                setIsObrodringPopupOpen !== undefined &&
                setOnbordingPopupFlow !== undefined
              ) {
                setIsObrodringPopupOpen(false);
                setOnbordingPopupFlow("auth");
              }
            }}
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
                  "c-font-color-3": currentTask === ETasks.COMPLETED_ONBOARDING,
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
              twitterButtonText={"Twitter"}
              discordButtonText={"Discord"}
              googleButtonText={"Google"}
              authFooter={
                <Box
                  className="c-font-20-24 c-fw-500 c-font-color"
                  component="p"
                  mb={{ xs: 2, md: 3 }}
                >
                  {authType === "sign-up"
                    ? t({
                        id: "Already have an account?",
                        message: "Already have an account?",
                      })
                    : t({ id: "No account?", message: "No account?" })}{" "}
                  <Button
                    style="link"
                    type="button"
                    onClick={() =>
                      setAuthType(authType === "sign-up" ? "login" : "sign-up")
                    }
                    className={classnames(st.link, "c-font-color-3")}
                  >
                    {authType === "sign-up"
                      ? t({ id: "Login", message: "Login" })
                      : t({ id: "Create one!", message: "Create one!" })}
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
                preTitle={
                  onbordingPopupFlow === "task"
                    ? ""
                    : t({
                        id: "Here you can get rewards by completing tasks.",
                        message:
                          "Here you can get rewards by completing tasks.",
                      })
                }
                preTitleDesc={
                  onbordingPopupFlow === "task"
                    ? ""
                    : t({
                        id: "You’ve already completed your first task by registering on site and got first 20 points.",
                        message:
                          "You’ve already completed your first task by registering on site and got first 20 points.",
                      })
                }
                description={
                  onbordingPopupFlow === "task"
                    ? t({
                        id: "Congrats! 🎉 You've completed your first task and got points! Continue to get reward!",
                        message:
                          "Congrats! 🎉 You've completed your first task and got points! Continue to get reward!",
                      })
                    : t({
                        id: "To get rewards – climb the quest scoreboard by earning more points, the higher place – the bigger reward",
                        message:
                          "To get rewards – climb the quest scoreboard by earning more points, the higher place – the bigger reward`",
                      })
                }
                buttonText={t({ id: "Continue", message: "Continue" })}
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
                preHead={t({ message: "TOTAL", id: "TOTAL" })}
                isDecor={true}
                taskId={completedOnboardingTask.id}
                title={completedOnboardingTask.title}
                description={completedOnboardingTask.body.description}
                buttonText={completedOnboardingTask.body.buttonText}
                cb={async () => {
                  if (completedOnboardingTask.body.linkTitle) {
                    navigate(
                      `/quest/${completedOnboardingTask.body.linkTitle}`,
                    );
                  }

                  if (
                    setIsObrodringPopupOpen !== undefined &&
                    setOnbordingPopupFlow !== undefined
                  ) {
                    setIsObrodringPopupOpen(false);
                    setOnbordingPopupFlow("auth");
                  }

                  setCompletedOnboardingTask({
                    ...completedOnboardingTask,
                    status: ETaskStatus.DONE,
                  });

                  if (!getAccountInfo) {
                    return;
                  }
                  const data = await getAccountInfo();

                  amplitude.captureEvent({
                    eventType: "quest_task_done",
                    eventOptions: {
                      task_name: "Onboarding task",
                      task_points: completedOnboardingTask.points,
                      quest_points_sum: 0,
                      previous_page: prevLocation?.current || "unknown",
                      current_page: location.pathname,
                      is_wallet_connected: Boolean(isWalletConnected),
                      is_logined: Boolean(data?.connected),
                      utm_source: sourceInfo?.utm_source || "unknown",
                      utm_medium: sourceInfo?.utm_medium || "unknown",
                      utm_campaign: sourceInfo?.utm_campaign || "unknown",
                      user_creation_time:
                        data?.investorCreatingTime || "unknown",
                      active_quests: data?.activeQuests || 0,
                    },
                    userId: accountInfo?.analytics_id,
                  });
                }}
              />
            )}
        </div>
      </div>
    </Modal>
  );
};
