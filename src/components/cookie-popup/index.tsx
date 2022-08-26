import { useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { v4 as uuidv4 } from "uuid";
import { useContextSelector } from "use-context-selector";

import { AnalyticsContext } from "@context";
import { Button, Link } from "@components";

import st from "./cookie-popup.module.css";

export const CookiePopup = () => {
  const [isAgree, setIsAgree] = useState<boolean>(!localStorage.getItem("cookie-AG"));

  const setUserIdentify = useContextSelector(AnalyticsContext, state => state.setUserIdentify);

  const handleAgree = () => {
    const userId = uuidv4();
    localStorage.setItem("cookie-AG", userId);

    if(setUserIdentify) {
      setUserIdentify(userId);
    }

    setIsAgree(false);
  };

  return (
    <>
      { isAgree &&  (
        <div className={ classnames(st.wrapper, "slide-in-bottom") }>
          <section className={ st.content }>
            <Box
              className={ classnames(st["test-wrapper"], "c-font-14-19") }
              component="p"
              mr={ { sm: 3 } }
              mt={ 2 }
            >
              <Box
                className="c-font-color"
                component="span"
                mr={ 1 }
              >By using this website you agree with our</Box>

              <Link
                underline="hover"
                to="/privacy-policy"
              >
                privacy policy
              </Link>
            </Box>

            <Box
              className={ st.button }
              mt={ 2 }
            >
              <Button
                className={ st.button }
                style="primary"
                size="small"
                onClick={ handleAgree }
              >Agree</Button>
            </Box>
          </section>
        </div>
      ) }
    </>
  );
};
