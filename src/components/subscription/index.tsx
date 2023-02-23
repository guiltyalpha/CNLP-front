import { useState, useRef } from "react";
import classnames from "classnames";
import ReCAPTCHA from "react-google-recaptcha";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { AnalyticsContext, AppContext } from "@context";
import { pageName } from "@services";
import { Icon } from "@components";
import { ApiService } from "@api";

import st from "./subscription.module.css";
import { amplitude } from "@analytics";

export const Subscription = () => {
  const [email, setEmail] = useState("");
  const [isLoaded, setIsLoaded] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const userData = useContextSelector(
    AnalyticsContext,
    state => state.userData,
  );
  const sendAnalyticsData = useContextSelector(
    AnalyticsContext,
    state => state.sendAnalyticsData,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const recaptchaRef = useRef<ReCAPTCHA>();

  const handleClick = () => {
    if (isSuccess) {
      setEmail("");
      setIsSuccess(false);

      return;
    }

    submit();
  };

  const submit = async () => {
    try {
      setIsLoaded(false);
      const token = await (recaptchaRef as any).current.executeAsync();
      (recaptchaRef as any).current.reset();

      if (process.env.REACT_APP_API_HOST) {
        const api = new ApiService(process.env.REACT_APP_API_HOST);

        await api.post("/email", { email: email, reCaptchaToken: token });

        if (sendAnalyticsData && userData) {
          const prevLocationValue = prevLocation ? prevLocation.current : null;

          amplitude.captureEvent({
            eventType: "Email Subscription",
            eventOptions: {
              previous_page: prevLocation?.current || "unknown",
              current_page: location.pathname,
              is_wallet_connected: Boolean(isWalletConnected),
              is_logined: Boolean(accountInfo?.connected),
              campaign_source: sourceInfo?.campaign_source || "unknown",
              campaign_name: sourceInfo?.campaign_name || "unknown",
              campaign_creative: sourceInfo?.campaign_creative || "unknown",
              user_creation_time:
                accountInfo?.investorCreatingTime || "unknown",
              active_quests: accountInfo?.activeQuests || 0,
            },
            userId: accountInfo?.analytics_id,
          });

          sendAnalyticsData({
            ...userData,
            type: "Email Subscription",
            currentPageName: pageName(location.pathname),
            email: email,
            previousPage: pageName(prevLocationValue),
          });
        }

        setIsSuccess(true);
      }
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoaded(true);
    }
  };

  const change = (event: any) => {
    setIsSuccess(false);
    setIsError(false);
    setEmail(event.target.value);
  };

  return (
    <div className={st.wrapper}>
      <div className={st["input-wrapper"]}>
        {process.env.REACT_APP_RECAPTCHA_INVISIBLE_PUBLIC && (
          <ReCAPTCHA
            // @ts-ignore
            ref={recaptchaRef}
            size="invisible"
            sitekey={process.env.REACT_APP_RECAPTCHA_INVISIBLE_PUBLIC}
          />
        )}

        <input
          className={classnames({ "c-input-error": isError }, "c-input")}
          value={email}
          placeholder="Email address"
          type="text"
          onChange={change}
          onKeyPress={e => {
            e.key === "Enter" && submit();
          }}
        />

        <button
          className={classnames(
            { [st.loading]: !isLoaded, [st.success]: isSuccess },
            "c-button-icon",
          )}
          onClick={handleClick}
          disabled={!isLoaded}
        >
          {isLoaded && !isSuccess && <Icon name="link-arrow-left" size="20" />}

          {isLoaded && isSuccess && <Icon name="check-mark" size="20" />}

          {!isLoaded && (
            <Icon className={classnames("rotating")} name="loading" size="20" />
          )}
        </button>
      </div>

      {isError && (
        <p className={classnames(st.message, "c-text-error c-font-14-20")}>
          <Trans>The email address you&#39;ve entered is invalid.</Trans>
        </p>
      )}
    </div>
  );
};
