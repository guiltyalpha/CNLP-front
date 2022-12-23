import { useEffect, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, Link, Navigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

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

import st from "./login.module.css";

export const Login = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const setIsSocialAuthLoaded = useContextSelector(AppContext, state => state.setIsSocialAuthLoaded);
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const isSocialAuthLoaded = useContextSelector(AppContext, state => state.isSocialAuthLoaded);
  const socialAuth = useContextSelector(AppContext, state => state.socialAuth);
  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);

  const handleAuth = (data: TSocialDataType, type: TSocialAuthType) => {
    if(!socialAuth) {
      return;
    }

    if(data.error && setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(true);

      return;
    }

    socialAuth(data, type);
  };

  const clickInitFn = () => {
    if(setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(false);
    }
  };

  useEffect(() => {
    return () => {
      componentMounted.current = false;

      if(prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  if(accountInfo?.connected) {
    return (
      <div className="background-other">
        <Navigate to="/account" />
      </div>
    );
  }

  return (
    <div className="background-other">
      <Helmet>
        <title>Login</title>
      </Helmet>

      <Box
        className={ classnames(st.container) }
        mt={ 5 }
        mb={ 5 }
      >
        <Box
          className={ classnames(st.header, "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color") }
          component="h3"
          mb={ { xs: 1 } }
        >Welcome to AlphaLoyalty</Box>

        <Box
          className={ classnames(st.header, "c-font-20-24 c-fw-500 c-font-color") }
          component="p"
          mb={ { xs: 2, md: 3 } }
        >Login with</Box>

        <Box
          className={ st.buttons }
          mb={ { xs: 2, md: 3 } }
        >
          <TwitterLogin
            className={ classnames(st.button, st["button-twitter"]) }
            text="Twitter"
            handleData={ (data: TSocialDataType) => {
              handleAuth(data, "twitter");
            } }
            isSocialLoaded={ isSocialAuthLoaded }
            iconSize="24"
            clickInitFn={ clickInitFn }
          />

          <DiscordLogin
            className={ classnames(st.button, st["button-discord"]) }
            text="Discord"
            handleData={ (data: TSocialDataType) => {
              handleAuth(data, "discord");
            } }
            isSocialLoaded={ isSocialAuthLoaded }
            iconSize="24"
            clickInitFn={ clickInitFn }
          />

          <GoogleLogin
            className={ classnames(st.button, st["button-google"]) }
            text="Google"
            handleData={ (data: TSocialDataType) => {
              handleAuth(data, "google");
            } }
            isSocialLoaded={ isSocialAuthLoaded }
            iconSize="24"
            clickInitFn={ clickInitFn }
          />
        </Box>

        <Box
          className={ classnames(st.header, "c-font-20-24 c-fw-500 c-font-color") }
          component="p"
          mb={ { xs: 2, md: 3 } }
        >No account? <Link to="/sign-up" className={ classnames(st.link, "c-font-color-3") }>Create one!</Link></Box>
      </Box>
    </div>
  );
};
