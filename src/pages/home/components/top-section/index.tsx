import classnames from "classnames";

import { Box } from "@mui/material";

import { Button } from "@components";

import AlfaGuiltyImg from "@assets/images/AlfaGuilty.png";
// import AlfaGuiltyImg2 from "@assets/images/AlfaGuilty2.png";

import st from "./top-section.module.css";

export const TopSection = () => {
  return (
    <Box
      className={ classnames(st.wrapper, "c-user-select-none") }
      mb={ { xs: 5.62, sm: 12.5, md: -1.87 } }
    >
      <div className={ classnames(st.cont, "c-wrap") }>
        <div className={ st.content }>
          <h1 className={ classnames( st.title, "c-font-32-38 c-sm-font-48-56 c-md-font-60-60 c-fw-500 c-font-color") }>
            <span className="c-font-color-3">Multichain ecosystem</span> for boosting crypto portfolio
          </h1>
        </div>

        <div className={ st.image }>
          <img
            className="lazyload"
            // srcSet={ `${ AlfaGuiltyImg2 } 2x`}
            src={ AlfaGuiltyImg }
            alt="AlfaGuilty"
          />
        </div>

        <div className={ st.footer }>
          <Box
            className="c-font-32-38 c-fw-500 c-font-color"
            mb={ { xs: 1, sm: 2 } }
          >Make crypto alpha way</Box>

          <Box
            className="c-font-16-22 c-sm-font-24-24 c-md-font-24-28  c-font-color"
            mb={ { xs: 2, sm: 3 } }
          >No more bots. No more lotteries. Just real allocation and community</Box>

          <div className={ st.buttons }>
            <Button
              className={ st.button }
              style="primary"
              href="/launcher"
              target="_self"
            >Launcher</Button>

            <Button
              className={ st.button }
              style="w-primary"
              href="https://go.alphaguilty.io/getintouch"
              target="_blank"
            >Accelerator</Button>
          </div>
        </div>
      </div>
    </Box>
  );
};
