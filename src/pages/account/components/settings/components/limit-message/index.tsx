import { Box } from "@mui/material";

import { Icon } from "@components";

import st from "./limit-message.module.css";

export const LimitMessage = () => {
  return (
    <div className={ st.wrapper }>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="h3"
        mb={ { xs: 1 } }
      >Please enter your authentication code</Box>

      <Box
        className="c-font-14-20 c-font-color"
        component="p"
      >You have reached login attempt limit.</Box>

      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ { xs: 2, md: 3 } }
      >Please try again in 24 hours</Box>

      <div className={ st["icon-wrapper"] }>
        <Box className={ st.soc }>
          <Icon
            name="menu-close"
            size="40"
          />
        </Box>
      </div>
    </div>
  );
};
