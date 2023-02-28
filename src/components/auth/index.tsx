import { FC, ReactNode, useState } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation } from "react-router-dom";

import { AppContext } from "@context";
import { accountService, authService, loyaltyService } from "@api";
import { amplitude } from "@analytics";
import {
  TSocialDataType,
  TSocialAuthType,
  EAuthSteps,
  ILoyaltyTask,
  ELoyaltyTasks,
} from "@models";
import { HelperService, LoggerService } from "@services";

import { AuthStep } from "./components/auth-step";
import { AuthCodeStep } from "./components/code-step";
import { AuthConfirmStep } from "./components/confirm-step";
import { ReferralCodeStep } from "./components/referral-code-step";
import { LimitMessage } from "./components/limit-message";

interface AuthProps {
  authHeader: ReactNode;
  authFooter: ReactNode;
  twitterButtonText?: string;
  discordButtonText?: string;
  googleButtonText?: string;
}

export const Auth: FC<AuthProps> = ({
  authHeader,
  authFooter,
  twitterButtonText = "Twitter",
  discordButtonText = "Discord",
  googleButtonText = "Google",
}) => {
  const location = useLocation();

  const [isReqError, setIsReqError] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<EAuthSteps>(EAuthSteps.LOGING);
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
  const setIsObrodringPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsOnbordingPopupOpen,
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
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });
    }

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

        const { data: onbordingData } =
          await loyaltyService.getOnbordingTasks();

        setAccountInfo({
          connected: true,
          ...userInfo,
        });

        if (setIsObrodringPopupOpen && onbordingData) {
          const isHasActive = onbordingData.find(
            (task: ILoyaltyTask) => task.status === "active",
          );

          if (isHasActive) {
            setIsObrodringPopupOpen(true);
          }
        }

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
            active_quests: accountInfo?.activeQuests || 0,
          },
          userId: accountInfo?.analytics_id,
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

  return (
    <>
      {(currentStep === EAuthSteps.LOGING ||
        currentStep === EAuthSteps.SIGNUP) && (
        <AuthStep
          header={authHeader}
          twitterButtonText={twitterButtonText}
          discordButtonText={discordButtonText}
          googleButtonText={googleButtonText}
          footer={authFooter}
          handleAuth={handleAuth}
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
    </>
  );
};
