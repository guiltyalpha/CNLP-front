import { Box } from "@mui/material";

import { IInvestorStatistic } from "@models";

import { AlphaguiltyIncome } from "./components/alphaguilty-income";
import { AlphaLoyaltyIncome } from "./components/alphaloyalty-income";
import { ReferralIncome } from "./components/referral-income-month";
import { AvailableReferralIncome } from "./components/available-referral-income";
import { CurrentReferralRank } from "./components/current-referral-rank";
import { MonthlyReferralVolume } from "./components/monthly-referral-volume";

import st from "./main-activity.module.css";

type Props = {
  investorStatistic: IInvestorStatistic | null
}

export const MainActivity = ({
  investorStatistic,
}: Props) => {
  return (
    <>
      <Box mb={ { xs: 1.5, md: 0 } } className={ st.left }>
        <AlphaguiltyIncome investorStatistic={ investorStatistic }/>

        <AlphaLoyaltyIncome investorStatistic={ investorStatistic }/>

        <ReferralIncome investorStatistic={ investorStatistic }/>
      </Box>

      <div className={ st.right }>
        <AvailableReferralIncome investorStatistic={ investorStatistic }/>

        <CurrentReferralRank investorStatistic={ investorStatistic }/>

        <MonthlyReferralVolume investorStatistic={ investorStatistic }/>
      </div>
    </>
  );
};
