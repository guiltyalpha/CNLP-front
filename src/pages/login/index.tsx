import { useEffect, useRef, useState } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, Navigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";
import { DateTime } from "luxon";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { TSocialDataType, TSocialAuthType } from "@models";
import { LoggerService } from "@services";
import { accountService } from "@api";

import { InitStep } from "./components/init-step";
import { CodeStep } from "./components/code-step";
import { ConfirmStep } from "./components/confirm-step";
import { LimitMessage } from "./components/limit-message";

import st from "./login.module.css";

export const Login = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const [currentStep, setCurrentStep] = useState<"login" | "code" | "confirm">(
    "login",
  );
  const [currentDate, setCurrentDate] = useState<number | null>(null);
  const [userPhoneNumber, setUserPhoneNumber] = useState<number | null>(null);
  const [isReqError, setIsReqError] = useState<boolean>(false);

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
  const setCountDate = useContextSelector(
    AppContext,
    state => state.setCountDate,
  );

  const handleAuth = async (data: TSocialDataType, type: TSocialAuthType) => {
    if (!setAccountInfo || !setCountDate || !setIsSocialAuthLoaded) {
      return;
    }

    if (data.error && setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(true);

      return;
    }

    try {
      const { data: res } = await accountService.socialEntry(type, data);

      localStorage.setItem("au-t", res.accessToken);
      const auD = DateTime.now().plus({ minutes: 1440 }).toUnixInteger();
      localStorage.setItem("auD-t", `${auD}`);

      localStorage.setItem("entryUN", res.entryUsername);
      localStorage.setItem("entryType", type);

      if (res.twoFactorAuth) {
        setUserPhoneNumber(res.phoneNumber);
        setCurrentStep("code");

        return;
      }

      const { data: userInfo } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...userInfo,
      });

      const date = `${DateTime.fromSeconds(auD)}`;
      setCountDate(date);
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
    return () => {
      componentMounted.current = false;

      if (prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, [accountInfo]);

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
        {!isReqError && currentStep === "login" && (
          <InitStep handleAuth={handleAuth} />
        )}

        {!isReqError && currentStep === "code" && (
          <CodeStep
            userPhoneNumber={userPhoneNumber}
            setIsReqError={setIsReqError}
            setCurrentStep={setCurrentStep}
            setCurrentDate={setCurrentDate}
          />
        )}

        {!isReqError && currentStep === "confirm" && (
          <ConfirmStep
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
