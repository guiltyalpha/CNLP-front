import { FC, useEffect, useMemo, useState } from "react";
import { useContextSelector } from "use-context-selector";
import { useNavigate } from "react-router-dom";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon, Button } from "@components";

import { AppContext } from "@context";
import { Modal, GetReward } from "@components";
import { ILoyaltyTask, ELoyaltyTasks, ETaskStatus } from "@models";
import { LoggerService } from "@services";
import { loyaltyService } from "@api";

import { SignUpTask } from "./components/sign-up";
import { VideoQuest } from "./components/video-quest";

import st from "./onbording.module.css";

interface OnbordingTaskProps {
  isPopupOpened: boolean;
  anchorId: string;
  setIsPopupOpened: React.Dispatch<React.SetStateAction<boolean>>;
}

const enum ETasks {
  SIGNUP = "sign up",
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

  const [signUpTask, setSignUpTask] = useState<ILoyaltyTask | null>(null);
  const [youtubeTask, setYoutubeTask] = useState<ILoyaltyTask | null>(null);
  const [completedOnboardingTask, setCompletedOnboardingTask] =
    useState<ILoyaltyTask | null>(null);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const currentTask = useMemo(() => {
    if (!accountInfo?.connected) {
      return ETasks.SIGNUP;
    }

    if (accountInfo?.connected && signUpTask?.status === ETaskStatus.ACTIVE) {
      return ETasks.REWARD_SIGN_UP;
    }

    if (
      accountInfo?.connected &&
      signUpTask?.status === ETaskStatus.DONE &&
      youtubeTask?.status === ETaskStatus.ACTIVE
    ) {
      return ETasks.YOUTUBE;
    }

    if (
      accountInfo?.connected &&
      signUpTask?.status === ETaskStatus.DONE &&
      youtubeTask?.status === ETaskStatus.DONE &&
      completedOnboardingTask?.status === ETaskStatus.ACTIVE
    ) {
      return ETasks.COMPLETED_ONBOARDING;
    }

    if (
      accountInfo?.connected &&
      signUpTask?.status === ETaskStatus.DONE &&
      youtubeTask?.status === ETaskStatus.DONE &&
      completedOnboardingTask?.status === ETaskStatus.DONE
    ) {
      return ETasks.DONE;
    }
  }, [signUpTask, youtubeTask, accountInfo]);

  const getTasksInfo = async () => {
    try {
      const { data } = await loyaltyService.getOnbordingTasks();

      data.forEach((task: ILoyaltyTask) => {
        if (task.type === ELoyaltyTasks.WATCH_VIDEO) {
          setYoutubeTask(task);
        }

        if (task.type === ELoyaltyTasks.SIGN_UP) {
          setSignUpTask(task);
        }

        if (task.type === ELoyaltyTasks.COMPLETED_ONBOARDING) {
          setCompletedOnboardingTask(task);
        }
      });
    } catch (error) {
      LoggerService.error("Error during response", error);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    getTasksInfo();
  }, []);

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
          <Trans>Complete first task and get reward</Trans>
        </Button>
      )}

      <Modal
        isOpen={isPopupOpened}
        closeByOutsideClick={false}
        handleClose={() => setIsPopupOpened(false)}
      >
        <div className={st.wrapper}>
          <div className={st.header}>
            <Box
              className={classnames(
                st.title,
                "c-font-24-26 c-fw-500 c-font-color",
              )}
              component="p"
            >
              {currentTask === ETasks.REWARD_SIGN_UP && (
                <Trans>Create Account</Trans>
              )}

              {currentTask === ETasks.YOUTUBE && <Trans>How it works?</Trans>}

              {currentTask === ETasks.COMPLETED_ONBOARDING && (
                <Trans>Let’s Start</Trans>
              )}
            </Box>

            <Button
              className="c-font-color"
              style="icon"
              type="button"
              onClick={() => setIsPopupOpened(false)}
            >
              <Icon name="menu-close" size="24" />
            </Button>
          </div>

          <div className={st.content}>
            <Box className={st.steps} mb={3}>
              <p
                className={classnames(st.step, "c-font-12-12", {
                  "c-font-color": currentTask === ETasks.SIGNUP,
                  "c-font-color-3":
                    currentTask === ETasks.REWARD_SIGN_UP ||
                    currentTask === ETasks.YOUTUBE ||
                    currentTask === ETasks.COMPLETED_ONBOARDING,
                })}
              >
                Task 1
              </p>

              <p
                className={classnames(st.step, "c-font-12-12", {
                  "c-font-color-2": currentTask === ETasks.REWARD_SIGN_UP,
                  "c-font-color": currentTask === ETasks.YOUTUBE,
                  "c-font-color-3": currentTask === ETasks.COMPLETED_ONBOARDING,
                })}
              >
                - Task 2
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
                - Reward
              </p>
            </Box>

            {currentTask === ETasks.SIGNUP && <SignUpTask data={signUpTask} />}

            {currentTask === ETasks.REWARD_SIGN_UP &&
              signUpTask?.points &&
              signUpTask && (
                <GetReward
                  points={signUpTask.points}
                  taskId={signUpTask?.id}
                  title={signUpTask.title}
                  description={signUpTask.body?.description}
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
                  isDecor={true}
                  taskId={completedOnboardingTask.id}
                  title={completedOnboardingTask.title}
                  description={completedOnboardingTask.body.description}
                  buttonText={completedOnboardingTask.body.buttonText}
                  cb={() => {
                    if (completedOnboardingTask.body.projectLink) {
                      navigate(
                        `quest/${completedOnboardingTask.body.projectLink}`,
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
