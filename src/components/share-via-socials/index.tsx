import { Icon } from "@components/UI";
import { AppContext } from "@context";
import { useMemo } from "react";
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

  const referralCode: string | null = useMemo(() => {
    if (accountInfo?.referralInfo?.code) {
      return accountInfo?.referralInfo?.code;
    }

    return null;
  }, [accountInfo]);

  const referralLink = useMemo(() => {
    return `${window.location.origin}/referral-invite?code=${referralCode}`;
  }, [referralCode]);

  return (
    <>
      <h3 className={st.header}>Share via social</h3>

      <ul className={st.list}>
        <li className={st.item}>
          <TwitterShareButton
            className={st.link}
            url={referralLink}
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
