import { useMemo } from "react";
import { Box } from "@mui/system";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";

import { BestReferrals } from "./components/best-referrals";
import { LoginInfo } from "./components/login-info";
import { ReferralIncome } from "./components/referral-income-month";
import { CurrentReferralRank } from "./components/current-referral-rank";
import { MonthlyReferralVolume } from "./components/monthly-referral-volume";

import st from "./blocks.module.css";

export const Blocks = () => {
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
    <>
      {referralTotal === 0 ? (
        <>
          <LoginInfo />

          <BestReferrals />
        </>
      ) : (
        <>
          <Box className={st.left}>
            <CurrentReferralRank />

            <ReferralIncome />
          </Box>

          <div className={st.right}>
            <MonthlyReferralVolume />
          </div>
        </>
      )}
    </>
  );
};
