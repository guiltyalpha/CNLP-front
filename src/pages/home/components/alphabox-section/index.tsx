import classnames from "classnames";
import { Box } from "@mui/material";

import st from "./alphabox.module.css";

import alphabox from "@assets/images/alphabox.png";

export const AlphaBox = () => {
  return (
    <Box
      className={ classnames(st.container, "c-wrap") }
      mb={ { xs: -6, sm: 12.5 }}
    >
      <div className={ st.content }>
        <Box
          className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
          component="h3"
          mb={ 1.5 }
        >Earn twice more in 1 presale</Box>

        <p className="c-font-14-20 c-sm-font-20-24 c-font-color">We created AlphaBox (diversified packages of presales), so our users can earn at least twice more of any single AlphaBox presale. Each box contains 2+ verified assets from our partners to boost users' income.</p>
      </div>

      <div className={ st.image }>
        <img
          className="lazyload"
          // srcSet={ `${ alphabox2 } 2x`}
          src={ alphabox }
          alt="alphabox"
        />
      </div>

      {/* <Box
        className={ classnames(st.footer, "c-wrap") }
        mt={ 3 }
      >
        <Button
          className={ st.button }
          style="secondary"
        >AlphaBox</Button>
      </Box> */}
    </Box>
  );
};
