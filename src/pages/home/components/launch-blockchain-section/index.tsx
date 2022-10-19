import { Box } from "@mui/material";

import { Button } from "@components";

import st from "./launch-blockchain.module.css";

import launchblockchain from "@assets/images/launch-blockchain.png";
import launchblockchain_X2 from "@assets/images/launch-blockchain-x2.png";
import launchblockchain_M from "@assets/images/launch-blockchain-m.png";
import launchblockchain_M_X2 from "@assets/images/launch-blockchain-m-x2.png";

export const LaunchBlockchain = () => {
  return (
    <Box
      className={ st.container }
      mb={ { xs: 6, sm: 82.5, md: 70 }}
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
        <picture>
          <source
            media="(max-width: 768px)"
            srcSet={ `${ launchblockchain_M },
                      ${ launchblockchain_M_X2 } 2x` }
          />
          <source
            media="(min-width: 768px)"
            srcSet={ `${ launchblockchain },
            ${ launchblockchain_X2 } 2x` }
          />
          <img
            className="lazyload"
            src={ launchblockchain }
            alt="Launch blockchain"
          />
        </picture>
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
