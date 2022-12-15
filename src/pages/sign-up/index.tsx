import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { AppContext } from "@context";
import { Loader, Icon } from "@components";

import st from "./sign-up.module.css";

export const SignUp = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const loginSocial = useContextSelector(AppContext, state => state.loginSocial);
  const socialAuth = useContextSelector(AppContext, state => state.socialAuth);
  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const handleLogin = (type: "twitter" | "discord") => {
    if(!loginSocial) {
      return;
    }

    loginSocial(type);
  };

  useEffect(() => {
    return () => {
      componentMounted.current = false;

      if(prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  const handleStorageChange = (e: any) => {
    let type: "twitter" | "discord" = "twitter";

    if(e.key === "discordCode") {
      type = "discord";
    }

    const { newValue: code } = e;

    if((e.key === "discordCode" || e.key === "twitterCode") && code && code !== "true" && socialAuth) {
      socialAuth(code, type);
    }
  };

  useEffect(() => {
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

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
        { !isLoaded ? (
          <Loader />
        ) : (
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
              <button
                className={ classnames(st.button, st["button-twitter"]) }
                onClick={ () => handleLogin("twitter") }
              >
                <Icon
                  name="twitter"
                  size="24"
                />

                <Box
                  className="c-font-16-22 c-fw-500 c-font-color"
                  ml={ 2 }
                >Sign Up via Twitter</Box>
              </button>

              <button
                className={ classnames(st.button, st["button-discord"]) }
                onClick={ () => handleLogin("discord") }
              >
                <Icon
                  name="discord"
                  size="24"
                />

                <Box
                  className="c-font-16-22 c-fw-500 c-font-color"
                  ml={ 2 }
                >Sign Up via Discord</Box>
              </button>
            </Box>

            <Box
              className={ classnames(st.header, "c-font-20-24 c-fw-500 c-font-color") }
              component="p"
              mb={ { xs: 2, md: 3 } }
            >Already have an account? Login? <Link to="/login" className={ classnames(st.link, "c-font-color-3") }>Login</Link></Box>
          </>
        ) }
      </Box>
    </div>
  );
};
