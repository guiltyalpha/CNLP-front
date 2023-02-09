import { FC, useEffect, useRef } from "react";
import { useState } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import {
  AuthStep,
  AuthCodeStep,
  AuthConfirmStep,
  LimitMessage,
  ReferralCodeStep,
  Button,
  GetReward,
} from "@components";
import { AppContext } from "@context";
import { accountService, authService } from "@api";
import { amplitude } from "@analytics";
import { TSocialDataType, TSocialAuthType, EAuthSteps } from "@models";
import { HelperService, LoggerService } from "@services";

import st from "./sign-up-task.module.css";

export const SignUpTask: FC = () => {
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

    if (
      currentStep === EAuthSteps.LOGING ||
      currentStep === EAuthSteps.SIGNUP
    ) {
      const eventType =
        currentStep === EAuthSteps.LOGING
          ? "login_screen_tap"
          : "signup_screen_tap";

      amplitude.captureEvent({
        eventType: eventType,
        eventOptions: {
          login_source: type,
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
    }

    if (!setAccountInfo || !setIsSocialAuthLoaded) {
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

        setCurrentStep(EAuthSteps.REWARD);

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

      if (res.flow === "create") {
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
    if (accountInfo?.connected) {
      setCurrentStep(EAuthSteps.REWARD);
    }
  }, [accountInfo]);

  return (
    <>
      {(currentStep === EAuthSteps.LOGING ||
        currentStep === EAuthSteps.SIGNUP) && (
        <AuthStep
          header={
            <>
              <Box
                className="c-font-20-24 c-fw-500 c-font-color"
                component="h3"
                mb={{ xs: 1 }}
              >
                <Trans>To get rewards</Trans>
              </Box>

              <Box
                className="c-font-16-22 c-font-color"
                component="p"
                mb={{ xs: 3 }}
              >
                <Trans>
                  Climb the quest scoreboard by earning points, complete tasks
                  to get points, the higher place - the bigger reward. Create
                  account to get your first points.
                </Trans>
              </Box>
            </>
          }
          twitterButtonText="Twitter"
          discordButtonText="Discord"
          googleButtonText="Google"
          handleAuth={handleAuth}
          footer={
            <Box className="c-font-20-24 c-fw-500 c-font-color" component="p">
              {currentStep === EAuthSteps.LOGING && (
                <>
                  <Trans>No account?</Trans>{" "}
                  <Button
                    style="link"
                    type="button"
                    onClick={() => setCurrentStep(EAuthSteps.SIGNUP)}
                    className={classnames(st.link, "c-font-color-3")}
                  >
                    <Trans>Create one!</Trans>
                  </Button>
                </>
              )}

              {currentStep === EAuthSteps.SIGNUP && (
                <>
                  <Trans>Already have an account?</Trans>{" "}
                  <Button
                    style="link"
                    type="button"
                    onClick={() => setCurrentStep(EAuthSteps.LOGING)}
                    className={classnames(st.link, "c-font-color-3")}
                  >
                    <Trans>Login</Trans>
                  </Button>
                </>
              )}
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

      {!isReqError && currentStep === EAuthSteps.REWARD && <GetReward />}

      {isReqError && <LimitMessage />}
    </>
  );
};
