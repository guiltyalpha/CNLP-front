import classnames from "classnames";
import { Box } from "@mui/material";

import { Button } from "@components";

import st from "./alphabox.module.css";

import alphaloyalty from "@assets/images/alphaloyalty.png";
import alphaloyalty_X2 from "@assets/images/alphaloyalty-x2.png";
import alphaloyalty_M from "@assets/images/alphaloyalty-m.png";
import alphaloyalty_M_X2 from "@assets/images/alphaloyalty-m-x2.png";

export const AlphaLoyalty = () => {
  return (
    <Box
      className={ classnames(st.container, "c-wrap") }
      mb={ { xs: 6, sm: 12.5 }}
    >
      <div className={ st.content }>
        <Box
          className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
          component="h3"
          mb={ 1.5 }
        >Earn crypto with AlphaLoyalty</Box>

        <p className="c-font-14-20 c-sm-font-20-24 c-font-color">$0 investment required. Just sign up for our projects, complete tasks, and earn rewards!</p>
      </div>

      <div className={ st.image }>
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet={ `${ alphaloyalty_M_X2 },
                      ${ alphaloyalty_M_X2 } 2x` }
          />
          <source
            media="(min-width: 768px)"
            srcSet={ `${ alphaloyalty },
            ${ alphaloyalty_X2 } 2x` }
          />
          <img
            className="lazyload"
            src={ alphaloyalty }
            alt="alphaloyalty"
          />
        </picture>
      </div>

      <Box
        className={ st.footer }
        mt={ 2 }
      >
        <Button
          className={ st.button }
          style="secondary"
          href="/loyalty"
          target="_self"
        >AlphaLoyalty</Button>
      </Box>
    </Box>
  );
};
