import { useState } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Button, Link } from "@components";

import st from "./cookie-popup.module.css";

export const CookiePopup = () => {
  const [isAgree, setIsAgree] = useState<boolean>(
    !localStorage.getItem("cookie-agree"),
  );

  const handleAgree = () => {
    localStorage.setItem("cookie-agree", "true");

    setIsAgree(false);
  };

  return (
    <>
      {isAgree && (
        <div className={classnames(st.wrapper, "slide-in-bottom")}>
          <section className={st.content}>
            <Box
              className={classnames(st["test-wrapper"], "c-font-14-19")}
              component="p"
              mr={{ sm: 3 }}
              mt={2}
            >
              <Box className="c-font-color" component="span" mr={1}>
                <Trans>By using this website you agree with our</Trans>
              </Box>

              <Link underline="hover" to="/privacy-policy">
                <Trans>privacy policy</Trans>
              </Link>
            </Box>

            <Box className={st.button} mt={2}>
              <Button
                className={st.button}
                style="primary"
                size="small"
                onClick={handleAgree}
              >
                <Trans>Agree</Trans>
              </Button>
            </Box>
          </section>
        </div>
      )}
    </>
  );
};
