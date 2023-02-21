import classnames from "classnames";
import { Trans } from "@lingui/macro";

import { Box } from "@mui/material";

import { Button } from "@components";

import st from "./top-section.module.css";

export const TopSection = () => {
  return (
    <Box
      className={st.wrapper}
      pt={{ xs: 3, sm: 8, md: 15.5 }}
      mb={{ xs: 7, sm: 10, md: 15.5 }}
    >
      <Box className={classnames(st.cont, "c-wrap")}>
        <Box className={st.content}>
          <Box
            className={classnames(
              st.title,
              "c-font-32-38 c-sm-font-48-56 c-md-font-60-60 c-fw-500 c-font-color c-text-shadow",
            )}
            component="h1"
            mb={{ md: 5 }}
          >
            <Box component="span" className="c-font-color-3">
              <Trans>Multichain ecosystem</Trans>
            </Box>
            <Trans>for boosting crypto portfolio</Trans>
          </Box>

          <div className={st.decor}></div>

          <Box
            className={classnames(
              st.text,
              "c-font-32-38 c-fw-500 c-font-color c-text-shadow",
            )}
            mb={{ xs: 1, sm: 2 }}
          >
            <Trans>Make crypto alpha way</Trans>
          </Box>

          <Box
            className={classnames(
              st.text,
              "c-font-16-22 c-sm-font-20-24 c-font-color c-text-shadow",
            )}
            mb={{ xs: 2, sm: 3 }}
          >
            <Trans>
              No more bots. No more lotteries. Just real allocation and
              community
            </Trans>
          </Box>

          <div className={st.buttons}>
            <Button
              className={st.button}
              style="colorfull"
              href="/alpha-launcher"
              target="_self"
            >
              <div>
                <Trans>AlphaLauncher</Trans>
              </div>
            </Button>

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
      </Box>
    </Box>
  );
};
