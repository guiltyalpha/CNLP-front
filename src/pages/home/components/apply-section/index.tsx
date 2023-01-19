import { Box } from "@mui/material";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { Button, Decor } from "@components";
import { AppContext } from "@context";

import st from "./apply-section.module.css";

export const ApplySection = () => {
  const theme = useContextSelector(AppContext, state => state.theme);

  return (
    <Box className={classnames(st.wrapper, "c-wrap")} component="section">
      <div className={st.content}>
        <Box
          className="c-font-20-24 c-sm-font-32-38 c-md-font-48-56 c-font-color"
          component="h1"
          sx={{ fontWeight: 500 }}
        >
          <Trans>Have a great project?</Trans>
        </Box>

        <Box
          className={classnames(
            st.text,
            "c-font-14-19 c-sm-font-16-22 c-md-font-20-28  c-font-color",
          )}
          component="p"
          mt={2}
          mb={{ xs: 2.5 }}
        >
          <Trans>
            AlphaGuilty is a community governed launchpad to help you launch
            your projects in a way that is fair for all.
          </Trans>
        </Box>

        <Button
          className="c-button"
          style="secondary"
          href="https://go.alphaguilty.io/getintouch"
          target="_blank"
        >
          <Trans>Get in Touch</Trans>
        </Button>
      </div>

      {theme === "dark" && <Decor icon />}
    </Box>
  );
};
