import { amplitude } from "@analytics";
import { Icon } from "@components/UI";
import { AppContext } from "@context";
import { Trans } from "@lingui/macro";
import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import {
  FacebookShareButton,
  TelegramShareButton,
  TwitterShareButton,
} from "react-share";
import { useContextSelector } from "use-context-selector";
import st from "./share-via-socials.module.css";

export const ShareViaSocials = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const location = useLocation();

  const referralCode: string | null = useMemo(() => {
    if (accountInfo?.referralInfo?.code) {
      return accountInfo?.referralInfo?.code;
    }

    return null;
  }, [accountInfo]);

  const referralLink = useMemo(() => {
    return `${window.location.origin}/referral-invite?code=${referralCode}`;
  }, [referralCode]);

  const trackShareEvent = (source: string) =>
    amplitude.captureEvent({
      eventType: "referral_share_tap",
      eventOptions: {
        referral_share_source: source,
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

  return (
    <>
      <h3 className={st.header}>
        <Trans>Share via social</Trans>
      </h3>

      <ul className={st.list}>
        <li className={st.item}>
          <TwitterShareButton
            className={st.link}
            url={referralLink}
            onClick={() => trackShareEvent("twitter")}
            title={`Use my referral code ${referralCode} and start making money in crypto! Let's begin our journey with AlphaQuest together!\n\n`}
          >
            <Icon size="24" name="twitter" className={st.icon} />
            <p className={st.label}>Twitter</p>
          </TwitterShareButton>
        </li>
        <li className={st.item}>
          <FacebookShareButton
            className={st.link}
            url={referralLink.replace(
              "http://localhost:3000",
              "https://cnlp-stage.mocstage.com",
            )}
            onClick={() => trackShareEvent("facebook")}
            title={`Use my referral code ${referralCode} and start making money in crypto! Let's begin our journey with AlphaQuest together!`}
          >
            <Icon size="24" name="facebook" className={st.icon} />
            <p className={st.label}>Facebook</p>
          </FacebookShareButton>
        </li>
        <li className={st.item}>
          <TelegramShareButton
            className={st.link}
            url={referralLink}
            onClick={() => trackShareEvent("telegram")}
            title={`Use my referral code ${referralCode} and start making money in crypto! Let's begin our journey with AlphaQuest together!`}
          >
            <Icon size="24" name="telegram" className={st.icon} />
            <p className={st.label}>Telegram</p>
          </TelegramShareButton>
        </li>
      </ul>
    </>
  );
};
