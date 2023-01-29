import { Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import {
  DiscordLogin,
  TwitterLogin,
  GoogleLogin,
  EmailLogin,
} from "@components";
import { TSocialDataType, TSocialAuthType } from "@models";

import st from "../../sign-up.module.css";

type Props = {
  handleAuth: (data: TSocialDataType, type: TSocialAuthType) => Promise<void>;
  handleEmailAuth: () => void;
};

export const SignUpStep = ({ handleAuth, handleEmailAuth }: Props) => {
  const setIsSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.setIsSocialAuthLoaded,
  );
  const isSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.isSocialAuthLoaded,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const clickInitFn = () => {
    if (setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(false);
    }
  };

  return (
    <>
      <Box
        className={classnames(
          st.header,
          "c-font-24-26 c-sm-font-32-38 c-fw-500 c-font-color",
        )}
        component="h3"
        mb={{ xs: 1 }}
      >
        <Trans>Join AlphaQuest</Trans>
      </Box>

      <Box
        className={classnames(st.header, "c-font-20-24 c-fw-500 c-font-color")}
        component="p"
        mb={{ xs: 3 }}
      >
        <Trans>To create an account, select the registration method</Trans>
      </Box>

      <Box className={st.buttons} mb={{ xs: 2, md: 3 }}>
        {!accountInfo?.connected && (
          <>
            <TwitterLogin
              className={classnames(st.button, st["button-twitter"])}
              text="Sign Up via Twitter"
              handleData={(data: TSocialDataType) => {
                handleAuth(data, "twitter");
              }}
              isSocialLoaded={isSocialAuthLoaded}
              iconSize="24"
              clickInitFn={clickInitFn}
            />

            <DiscordLogin
              className={classnames(st.button, st["button-discord"])}
              text="Sign Up via Discord"
              handleData={(data: TSocialDataType) => {
                handleAuth(data, "discord");
              }}
              isSocialLoaded={isSocialAuthLoaded}
              iconSize="24"
              clickInitFn={clickInitFn}
            />

            <GoogleLogin
              className={classnames(st.button, st["button-google"])}
              text="Sign Up via Google"
              handleData={(data: TSocialDataType) => {
                handleAuth(data, "google");
              }}
              isSocialLoaded={isSocialAuthLoaded}
              iconSize="24"
              clickInitFn={clickInitFn}
            />

            <EmailLogin
              className={classnames(st.button, st["button-email"])}
              text="Sign Up via Email"
              isSocialLoaded={isSocialAuthLoaded}
              iconSize="24"
              clickInitFn={handleEmailAuth}
            />
          </>
        )}
      </Box>

      <Box
        className={classnames(st.header, "c-font-20-24 c-fw-500 c-font-color")}
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>Already have an account?</Trans>{" "}
        <Link to="/login" className={classnames(st.link, "c-font-color-3")}>
          <Trans>Login</Trans>
        </Link>
      </Box>
    </>
  );
};
