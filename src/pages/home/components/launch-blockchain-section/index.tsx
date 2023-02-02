import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button } from "@components";
import { ELinks } from "@models";

import st from "./launch-blockchain.module.css";

import classnames from "classnames";

export const LaunchBlockchain = () => {
  return (
    <Box className={st.container} mb={{ xs: 6, sm: 14 }}>
      <div className={classnames(st.wrapper, "c-wrap")}>
        <div className={st.content}>
          <Box
            className={classnames(
              st.title,
              "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color",
            )}
            component="h3"
            mb={{ xs: 0, md: 2 }}
          >
            <Trans>Launch blockchain startup or presale from scratch</Trans>
          </Box>

          <div className={st.decor}></div>

          <p
            className={classnames(
              st.text,
              "c-font-14-20 c-sm-font-20-24 c-font-color",
            )}
          >
            <Trans>
              We offer a variety of tools and services from AlphaGuilty and
              partners to launch any blockchain startup or presale from scratch.
            </Trans>
          </p>

          <Button
            className={st.button}
            style="colorfull"
            href={ELinks.getInTouch}
            target="_blank"
          >
            <div>
              <Trans>Get in Touch</Trans>
            </div>
          </Button>
        </div>
      </div>
    </Box>
  );
};
