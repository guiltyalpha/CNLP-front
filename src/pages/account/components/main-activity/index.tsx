import { Box } from "@mui/material";

import { AlphaguiltyIncome } from "./components/alphaguilty-income";
import { AlphaLoyaltyIncome } from "./components/alphaloyalty-income";
import { ReferralIncome } from "./components/referral-income-month";
import { AvailableReferralIncome } from "./components/available-referral-income";
import { CurrentReferralRank } from "./components/current-referral-rank";
import { MonthlyReferralVolume } from "./components/monthly-referral-volume";

import st from "./main-activity.module.css";

export const MainActivity = () => {
  return (
    <>
      <Box mb={ { xs: 1.5, md: 0 } } className={ st.left }>
        <AlphaguiltyIncome />

        <AlphaLoyaltyIncome />

        <ReferralIncome />
      </Box>

      <div className={ st.right }>
        <AvailableReferralIncome />

        <CurrentReferralRank />

        <MonthlyReferralVolume />
      </div>
    </>
  );
};
