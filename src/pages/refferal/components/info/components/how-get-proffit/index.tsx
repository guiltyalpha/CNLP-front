import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Button } from "@components";

import st from "./how-get-profit.module.css";

export const HowGetProfit = () => {
  return (
    <div className={st.wrapper}>
      <div className={st.image}>
        <div className={st.decor} />
      </div>
      <Box className={st.content} mt="auto">
        <Box className="c-font-12-16 c-font-color" mb={2}>
          <Trans>
            Get up 25% of friends profits by building referral empire
          </Trans>
        </Box>

        <Button
          className={st.button}
          style="task"
          size="task"
          type="button"
          href="/login"
          target="_self"
        >
          <Trans>Learn How</Trans>
        </Button>
      </Box>
    </div>
  );
};
