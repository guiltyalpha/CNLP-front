import { useMemo } from "react";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";

import { AppContext } from "@context";

import st from "./friends-complete-tasks.module.css";

export const FriendsCompleteTasks = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const referralTotal = useMemo(() => {
    if (
      accountInfo?.referralInfo?.monthlyReferralVolume.referralTotal &&
      accountInfo?.referralInfo?.monthlyReferralVolume.referralTotal > 0
    ) {
      return accountInfo.referralInfo.monthlyReferralVolume.referralTotal;
    }

    return 0;
  }, [accountInfo]);

  return (
    <div className={classnames(st.wrapper, { [st.active]: referralTotal > 0 })}>
      {referralTotal > 0 ? (
        <Box
          className={classnames(st.number, "c-font-12-14 c-font-color-3")}
          mb={1.5}
        >
          2
        </Box>
      ) : (
        <div className={st.image}>
          <div className={st.decor} />
        </div>
      )}

      <Box className={st.content}>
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
