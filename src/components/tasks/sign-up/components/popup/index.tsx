import { FC, useMemo, useState } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { Icon, Button, Modal, GetReward, Auth } from "@components";
import { ILoyaltyTask, ETaskStatus } from "@models";

import st from "./popup.module.css";

interface PopupProps {
  isPopupOpened: boolean;
  signUpTask: ILoyaltyTask | null;
  isLoaded: boolean;
  setIsPopupOpened: React.Dispatch<React.SetStateAction<boolean>>;
  confirmFlow: () => Promise<void>;
}

const enum ETasks {
  SIGN_UP = "sign up",
  REWARD_SIGN_UP = "reward sign up",
}

export const Popup: FC<PopupProps> = ({
  isPopupOpened,
  signUpTask,
  isLoaded,
  setIsPopupOpened,
  confirmFlow,
}) => {
  const [authType, setAuthType] = useState<"login" | "sign-up">("sign-up");

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const currentTask = useMemo(() => {
    if (!accountInfo?.connected) {
      return ETasks.SIGN_UP;
    }

    if (
      accountInfo?.connected &&
      signUpTask &&
      signUpTask?.status === ETaskStatus.ACTIVE
    ) {
      return ETasks.REWARD_SIGN_UP;
    }
  }, [signUpTask, accountInfo]);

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
            <Trans>Create Account</Trans>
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
          {currentTask === ETasks.SIGN_UP && (
            <Auth
              authHeader={
                <>
                  <Box
                    className="c-font-20-24 c-fw-500 c-font-color"
                    component="h3"
                    mb={{ xs: 1 }}
                  >
                    To get rewards
                  </Box>

                  <Box
                    className="c-font-16-22 c-font-color"
                    component="p"
                    mb={{ xs: 3 }}
                  >
                    <Trans>
                      Climb the quest scoreboard by earning points, complete
                      tasks to get points, the higher place - the bigger reward.
                      Create account to get your first points.
                    </Trans>
                  </Box>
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
                      setAuthType(authType === "sign-up" ? "login" : "sign-up")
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
                title={signUpTask.title}
                description={signUpTask.body?.description}
                buttonText="Continue"
                outLoaded={isLoaded}
                completeFunction={confirmFlow}
              />
            )}
        </div>
      </div>
    </Modal>
  );
};
