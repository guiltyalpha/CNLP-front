import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { AppContext } from "@context";
import { Loader } from "@components";

import { SignUpStep } from "./components/sign-up-step";
import { ReferralCodeStep } from "./components/referral-code-step";

import st from "./sign-up.module.css";

export const SignUp = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const loginSocial = useContextSelector(AppContext, state => state.loginSocial);
  const socialAuth = useContextSelector(AppContext, state => state.socialAuth);
  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [currentStep, setCurrentStep] = useState<"sign-up" | "referral-code">("sign-up");

  const handleLogin = (type: "twitter" | "discord") => {
    if(!loginSocial) {
      return;
    }

    loginSocial(type);
  };

  const handleStorageChange = (e: any) => {
    let type: "twitter" | "discord" | null = null;

    if(e.key === "twitterCode") {
      type = "twitter";
    }

    if(e.key === "discordCode") {
      type = "discord";
    }

    if(type === null) {
      return;
    }

    const { newValue: code } = e;

    if(code && code !== "true" && socialAuth) {
      socialAuth(code, type);
    }
  };

  useEffect(() => {
    if(accountInfo?.username) {
      setCurrentStep("referral-code");
    }
  }, [accountInfo]);

  useEffect(() => {
    return () => {
      componentMounted.current = false;

      if(prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  useEffect(() => {
    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <div className="background-other">
      <Helmet>
        <title>Login</title>
      </Helmet>

      <Box
        className={ classnames(st.container) }
        mt={ 5 }
        mb={ 5 }
      >
        { !isLoaded ? (
          <Loader />
        ) : (
          <>
            { currentStep === "sign-up" && (
              <SignUpStep handleLogin={ handleLogin } />
            ) }

            { currentStep === "referral-code" && (
              <ReferralCodeStep accountInfo={ accountInfo }/>
            ) }
          </>
        ) }
      </Box>
    </div>
  );
};
