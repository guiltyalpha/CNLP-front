import { useState, useMemo } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { InviteReferralButton } from "@components";
import { IReferralByRanksRule } from "@models";

import { Progress } from "./components/progress";

import st from "./monthly-referral-volume.module.css";

export const MonthlyReferralVolume = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const [activeFilter, setActiveFilter] = useState<string>("Top 5 groups");

  const monthlyReferralVolume = useMemo(() => {
    if (
      accountInfo?.referralInfo?.monthlyReferralVolume.monthlyReferralVolume
    ) {
      return accountInfo.referralInfo.monthlyReferralVolume
        .monthlyReferralVolume;
    }

    return 0;
  }, [accountInfo]);

  const currentProfit = useMemo(() => {
    if (accountInfo?.referralInfo?.monthlyReferralVolume.currentProfit) {
      return accountInfo.referralInfo.monthlyReferralVolume.currentProfit;
    }

    return 0;
  }, [accountInfo]);

  const monthlyGroupVolume = useMemo(() => {
    if (accountInfo?.referralInfo?.monthlyReferralVolume.monthlyGroupVolume) {
      return accountInfo.referralInfo.monthlyReferralVolume.monthlyGroupVolume;
    }

    return 0;
  }, [accountInfo]);

  const referralTotal = useMemo(() => {
    if (accountInfo?.referralInfo?.monthlyReferralVolume.referralTotal) {
      return accountInfo.referralInfo.monthlyReferralVolume.referralTotal;
    }

    return 0;
  }, [accountInfo]);

  const ranksTotal = useMemo(() => {
    if (accountInfo?.referralInfo?.monthlyReferralVolume.ranksTotal) {
      return accountInfo.referralInfo.monthlyReferralVolume.ranksTotal;
    }

    return 0;
  }, [accountInfo]);

  const referralsByRanks: IReferralByRanksRule[] = useMemo(() => {
    if (accountInfo?.referralInfo?.monthlyReferralVolume.referralsByRanks) {
      if (
        activeFilter === "Top 5 groups" &&
        accountInfo.referralInfo.monthlyReferralVolume.referralsByRanks.length >
          5
      ) {
        return accountInfo.referralInfo.monthlyReferralVolume.referralsByRanks.slice(
          0,
          5,
        );
      }

      return accountInfo.referralInfo.monthlyReferralVolume.referralsByRanks;
    }

    return [];
  }, [accountInfo, activeFilter]);

  const highestVal: number | null = useMemo(() => {
    if (referralsByRanks === null) {
      return 1;
    }

    const values: number[] = [];

    referralsByRanks.forEach(value => values.push(value.total));

    return Math.max(...values);
  }, [referralsByRanks]);

  return (
    <section className={st.content}>
      <Box component="header" className={st.header} mb={1.5}>
        <p className="c-font-14-20 c-font-color">Monthly Referral Volume</p>
      </Box>

      <Box
        component="p"
        className={classnames(
          st.title,
          "c-font-grad c-font-32-36 c-inline-block",
        )}
      >
        {monthlyReferralVolume} Referrals
      </Box>

      <Box component="p" className="c-font-14-20 c-font-color" mb={2}>
        You get max <span className="c-font-color-3">{currentProfit}%</span> of
        AL tokens from your monthly group volume{" "}
        <span className="c-font-color-3">{monthlyGroupVolume}AL</span>
      </Box>

      <Box
        mb={{
          xs:
            referralsByRanks && Object.keys(referralsByRanks).length > 0
              ? 2
              : 0,
        }}
      >
        <InviteReferralButton>
          <Box className="c-font-12-16 c-font-color" component="p">
            <span className="c-font-color-3">{referralTotal} referrals</span> on{" "}
            {ranksTotal} ranks, invite new and increase your income
          </Box>
        </InviteReferralButton>
      </Box>

      {referralsByRanks && Object.keys(referralsByRanks).length > 0 && (
        <Box className={st.cont}>
          {Object.keys(referralsByRanks).length > 5 && (
            <Box className={st.filter} mb={2}>
              <button
                className={classnames(
                  st["filter-item"],
                  {
                    [st["filter-item-active"]]: activeFilter === "Top 5 groups",
                  },
                  "c-font-12-18",
                )}
                onClick={() => setActiveFilter("Top 5 groups")}
              >
                Top 5
              </button>

              <button
                className={classnames(
                  st["filter-item"],
                  { [st["filter-item-active"]]: activeFilter === "All groups" },
                  "c-font-12-18",
                )}
                onClick={() => setActiveFilter("All groups")}
              >
                All
              </button>
            </Box>
          )}

          {referralsByRanks.map(item => (
            <Progress
              key={item.name}
              users={item.gropVolume}
              score={item.total}
              progress={(item.total * 100) / highestVal}
              label={item.name}
            />
          ))}
        </Box>
      )}
    </section>
  );
};
