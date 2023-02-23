import { useMemo, useState } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { accountService } from "@api";
import { Button } from "@components";
import { AppContext } from "@context";
import { LoggerService } from "@services";

import st from "./available-referral-income.module.css";
import { amplitude } from "@analytics";
import { useLocation } from "react-router-dom";

export const AvailableReferralIncome = () => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const location = useLocation();

  const availableToClaim: number = useMemo(() => {
    if (accountInfo?.referralInfo?.availableReferralIncome.availableToClaim) {
      return accountInfo?.referralInfo?.availableReferralIncome
        .availableToClaim;
    }

    return 0;
  }, [accountInfo]);

  const referralIncomesLastMounth: number = useMemo(() => {
    if (
      accountInfo?.referralInfo?.availableReferralIncome
        .referralIncomesLastMounth
    ) {
      return accountInfo?.referralInfo?.availableReferralIncome
        .referralIncomesLastMounth;
    }

    return 0;
  }, [accountInfo]);

  const claim = async () => {
    if (!setAccountInfo || !accountInfo || !accountInfo.referralInfo) {
      return;
    }

    try {
      setIsLoaded(false);

      const { data } = await accountService.putClaimReferralTokens();

      setAccountInfo({
        ...accountInfo,
        referralInfo: {
          ...accountInfo.referralInfo,
          alphaGultyIncome: {
            ...accountInfo.referralInfo.alphaGultyIncome,
            ...data.alphaGultyIncome,
          },
          availableReferralIncome: {
            ...accountInfo.referralInfo.availableReferralIncome,
            ...data.availableReferralIncome,
          },
        },
      });

      amplitude.captureEvent({
        eventType: "account_claim_tap",
        eventOptions: {
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });
    } catch (error: any) {
      LoggerService.error("Failed during claim", error);
    } finally {
      setIsLoaded(true);
    }
  };

  return (
    <section className={st.content}>
      <Box component="header" className={st.header} mb={1.5}>
        <p className="c-font-14-20 c-font-color">
          <Trans>Available Referral Income</Trans>
        </p>
      </Box>

      <Box
        component="p"
        className={classnames(
          st.title,
          "c-font-grad c-font-32-36 c-inline-block",
        )}
        mb={2}
      >
        {availableToClaim && availableToClaim > 0
          ? `${availableToClaim} AQ`
          : "0 AQ"}{" "}
        {referralIncomesLastMounth && referralIncomesLastMounth > 0 ? (
          <Box component="span" className="c-font-12-16" ml={0.5}>
            +{referralIncomesLastMounth} <Trans>last month</Trans>
          </Box>
        ) : null}
      </Box>

      <Button
        className={st.button}
        style="task"
        size="task"
        type="button"
        loading={!isLoaded}
        disabled={availableToClaim === 0 || !isLoaded}
        onClick={claim}
      >
        <Trans>Claim</Trans>
      </Button>
    </section>
  );
};
