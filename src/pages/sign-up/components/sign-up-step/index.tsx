import { Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";

import { Icon } from "@components";

import st from "../../sign-up.module.css";

type Props = {
  handleLogin: (type: "twitter" | "discord") => void
}

export const SignUpStep = ({
  handleLogin,
}: Props) => {
  return (
    <>
      <Box
        className={ classnames(st.header, "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color") }
        component="h3"
        mb={ { xs: 1 } }
      >Join AlphaLoyalty</Box>

      <Box
        className={ classnames(st.header, "c-font-20-24 c-fw-500 c-font-color") }
        component="p"
        mb={ { xs: 2, md: 3 } }
      >To create an account, select the registration method</Box>

      <Box
        className={ st.buttons }
        mb={ { xs: 2, md: 3 } }
      >
        <button
          className={ classnames(st.button, st["button-twitter"]) }
          onClick={ () => handleLogin("twitter") }
        >
          <Icon
            name="twitter"
            size="24"
          />

          <Box
            component="span"
            className="c-font-16-22 c-fw-500 c-font-color"
            ml={ 2 }
          >Sign Up via Twitter</Box>
        </button>

        <button
          className={ classnames(st.button, st["button-discord"]) }
          onClick={ () => handleLogin("discord") }
        >
          <Icon
            name="discord"
            size="24"
          />

          <Box
            component="span"
            className="c-font-16-22 c-fw-500 c-font-color"
            ml={ 2 }
          >Sign Up via Discord</Box>
        </button>
      </Box>

      <Box
        className={ classnames(st.header, "c-font-20-24 c-fw-500 c-font-color") }
        component="p"
        mb={ { xs: 2, md: 3 } }
      >Already have an account? <Link to="/login" className={ classnames(st.link, "c-font-color-3") }>Login</Link></Box>
    </>
  );
};
