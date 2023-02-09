import { FC, useMemo, useState } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Icon, Button } from "@components";

import { AppContext } from "@context";
import { Modal } from "@components";

import { SignUpTask } from "./components/sign-up";
import { VideoQuest } from "./components/video-quest";

import st from "./complete-tasks-popup.module.css";

interface CompleteTasksPopupProps {
  isPopupOpened: boolean;
  setIsPopupOpened: React.Dispatch<React.SetStateAction<boolean>>;
}

const enum ETasks {
  SIGNUP = "sign up",
  QUEST = "quest",
  REWARD = "reward",
}

const CompleteTasksPopup: FC<CompleteTasksPopupProps> = ({
  isPopupOpened,
  setIsPopupOpened,
}) => {
  const [isQuestDone, setIsQuestDone] = useState<boolean>(false);
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const currentTask = useMemo(() => {
    if (accountInfo?.connected) {
      return ETasks.QUEST;
    }

    if (isQuestDone) {
      return ETasks.REWARD;
    }

    return ETasks.SIGNUP;
  }, [accountInfo]);

  return (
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
                  currentTask === ETasks.QUEST ||
                  currentTask === ETasks.REWARD ||
                  accountInfo?.connected,
              })}
            >
              Task 1
            </p>

            <p
              className={classnames(st.step, "c-font-12-12", {
                "c-font-color":
                  currentTask === ETasks.QUEST || accountInfo?.connected,
                "c-font-color-2":
                  currentTask === ETasks.SIGNUP && !accountInfo?.connected,
                "c-font-color-3": currentTask === ETasks.REWARD,
              })}
            >
              - Task 2
            </p>

            <p
              className={classnames(st.step, "c-font-12-12", {
                "c-font-color-2":
                  currentTask === ETasks.SIGNUP || currentTask === ETasks.QUEST,
                "c-font-color": currentTask === ETasks.REWARD,
              })}
            >
              - Reward
            </p>
          </Box>

          {currentTask === ETasks.SIGNUP && <SignUpTask />}

          {currentTask === ETasks.QUEST && <VideoQuest />}
        </div>
      </div>
    </Modal>
  );
};

export default CompleteTasksPopup;
