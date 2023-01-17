import { Box } from "@mui/material";

import { Button, Icon } from "@components";

import st from "./limit-message.module.css";

export const LimitMessage = () => {
  return (
    <>
      <Box
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={ { xs: 1 } }
      >Please enter your authentication code</Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
      >You have reached login attempt limit.</Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ { xs: 2, md: 3 } }
      >Please try again in 24 hours</Box>

      <Box
        className={ st.soc }
        mb={ { xs: 2, md: 3 } }
      >
        <Icon
          name="menu-close"
          size="40"
        />
      </Box>

      <Box className={ st.buttons }>
        <Button
          className={ st.link }
          type="button"
          style="icon"
          href="/"
          target="_self"
        >To Home Page</Button>
      </Box>
    </>
  );
};
