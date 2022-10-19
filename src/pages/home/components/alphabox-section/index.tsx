import classnames from "classnames";
import { Box } from "@mui/material";

import st from "./alphabox.module.css";

import alphabox from "@assets/images/alphabox.png";
import alphabox_X2 from "@assets/images/alphabox-x2.png";
import alphabox_M from "@assets/images/alphabox-m.png";
import alphabox_M_X2 from "@assets/images/alphabox-m-x2.png";

export const AlphaBox = () => {
  return (
    <Box
      className={ classnames(st.container) }
      mb={ { xs: -6, sm: 12.5 }}
    >
      <div className={ classnames(st.cont, "c-wrap") }>
        <div className={ st.content }>
          <Box
            className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
            component="h3"
            mb={ 1.5 }
          >Earn twice more in 1 presale</Box>

          <p className="c-font-14-20 c-sm-font-20-24 c-font-color">We created AlphaBox (diversified packages of presales), so our users can earn at least twice more of any single AlphaBox presale. Each box contains 2+ verified assets from our partners to boost users' income.</p>
        </div>

        <div className={ st.image }>
          <picture>
            <source
              media="(max-width: 768px)"
              srcSet={ `${ alphabox_M },
                        ${ alphabox_M_X2 } 2x` }
            />
            <source
              media="(min-width: 768px)"
              srcSet={ `${ alphabox },
              ${ alphabox_X2 } 2x` }
            />
            <img
              className="lazyload"
              src={ alphabox }
              alt="Alphabox"
            />
          </picture>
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
      </div>
    </Box>
  );
};
