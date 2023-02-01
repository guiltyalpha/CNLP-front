import { Box } from "@mui/material";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { Button, Decor } from "@components";
import { AppContext } from "@context";
import { ELinks } from "@models";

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
          <Trans>Want to Boost community of your Project?</Trans>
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
            AlphaQuest is a task platform with a unique algorithm for rewarding
            real users that will increase your product LTV and retention & boost
            your followers count and engagement in Social Media.
          </Trans>
        </Box>

        <Button
          className="c-button"
          style="secondary"
          href={ELinks.getInTouch}
          target="_blank"
        >
          <Trans>Get in Touch</Trans>
        </Button>
      </div>

      {theme === "dark" && <Decor icon />}
    </Box>
  );
};
