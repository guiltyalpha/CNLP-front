import { useMemo } from "react";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";

import { Button } from "@components";
import { ELinks } from "@models";
import { AppContext } from "@context";

import st from "./how-get-profit.module.css";

export const HowGetProfit = () => {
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
        <Box className={classnames(st.number, "c-font-12-14 c-font-color-3")}>
          3
        </Box>
      ) : (
        <div className={st.image}>
          <div className={st.decor} />
        </div>
      )}

      <Box className={st.content}>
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
          href={ELinks.faq}
          target="_blank"
        >
          <Trans>Learn How</Trans>
        </Button>
      </Box>
    </div>
  );
};
