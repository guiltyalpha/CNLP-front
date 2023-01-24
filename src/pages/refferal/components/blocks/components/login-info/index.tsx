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
        <Box className="c-font-20-24 c-font-grad" mb={2}>
          <Trans>
            If you invite 20 friends, YOUR REFERRAL INCOME WILL 120AQ ($120)
          </Trans>
        </Box>

        <div className={st.buttons}>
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

          <Button
            className={st.button}
            style="task"
            size="task"
            type="button"
            href="/sign-up"
            target="_self"
          >
            <Trans>Create account</Trans>
          </Button>
        </div>
      </Box>
    </div>
  );
};
