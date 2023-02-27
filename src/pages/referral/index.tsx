import { useEffect } from "react";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import classnames from "classnames";

import { Info } from "./components/info";
import { Blocks } from "./components/blocks";
import { StickyBar } from "./components/sticky-bar";

import st from "./referral.module.css";
import { amplitude } from "@analytics";
import { useContextSelector } from "use-context-selector";
import { AppContext } from "@context";
import { useLocation } from "react-router-dom";
import { Trans } from "@lingui/macro";

const Referral = () => {
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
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

  const location = useLocation();

  useEffect(() => {
    amplitude.captureEvent({
      eventType: "referral_screen_view",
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
  }, []);

  return (
    <div className="background-other">
      <Helmet>
        <title>Referral</title>
      </Helmet>

      <Box className={classnames(st.container)} mt={5} mb={5}>
        <Box
          className={classnames(
            st.header,
            "c-font-32-38 c-fw-500 c-font-color",
          )}
          component="h3"
          mb={{ xs: 0.5, md: 1.5 }}
        >
          <Trans>Referral</Trans>
        </Box>

        <Box className={st.sticky}>
          <StickyBar />
        </Box>

        <Box className={st.info}>
          <Info />
        </Box>

        <Box className={st.blocks}>
          <Blocks />
        </Box>
      </Box>
    </div>
  );
};

export default Referral;
