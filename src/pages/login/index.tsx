import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { AppContext } from "@context";
import { Loader, Icon } from "@components";
import { TSocialAuthType } from "@models";

import st from "./login.module.css";

export const Login = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  useEffect(() => {
    return () => {
      componentMounted.current = false;

      if(prevLocation) {
        prevLocation.current = location.pathname;
      }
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
              {/* <button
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
                >Twitter</Box>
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
                >Discord</Box>
              </button> */}
            </Box>

            <Box
              className={ classnames(st.header, "c-font-20-24 c-fw-500 c-font-color") }
              component="p"
              mb={ { xs: 2, md: 3 } }
            >No account? <Link to="/sign-up" className={ classnames(st.link, "c-font-color-3") }>Create one!</Link></Box>
          </>
        ) }
      </Box>
    </div>
  );
};
