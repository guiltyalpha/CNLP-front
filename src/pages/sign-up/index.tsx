import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import {
  AuthCodeStep,
  AuthConfirmStep,
  LimitMessage,
  ReferralCodeStep,
} from "@components";
import { AppContext } from "@context";
import { accountService, authService } from "@api";
import { TSocialDataType, TSocialAuthType } from "@models";
import { HelperService, LoggerService } from "@services";

import { SignUpStep } from "./components/sign-up-step";

import st from "./sign-up.module.css";

export const SignUp = () => {
  const componentMounted = useRef(true);
  const location = useLocation();
  const navigate = useNavigate();

  const [isReqError, setIsReqError] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<
    "login" | "sign-up" | "referral-code" | "code" | "confirm"
  >("sign-up");
  const [currentDate, setCurrentDate] = useState<number | null>(null);
  const [userPhoneNumber, setUserPhoneNumber] = useState<number | null>(null);
  const [twoFaToken, setTwoFaToken] = useState<string | null>(null);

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
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );
  const setIsRestrictionForCreationPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsRestrictionForCreationPopupOpen,
  );
  const setAccountPageActiveTab = useContextSelector(
    AppContext,
    state => state.setAccountPageActiveTab,
  );
  const setIsSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.setIsSocialAuthLoaded,
  );

  const handleAuth = async (data: TSocialDataType, type: TSocialAuthType) => {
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
        setCurrentStep("code");

        return;
      }

      HelperService.setupAuthData(res);

      if (res.flow === "login" && !res.twoFactorAuth) {
        const { data: userInfo } = await accountService.getAccountUserInfo();

        setAccountInfo({
          connected: true,
          ...userInfo,
        });

        return;
      }

      if (res.flow === "create") {
        setCurrentStep("referral-code");
      }

      // if (!userInfo.newInvestor) {
      //   navigate("/account");

      //   return;
      // }

      // if (localReferralCode) {
      //   addCode(localReferralCode);
      // } else {
      //   setCurrentStep("referral-code");
      // }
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

  // const addCode = (code: string) => {
  //   if (!setAccountPageActiveTab) {
  //     return;
  //   }

  //   try {
  //     navigate("/account");
  //     setAccountPageActiveTab("Settings");

  //     console.log("code: ", code);
  //   } catch (error) {
  //     LoggerService.error("Error during adding referral code", error);
  //   }
  // };

  useEffect(() => {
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
        <title>Login</title>
      </Helmet>

      <Box className={classnames(st.container)} mt={5} mb={5}>
        {currentStep === "sign-up" && <SignUpStep handleAuth={handleAuth} />}

        {currentStep === "referral-code" && (
          <ReferralCodeStep
            accountInfo={accountInfo}
            setAccountInfo={setAccountInfo}
          />
        )}

        {!isReqError && currentStep === "code" && (
          <AuthCodeStep
            twoFaToken={twoFaToken}
            userPhoneNumber={userPhoneNumber}
            setIsReqError={setIsReqError}
            setCurrentStep={setCurrentStep}
            setCurrentDate={setCurrentDate}
          />
        )}

        {!isReqError && currentStep === "confirm" && (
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
