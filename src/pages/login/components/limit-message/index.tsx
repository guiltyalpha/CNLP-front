import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button, Icon } from "@components";

import st from "./limit-message.module.css";

export const LimitMessage = () => {
  return (
    <>
      <Box
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={{ xs: 1 }}
      >
        <Trans>Please enter your authentication code</Trans>
      </Box>

      <Box className="c-font-20-24 c-fw-500 c-font-color" component="p">
        <Trans>You have reached login attempt limit.</Trans>
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>Please try again in 24 hours</Trans>
      </Box>

      <Box className={st.soc} mb={{ xs: 2, md: 3 }}>
        <Icon name="menu-close" size="40" />
      </Box>

      <Box className={st.buttons}>
        <Button
          className={st.link}
          type="button"
          style="icon"
          href="/"
          target="_self"
        >
          <Trans>To Home Page</Trans>
        </Button>
      </Box>
    </>
  );
};
