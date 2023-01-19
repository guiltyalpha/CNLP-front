import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import st from "./alphabox.module.css";

export const AlphaBox = () => {
  return (
    <Box className={classnames(st.container)} mb={{ xs: 6, sm: 18, md: 30.5 }}>
      <div className={classnames(st.cont, "c-wrap")}>
        <div className={st.content}>
          <Box
            className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
            component="h3"
            mb={{ xs: 0, md: 2 }}
          >
            <Trans>Earn more in 1 presale</Trans>
          </Box>

          <div className={st.decor}></div>

          <p
            className={classnames(
              st.text,
              "c-font-14-20 c-sm-font-20-24 c-font-color",
            )}
          >
            <Trans>
              We created AlphaBox (diversified packages of presales), so our
              users can earn at least twice more from any single AlphaBox
              presale. Each box contains 3+ verified assets from our partners to
              boost users' income.
            </Trans>
          </p>

          {/* <Button
            className={ st.button }
            style="colorfull"
          >AlphaBox</Button> */}
        </div>
      </div>
    </Box>
  );
};
