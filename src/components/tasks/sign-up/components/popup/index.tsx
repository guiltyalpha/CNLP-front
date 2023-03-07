import { FC, useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { t, Trans } from "@lingui/macro";

import { Icon, Button, Modal, Auth } from "@components";

import st from "./popup.module.css";

interface PopupProps {
  isPopupOpened: boolean;
  setIsPopupOpened: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Popup: FC<PopupProps> = ({ isPopupOpened, setIsPopupOpened }) => {
  const [authType, setAuthType] = useState<"login" | "sign-up">("sign-up");

  return (
    <Modal
      isOpen={isPopupOpened}
      closeByOutsideClick={false}
      handleClose={() => setIsPopupOpened(false)}
    >
      <div className={st.wrapper}>
        <div className={st.header}>
          {authType === "sign-up" && (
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

          {authType === "login" && (
            <Box
              className={classnames(
                st.title,
                "c-font-24-26 c-fw-500 c-font-color",
              )}
              component="p"
            >
              <Trans>Login</Trans>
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
          <Auth
            authHeader={
              <>
                <Box
                  className="c-font-20-24 c-fw-500 c-font-color"
                  component="h3"
                  mb={{ xs: 1 }}
                >
                  <Trans>To get rewards</Trans>
                </Box>

                <Box
                  className="c-font-16-22 c-font-color"
                  component="p"
                  mb={{ xs: 3 }}
                >
                  <Trans>
                    Climb the quest scoreboard by earning points, complete tasks
                    to get points, the higher place - the bigger reward. Create
                    account to get your first points.
                  </Trans>
                </Box>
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
        </div>
      </div>
    </Modal>
  );
};
