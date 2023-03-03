import { useEffect, useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, Navigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { DateTime } from "luxon";

import { AppContext, TranslatorContext } from "@context";

import { AccountBar } from "./components/account-bar";
import { MainActivity } from "./components/main-activity";
import { Settings } from "./components/settings";
import { Banner } from "./components/bunner";

import st from "./account.module.css";
import { amplitude } from "@analytics";

const Account = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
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
  const currentLanguage = useContextSelector(
    TranslatorContext,
    state => state.language,
  );

  const [isBunnerClosed, setIsBunnerClosed] = useState<boolean>(false);

  const accountPageActiveTab = useContextSelector(
    AppContext,
    state => state.accountPageActiveTab,
  );

  const showBunner = useMemo(() => {
    if (isBunnerClosed) {
      return false;
    }

    if (accountInfo?.username && accountInfo.security?.twoFactorAuth) {
      return false;
    }

    const disabledWalletBunner = localStorage.getItem("disabledWalletBunner");

    if (disabledWalletBunner) {
      return false;
    }

    const availableBunner = localStorage.getItem("availableBunner");

    if (availableBunner) {
      const today = DateTime.now();
      const endDate = DateTime.fromSeconds(+availableBunner);

      const dayDifference = Math.ceil(endDate.diff(today, "days").days);

      if (dayDifference <= 0) {
        return false;
      }
    }

    if (accountInfo?.wallet) {
      localStorage.setItem("disabledWalletBunner", "true");

      return false;
    }

    // const isSettingBunnerClosed = localStorage.getItem("settingBunner");

    // if (isSettingBunnerClosed) {
    //   return false;
    // }

    return true;
  }, [isBunnerClosed, accountInfo]);

  useEffect(() => {
    amplitude.captureEvent({
      eventType: "account_screen_view",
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

    return () => {
      componentMounted.current = false;

      if (prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  if (!accountInfo?.connected) {
    return (
      <div className="background-other">
        <Navigate to="/login" />
      </div>
    );
  }

  return (
    <div className="background-other">
      <Helmet>
        <title>Account</title>
      </Helmet>

      {showBunner && <Banner setIsBunnerClosed={setIsBunnerClosed} />}

      <Box className={classnames(st.container)} mt={5} mb={5}>
        <Box
          className={classnames(
            st.header,
            "c-font-32-38 c-fw-500 c-font-color",
          )}
          component="h3"
          mb={{ xs: 2, md: 3 }}
        >
          {currentLanguage === "en"
            ? accountPageActiveTab
            : accountPageActiveTab === "Main Activity"
            ? "Основна активність"
            : "Налаштування"}
        </Box>

        <Box className={st.sticky}>
          <AccountBar />
        </Box>

        <Box className={st.blocks}>
          {accountPageActiveTab === "Main Activity" && <MainActivity />}

          {accountPageActiveTab === "Settings" && <Settings />}
        </Box>
      </Box>
    </div>
  );
};

export default Account;
