import { useState } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";

import { InviteReferralButton } from "@components";
import { IInvestorStatistic } from "@models";

import { Progress } from "./components/progress";

import st from "./monthly-referral-volume.module.css";

type Props = {
  investorStatistic: IInvestorStatistic | null
}

export const MonthlyReferralVolume = ({
  investorStatistic,
}: Props) => {
  const [activeFilter, setActiveFilter] = useState<string>("Top 5 groups");

  return (
    <section className={ st.content }>
      <Box
        component="header"
        className={ st.header }
        mb={ 1.5 }
      >
        <p className="c-font-14-20 c-font-color">Monthly Referral Volume</p>
      </Box>

      <Box
        component="p"
        className={ classnames(st.title, "c-font-grad c-font-32-36 c-inline-block") }
      >3,750 Referrals</Box>

      <Box
        component="p"
        className="c-font-14-20 c-font-color"
        mb={ 2 }
      >You get max <span className="c-font-color-3">5%</span> of AL tokens from your monthly group volume <span className="c-font-color-3">2,400.32AL</span></Box>

      <InviteReferralButton>
        <Box
          className="c-font-12-16 c-font-color"
          component="p"
        >
          <span className="c-font-color-3">3,750 referrals</span> on 7 ranks, invite new and increase your income
        </Box>
      </InviteReferralButton>

      <Box className={ st.cont }>
        <Box
          className={ st.filter }
          mb={ 2 }
        >
          <button
            className={ classnames(st["filter-item"], { [st["filter-item-active"]]: activeFilter === "Top 5 groups" }, "c-font-12-18") }
            onClick={ () => setActiveFilter("Top 5 groups") }
          >
            Top 5
          </button>

          <button
            className={ classnames(st["filter-item"], { [st["filter-item-active"]]: activeFilter === "All groups" }, "c-font-12-18") }
            onClick={ () => setActiveFilter("All groups") }
          >
            All
          </button>
        </Box>

        <Progress
          users={ 328 }
          score={ 99.4 }
          progress={ 35 }
          label="A"
        />
      </Box>
    </section>
  );
};
