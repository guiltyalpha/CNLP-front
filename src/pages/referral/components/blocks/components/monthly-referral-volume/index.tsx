import { useMemo } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { InviteReferralButton, Button } from "@components";
import { IReferralByRanksRule, ELinks } from "@models";

import { Progress } from "./components/progress";

import st from "./monthly-referral-volume.module.css";

export const MonthlyReferralVolume = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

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
      return accountInfo.referralInfo.monthlyReferralVolume.referralsByRanks;
    }

    return [];
  }, [accountInfo]);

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
        <p className="c-font-14-20 c-font-color">
          <Trans>Monthly Referral Volume</Trans>
        </p>

        <Button
          className={st.link}
          href={ELinks.faq}
          type="button"
          style="link"
          target="_blank"
        >
          FAQ
        </Button>
      </Box>

      <Box
        component="p"
        className={classnames(
          st.title,
          "c-font-grad c-font-32-36 c-inline-block",
        )}
      >
        <Box mr={0.5} component="span">
          {monthlyReferralVolume}
        </Box>
        <Trans>AQ</Trans>
      </Box>

      <Box component="p" className="c-font-14-20 c-font-color" mb={2}>
        <Trans>You get max</Trans>{" "}
        <span className="c-font-color-3">{currentProfit}%</span> of AQ{" "}
        <Trans>tokens from your monthly group volume</Trans>{" "}
        <span className="c-font-color-3">{monthlyGroupVolume} AQ</span>
      </Box>

      <Box
        mb={{
          xs: referralsByRanks && referralsByRanks.length > 0 ? 2 : 0,
        }}
      >
        <InviteReferralButton>
          <Box className="c-font-12-16 c-font-color" component="p">
            <span className="c-font-color-3">
              {referralTotal} <Trans>referrals</Trans>
            </span>{" "}
            <Trans>on</Trans> {ranksTotal}{" "}
            <Trans>ranks, invite new and increase your income</Trans>
          </Box>
        </InviteReferralButton>
      </Box>

      {referralsByRanks && referralsByRanks.length > 0 && (
        <Box className={st.cont}>
          {referralsByRanks.map(item => (
            <Progress
              key={item.name}
              users={item.total}
              score={item.gropVolume}
              progress={(item.total * 100) / highestVal}
              label={item.name}
            />
          ))}
        </Box>
      )}
    </section>
  );
};
