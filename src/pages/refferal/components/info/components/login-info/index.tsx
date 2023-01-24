import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button } from "@components";

import st from "./login-info.module.css";

export const LoginInfo = () => {
  return (
    <div className={st.wrapper}>
      <div className={st.image}>
        <div className={st.decor} />
      </div>

      <Box className={st.content} mt="auto">
        <Box className="c-font-12-16 c-font-color" mb={2}>
          <Trans>Share the referral link. Invite your friends to Sign Up</Trans>
        </Box>

        <Button
          className={st.button}
          style="task"
          size="task"
          type="button"
          href="/login"
          target="_self"
        >
          <Trans>Login</Trans>
        </Button>
      </Box>
    </div>
  );
};
