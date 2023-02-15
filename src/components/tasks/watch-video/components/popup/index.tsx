import { FC, useEffect, useState } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { Icon, Button, Modal, VideoQuest } from "@components";
import { ILoyaltyTask, ETaskStatus } from "@models";

import st from "./popup.module.css";

interface PopupProps {
  isPopupOpened: boolean;
  watchVideoTask: ILoyaltyTask | null;
  isLoaded: boolean;
  setIsPopupOpened: React.Dispatch<React.SetStateAction<boolean>>;
  confirmFlow: () => Promise<void>;
}

const enum ETasks {
  YOUTUBE = "youtube",
  REWARD_SIGN_UP = "reward sign up",
}

export const Popup: FC<PopupProps> = ({
  isPopupOpened,
  watchVideoTask,
  isLoaded,
  setIsPopupOpened,
  confirmFlow,
}) => {
  const [currentTask, setCurrentTask] = useState<ETasks | null>(null);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  useEffect(() => {
    if (
      isLoaded &&
      accountInfo?.connected &&
      watchVideoTask?.status === ETaskStatus.DONE
    ) {
      setIsPopupOpened(false);
    }

    if (
      isLoaded &&
      accountInfo?.connected &&
      watchVideoTask?.status === ETaskStatus.ACTIVE
    ) {
      setCurrentTask(ETasks.YOUTUBE);

      return;
    }
  }, [accountInfo, watchVideoTask, isLoaded]);

  return (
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
            <Trans>How it works</Trans>
          </Box>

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
          {currentTask === ETasks.YOUTUBE &&
            watchVideoTask?.points &&
            watchVideoTask?.id && (
              <VideoQuest
                data={watchVideoTask}
                outLoaded={isLoaded}
                completeFunction={confirmFlow}
              />
            )}
        </div>
      </div>
    </Modal>
  );
};
