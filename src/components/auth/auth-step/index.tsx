import { FC, ReactNode } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";

import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";
import { DiscordLogin, TwitterLogin, GoogleLogin } from "@components";
import { TSocialAuthType, TSocialDataType } from "@models";

import st from "./auth-step.module.css";

interface AuthStepProps {
  header: ReactNode;
  twitterButtonText: string;
  discordButtonText: string;
  googleButtonText: string;
  footer: ReactNode;
  handleAuth: (data: TSocialDataType, type: TSocialAuthType) => Promise<void>;
}

export const AuthStep: FC<AuthStepProps> = ({
  header,
  twitterButtonText,
  discordButtonText,
  googleButtonText,
  footer,
  handleAuth,
}) => {
  const setIsSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.setIsSocialAuthLoaded,
  );
  const isSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.isSocialAuthLoaded,
  );

  const clickInitFn = () => {
    if (setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(false);
    }
  };

  return (
    <>
      {header}

      <Box className={st.buttons} mb={{ xs: 2, md: 3 }}>
        <TwitterLogin
          className={classnames(st.button, st["button-twitter"])}
          text={twitterButtonText}
          handleData={(data: TSocialDataType) => {
            handleAuth(data, "twitter");
          }}
          isSocialLoaded={isSocialAuthLoaded}
          iconSize="24"
          clickInitFn={clickInitFn}
        />

        <DiscordLogin
          className={classnames(st.button, st["button-discord"])}
          text={discordButtonText}
          handleData={(data: TSocialDataType) => {
            handleAuth(data, "discord");
          }}
          isSocialLoaded={isSocialAuthLoaded}
          iconSize="24"
          clickInitFn={clickInitFn}
        />

        <GoogleLogin
          className={classnames(st.button, st["button-google"])}
          text={googleButtonText}
          handleData={(data: TSocialDataType) => {
            handleAuth(data, "google");
          }}
          isSocialLoaded={isSocialAuthLoaded}
          iconSize="24"
          clickInitFn={clickInitFn}
        />
      </Box>

      {footer}
    </>
  );
};
