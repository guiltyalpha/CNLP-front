import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, Link, Navigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { Trans } from "@lingui/macro";

import {
  AuthStep,
  AuthCodeStep,
  AuthConfirmStep,
  LimitMessage,
  ReferralCodeStep,
} from "@components";
import { AppContext } from "@context";
import { accountService, authService } from "@api";
import { TSocialDataType, TSocialAuthType, EAuthSteps } from "@models";
import { HelperService, LoggerService } from "@services";
import { amplitude } from "@analytics";

import st from "./sign-up.module.css";

const SignUp = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const [isReqError, setIsReqError] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<EAuthSteps>(EAuthSteps.SIGNUP);
  const [currentDate, setCurrentDate] = useState<number | null>(null);
  const [userPhoneNumber, setUserPhoneNumber] = useState<number | null>(null);
  const [twoFaToken, setTwoFaToken] = useState<string | null>(null);
  const [authType, setAuthType] = useState<TSocialAuthType>("twitter");

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const localReferralCode = useContextSelector(
    AppContext,
    state => state.localReferralCode,
  );
  const setIsReferralCodeLoading = useContextSelector(
    AppContext,
    state => state.setIsReferralCodeLoading,
  );
  const setIsRestrictionForCreationPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsRestrictionForCreationPopupOpen,
  );
  const setIsSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.setIsSocialAuthLoaded,
  );
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const handleAuth = async (data: TSocialDataType, type: TSocialAuthType) => {
    setAuthType(type);
    amplitude.captureEvent({
      eventType: "signup_screen_tap",
      eventOptions: {
        signup_source: type,
        previous_page: prevLocation?.current || "unknown",
        current_page: location.pathname,
        is_wallet_connected: Boolean(isWalletConnected),
        is_logined: Boolean(accountInfo?.connected),
        campaign_source: sourceInfo?.campaign_source || "unknown",
        campaign_name: sourceInfo?.campaign_name || "unknown",
        campaign_creative: sourceInfo?.campaign_creative || "unknown",
        user_creation_time: accountInfo?.investorCreatingTime || "unknown",
        active_quests: accountInfo?.activeQuests || "unknown",
      },
    });

    if (
      !setAccountInfo ||
      !setIsSocialAuthLoaded ||
      !setIsReferralCodeLoading
    ) {
      return;
    }

    if (data.error && setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(true);

      return;
    }

    try {
      const { data: res } = await authService.socialEntry(type, data);

      localStorage.setItem("entryUN", res.entryUsername);
      localStorage.setItem("entryType", type);

      if (res.flow === "login" && res.twoFactorAuth && res.twoFactorAuthToken) {
        setTwoFaToken(res.twoFactorAuthToken);
        setUserPhoneNumber(res.phoneNumber);
        setCurrentStep(EAuthSteps.CODE);

        return;
      }

      HelperService.setupAuthData(res);

      if (res.flow === "login" && !res.twoFactorAuth) {
        const { data: userInfo } = await accountService.getAccountUserInfo();

        setAccountInfo({
          connected: true,
          ...userInfo,
        });

        amplitude.captureEvent({
          eventType: "login_complete",
          eventOptions: {
            previous_page: prevLocation?.current || "unknown",
            current_page: location.pathname,
            is_wallet_connected: Boolean(isWalletConnected),
            is_logined: Boolean(accountInfo?.connected),
            campaign_source: sourceInfo?.campaign_source || "unknown",
            campaign_name: sourceInfo?.campaign_name || "unknown",
            campaign_creative: sourceInfo?.campaign_creative || "unknown",
            user_creation_time: accountInfo?.investorCreatingTime || "unknown",
            active_quests: accountInfo?.activeQuests || "unknown",
          },
        });

        return;
      }

      if (res.flow === "create" && localReferralCode) {
        setIsReferralCodeLoading(true);
        setCurrentStep(EAuthSteps.REFERRALCODE);

        return;
      }

      if (res.flow === "create" && !localReferralCode) {
        setCurrentStep(EAuthSteps.REFERRALCODE);
      }
    } catch (error: any) {
      const response = error.response;

      if (response?.status === 409 && setIsRestrictionForCreationPopupOpen) {
        const { username } = response.data;

        if (type === "twitter") {
          setIsRestrictionForCreationPopupOpen({
            open: true,
            type: "twitter",
            username: username,
          });
        }

        if (type === "discord") {
          setIsRestrictionForCreationPopupOpen({
            open: true,
            type: "discord",
            username: username,
          });
        }

        if (type === "telegram") {
          setIsRestrictionForCreationPopupOpen({
            open: true,
            type: "telegram",
            username: username,
          });
        }

        return;
      }

      LoggerService.error(`Error during ${type} auth`, error);
    } finally {
      setIsSocialAuthLoaded(true);
    }
  };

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
        active_quests: accountInfo?.activeQuests || "unknown",
      },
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
        {!isReqError && currentStep === EAuthSteps.SIGNUP && (
          <AuthStep
            header={
              <>
                <Box
                  className="c-font-24-26 c-sm-font-32-38 c-fw-500 c-font-color"
                  component="h3"
                  mb={{ xs: 1 }}
                >
                  <Trans>Join AlphaQuest</Trans>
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
            handleAuth={handleAuth}
            footer={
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
        )}

        {currentStep === EAuthSteps.REFERRALCODE && (
          <ReferralCodeStep authType={authType} />
        )}

        {!isReqError && currentStep === EAuthSteps.CODE && (
          <AuthCodeStep
            twoFaToken={twoFaToken}
            userPhoneNumber={userPhoneNumber}
            setIsReqError={setIsReqError}
            setCurrentStep={setCurrentStep}
            setCurrentDate={setCurrentDate}
          />
        )}

        {!isReqError && currentStep === EAuthSteps.CONFIRM && (
          <AuthConfirmStep
            twoFaToken={twoFaToken}
            currentDate={currentDate}
            userPhoneNumber={userPhoneNumber}
            setIsReqError={setIsReqError}
            setCurrentDate={setCurrentDate}
            setCurrentStep={setCurrentStep}
          />
        )}

        {isReqError && <LimitMessage />}
      </Box>
    </div>
  );
};

export default SignUp;
