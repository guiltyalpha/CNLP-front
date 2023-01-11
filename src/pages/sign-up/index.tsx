import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { AppContext } from "@context";

import { SignUpStep } from "./components/sign-up-step";
import { ReferralCodeStep } from "./components/referral-code-step";

import st from "./sign-up.module.css";

export const SignUp = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const localReferralCode = useContextSelector(AppContext, state => state.localReferralCode);
  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);

  const [currentStep, setCurrentStep] = useState<"sign-up" | "referral-code">("sign-up");

  useEffect(() => {
    if(accountInfo?.connected && accountInfo?.referralCode === null && localReferralCode === "") {
      setCurrentStep("referral-code");
    }
  }, [accountInfo, localReferralCode]);

  useEffect(() => {
    return () => {
      componentMounted.current = false;

      if(prevLocation) {
        prevLocation.current = location.pathname;
      }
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
        { currentStep === "sign-up" && (
          <SignUpStep />
        ) }

        { currentStep === "referral-code" && (
          <ReferralCodeStep accountInfo={ accountInfo }/>
        ) }
      </Box>
    </div>
  );
};
