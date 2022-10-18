import { Box } from "@mui/material";

import { Button } from "@components";

import st from "./launch-blockchain.module.css";

import launchblockchain from "@assets/images/launch-blockchain.png";

export const LaunchBlockchain = () => {
  return (
    <Box
      className={ st.container }
      mb={ { xs: 6, sm: 12.5 }}
    >
      <div className="c-wrap">
        <div className={ st.content }>
          <Box
            className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
            component="h3"
            mb={ 1.5 }
          >Launch blockchain startup or presale from scratch</Box>

          <p className="c-font-14-20 c-sm-font-20-24 c-font-color">We offer a variety of tools and services from AlphaGuilty and partners to launch any blockchain startup or presale from scratch.</p>
        </div>
      </div>

      <div className={ st.image }>
        <img
          className="lazyload"
          // srcSet={ `${ launchblockchain2 } 2x`}
          src={ launchblockchain }
          alt="alphabox"
        />
      </div>

      <div className="c-wrap">
        <Box
          className={ st.footer }
          mt={ 3 }
        >
          <Button
            className={ st.button }
            style="secondary"
            href="https://go.alphaguilty.io/getintouch"
            target="_blank"
          >Get in Touch</Button>
        </Box>
      </div>
    </Box>
  );
};
