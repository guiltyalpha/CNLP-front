import { useEffect, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, Link, Navigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { Trans } from "@lingui/macro";

import { Auth } from "@components";
import { AppContext } from "@context";
import { amplitude } from "@analytics";

import st from "./sign-up.module.css";

const SignUp = () => {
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

  useEffect(() => {
    amplitude.captureEvent({
      eventType: "signup_screen_view",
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

  if (accountInfo?.connected) {
    return (
      <div className="background-other">
        <Navigate to="/account" />
      </div>
    );
  }

  return (
    <div className="background-other">
      <Helmet>
        <title>Sign-up</title>
      </Helmet>

      <Box className={classnames(st.container)} mt={5} mb={5}>
        <Auth
          authHeader={
            <>
              <Box
                className="c-font-24-26 c-sm-font-32-38 c-fw-500 c-font-color"
                component="h3"
                mb={{ xs: 1 }}
              >
                <Trans>Join</Trans> AlphaGuilty
              </Box>

              <Box
                className="c-font-20-24 c-fw-500 c-font-color"
                component="p"
                mb={{ xs: 3 }}
              >
                <Trans>
                  To create an account, select the registration method.
                </Trans>
              </Box>
            </>
          }
          twitterButtonText="Sign Up via Twitter"
          discordButtonText="Sign Up via Discord"
          googleButtonText="Sign Up via Google"
          authFooter={
            <Box
              className="c-font-20-24 c-fw-500 c-font-color"
              component="p"
              mb={{ xs: 2, md: 3 }}
            >
              <Trans>Already have an account?</Trans>{" "}
              <Link
                to="/login"
                className={classnames(st.link, "c-font-color-3")}
              >
                <Trans>Login</Trans>
              </Link>
            </Box>
          }
        />
      </Box>
    </div>
  );
};

export default SignUp;
