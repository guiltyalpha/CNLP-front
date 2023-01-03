import { Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";
import {
  DiscordLogin,
  TwitterLogin,
  GoogleLogin,
} from "@components";
import {
  TSocialDataType,
  TSocialAuthType,
} from "@models";

import st from "../../sign-up.module.css";

export const SignUpStep = () => {
  const setIsSocialAuthLoaded = useContextSelector(AppContext, state => state.setIsSocialAuthLoaded);
  const isSocialAuthLoaded = useContextSelector(AppContext, state => state.isSocialAuthLoaded);
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const socialAuth = useContextSelector(AppContext, state => state.socialAuth);

  const handleAuth = (data: TSocialDataType, type: TSocialAuthType) => {
    if(!socialAuth) {
      return;
    }

    socialAuth(data, type);
  };

  const clickInitFn = () => {
    if(setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(false);
    }
  };

  return (
    <>
      <Box
        className={ classnames(st.header, "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color") }
        component="h3"
        mb={ { xs: 1 } }
      >Join AlphaLoyalty</Box>

      <Box
        className={ classnames(st.header, "c-font-20-24 c-fw-500 c-font-color") }
        component="p"
        mb={ { xs: 2, md: 3 } }
      >To create an account, select the registration method</Box>

      <Box
        className={ st.buttons }
        mb={ { xs: 2, md: 3 } }
      >
        { !accountInfo?.connected && (
          <>
            <TwitterLogin
              className={ classnames(st.button, st["button-twitter"]) }
              text="Sign Up via Twitter"
              handleData={ (data: TSocialDataType) => {
                handleAuth(data, "twitter");
              } }
              isSocialLoaded={ isSocialAuthLoaded }
              iconSize="24"
              clickInitFn={ clickInitFn }
            />

            <DiscordLogin
              className={ classnames(st.button, st["button-discord"]) }
              text="Sign Up via Discord"
              handleData={ (data: TSocialDataType) => {
                handleAuth(data, "discord");
              } }
              isSocialLoaded={ isSocialAuthLoaded }
              iconSize="24"
              clickInitFn={ clickInitFn }
            />

            <GoogleLogin
              className={ classnames(st.button, st["button-google"]) }
              text="Sign Up via Google"
              handleData={ (data: TSocialDataType) => {
                handleAuth(data, "google");
              } }
              isSocialLoaded={ isSocialAuthLoaded }
              iconSize="24"
              clickInitFn={ clickInitFn }
            />
          </>
        ) }
      </Box>

      <Box
        className={ classnames(st.header, "c-font-20-24 c-fw-500 c-font-color") }
        component="p"
        mb={ { xs: 2, md: 3 } }
      >Already have an account? <Link to="/login" className={ classnames(st.link, "c-font-color-3") }>Login</Link></Box>
    </>
  );
};
