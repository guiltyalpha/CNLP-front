import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import classnames from "classnames";

import { Info } from "./components/info";
import { Blocks } from "./components/blocks";
import { StickyBar } from "./components/sticky-bar";

import st from "./refferal.module.css";

export const Refferal = () => {
  return (
    <div className="background-other">
      <Helmet>
        <title>Refferal</title>
      </Helmet>

      <Box className={classnames(st.container)} mt={5} mb={5}>
        <Box
          className={classnames(
            st.header,
            "c-font-32-38 c-fw-500 c-font-color",
          )}
          component="h3"
          mb={{ xs: 0.5, md: 1.5 }}
        >
          Refferal
        </Box>

        <Box className={st.sticky}>
          <StickyBar />
        </Box>

        <Box className={st.info}>
          <Info />
        </Box>

        <Box className={st.blocks}>
          <Blocks />
        </Box>
      </Box>
    </div>
  );
};
