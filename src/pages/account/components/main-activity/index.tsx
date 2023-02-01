import { Box } from "@mui/material";

import { AlphaguiltyIncome } from "./components/alphaguilty-income";
import { AlphaLoyaltyIncome } from "./components/alphaloyalty-income";
import { AvailableReferralIncome } from "./components/available-referral-income";

import st from "./main-activity.module.css";

export const MainActivity = () => {
  return (
    <>
      <Box mb={{ xs: 1.5, md: 0 }} className={st.left}>
        <AlphaguiltyIncome />
      </Box>

      <div className={st.right}>
        <AvailableReferralIncome />

        <AlphaLoyaltyIncome />
      </div>
    </>
  );
};
