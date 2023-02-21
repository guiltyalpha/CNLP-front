import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button } from "@components";

import st from "./alphabox.module.css";

export const AlphaQuest = () => {
  return (
    <Box
      className={classnames(st.container, "c-wrap")}
      mb={{ xs: 6, sm: 12.5 }}
    >
      <div className={st.content}>
        <Box
          className={classnames(
            st.title,
            "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color",
          )}
          component="h3"
          mb={{ xs: 2 }}
        >
          <Trans>Earn crypto with AlphaQuest</Trans>
        </Box>

        <div className={st.decor}></div>

        <p
          className={classnames(
            st.text,
            "c-font-16-22 c-sm-font-20-24 c-font-color-3",
          )}
        >
          <Trans>$0 investment required.</Trans>
        </p>
        <p
          className={classnames(
            st.text,
            "c-font-16-22 c-sm-font-20-24 c-font-color",
          )}
        >
          <Trans>
            Just sign up for our projects, complete tasks, and earn rewards!
          </Trans>
        </p>

        <Button
          className={st.button}
          style="colorfull"
          href="/quest?page=1&trending=trending&status=active"
          target="_self"
        >
          <div>AlphaQuest</div>
        </Button>
      </div>
    </Box>
  );
};
