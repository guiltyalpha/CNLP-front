import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import st from "./friends-complete-tasks.module.css";

export const FriendsCompleteTasks = () => {
  return (
    <div className={st.wrapper}>
      <div className={st.image}>
        <div className={st.decor} />
      </div>

      <Box className={st.content} mt="auto">
        <Box className="c-font-12-16 c-font-color">
          <Trans>
            Your friends complete tasks to earn tokens. The more tasks they’ll
            complete, the bigger % of profits you'll get
          </Trans>
        </Box>
      </Box>
    </div>
  );
};
