import { useContextSelector } from "use-context-selector";
import { Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { DiscordLogin, TwitterLogin, GoogleLogin } from "@components";
import { TSocialAuthType, TSocialDataType } from "@models";

import st from "./init-step.module.css";

type Props = {
  handleAuth: (data: TSocialDataType, type: TSocialAuthType) => Promise<void>;
};

export const InitStep = ({ handleAuth }: Props) => {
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
      <Box
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={{ xs: 1 }}
      >
        <Trans>Welcome to AlphaLoyalty</Trans>
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>Login with</Trans>
      </Box>

      <Box className={st.buttons} mb={{ xs: 2, md: 3 }}>
        <TwitterLogin
          className={classnames(st.button, st["button-twitter"])}
          text="Twitter"
          handleData={(data: TSocialDataType) => {
            handleAuth(data, "twitter");
          }}
          isSocialLoaded={isSocialAuthLoaded}
          iconSize="24"
          clickInitFn={clickInitFn}
        />

        <DiscordLogin
          className={classnames(st.button, st["button-discord"])}
          text="Discord"
          handleData={(data: TSocialDataType) => {
            handleAuth(data, "discord");
          }}
          isSocialLoaded={isSocialAuthLoaded}
          iconSize="24"
          clickInitFn={clickInitFn}
        />

        <GoogleLogin
          className={classnames(st.button, st["button-google"])}
          text="Google"
          handleData={(data: TSocialDataType) => {
            handleAuth(data, "google");
          }}
          isSocialLoaded={isSocialAuthLoaded}
          iconSize="24"
          clickInitFn={clickInitFn}
        />
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>No account?</Trans>{" "}
        <Link to="/sign-up" className={classnames(st.link, "c-font-color-3")}>
          <Trans>Create one!</Trans>
        </Link>
      </Box>
    </>
  );
};
