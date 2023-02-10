import { FC, useEffect, useMemo, useState } from "react";
import { useContextSelector } from "use-context-selector";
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
  REWARD_TOTAL = "reward total",
  DONE = "done",
}

export const OnbordingTask: FC<OnbordingTaskProps> = ({
  isPopupOpened,
  anchorId,
  setIsPopupOpened,
}) => {
  const [signUpTask, setSignUpTask] = useState<ILoyaltyTask | null>(null);
  const [youtubeTask, setYoutubeTask] = useState<ILoyaltyTask | null>(null);
  const [rewardTotalTask, setRewardTotalTask] = useState<ILoyaltyTask | null>(
    null,
  );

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
      rewardTotalTask?.status === ETaskStatus.ACTIVE
    ) {
      return ETasks.REWARD_TOTAL;
    }

    if (
      accountInfo?.connected &&
      signUpTask?.status === ETaskStatus.DONE &&
      youtubeTask?.status === ETaskStatus.DONE &&
      rewardTotalTask?.status === ETaskStatus.DONE
    ) {
      return ETasks.DONE;
    }

    // return ETasks.DONE;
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

        if (task.type === ELoyaltyTasks.REWARD_TOTAL) {
          setRewardTotalTask(task);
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
        // <Button
        //   className={st.button}
        //   type="button"
        //   style="primary"
        //   onClick={() => setIsPopupOpened(true)}
        // >
        //   <Trans>Explore more quests</Trans>
        // </Button>

        <a href={anchorId}>scroll</a>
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
            {/* <Icon name={"chevron-left"} /> */}

            <Box
              className={classnames(
                st.title,
                "c-font-24-26 c-fw-500 c-font-color",
              )}
              component="p"
            >
              <Trans>Create Account</Trans>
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
                    currentTask === ETasks.REWARD_TOTAL,
                })}
              >
                Task 1
              </p>

              <p
                className={classnames(st.step, "c-font-12-12", {
                  "c-font-color-2": currentTask === ETasks.REWARD_SIGN_UP,
                  "c-font-color": currentTask === ETasks.YOUTUBE,
                  "c-font-color-3": currentTask === ETasks.REWARD_TOTAL,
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
                    "c-font-color-3": currentTask === ETasks.REWARD_TOTAL,
                  },
                )}
              >
                - Reward
              </p>
            </Box>

            {currentTask === ETasks.SIGNUP && <SignUpTask data={signUpTask} />}

            {currentTask === ETasks.REWARD_SIGN_UP &&
              signUpTask?.points &&
              signUpTask?.id && (
                <GetReward
                  points={signUpTask.points}
                  taskId={signUpTask?.id}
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

            {currentTask === ETasks.REWARD_TOTAL &&
              signUpTask?.points &&
              youtubeTask?.points && (
                <GetReward
                  points={youtubeTask.points + signUpTask.points}
                  taskId={1}
                  cb={() => {
                    console.log("done");
                  }}
                />
              )}
          </div>
        </div>
      </Modal>
    </>
  );
};
