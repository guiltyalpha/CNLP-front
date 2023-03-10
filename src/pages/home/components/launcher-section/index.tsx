import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button } from "@components";

import st from "./launcher.module.css";

export const Launcher = () => {
  return (
    <Box className={classnames(st.wrapper, "c-wrap")} mb={{ xs: 6, sm: 11.75 }}>
      <div className={st.container}>
        <div className={st.content}>
          <Box
            className={classnames(
              st.title,
              "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color",
            )}
            component="h3"
            mb={{ xs: 3, sm: 4, md: 2 }}
          >
            <Trans>Guaranteed & lottery-free allocations for real users</Trans>
          </Box>

          <div className={st.decor}></div>

          <p
            className={classnames(
              st.text,
              "c-font-14-20 c-sm-font-20-24 c-font-color",
            )}
          >
            <Trans>
              We developed an easy and secure way to provide allocations to all
              our users. A simple scoring system based on number of staked
              tokens allows all investors to get an allocation in our presales.
            </Trans>
          </p>

          <Button
            className={st.button}
            style="colorfull"
            href="/alpha-launcher"
            target="_self"
          >
            <div>
              <Trans>View Presales</Trans>
            </div>
          </Button>
        </div>
      </div>
    </Box>
  );
};
