import { useState } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import classnames from "classnames";

import { LoggerService } from "@services";
import { AppContext } from "@context";
import { accountService } from "@api";
import { Button } from "@components";

import { TwoFactorFirstStep } from "./components/first-step";
import { TwoFactorSecondStep } from "./components/second-step";

import st from "./two-factor-auth.module.css";

interface FormPhoneFields {
  phone: string
}

interface FormCodeFields {
  code: string
}

export const TwoFactorAuth = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const setAccountInfo = useContextSelector(AppContext, state => state.setAccountInfo);

  const [isFirstStepLoaded, setIsFirstStepLoaded] = useState<boolean>(true);
  const [isSecondStepLoaded, setIsSecondStepLoaded] = useState<boolean>(true);
  const [currentStep, setCurrentStep] = useState<"first" | "second">("first");

  const sendPhone = async (values: FormPhoneFields) => {
    if(values.phone === "" || !setAccountInfo) {
      return;
    }

    setIsFirstStepLoaded(false);

    try {
      await accountService.deleteInvestor();

      setCurrentStep("second");
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
    } finally {
      setIsFirstStepLoaded(true);
    }
  };

  const sendCode = async (values: FormCodeFields) => {
    if(values.code === "" || !setAccountInfo) {
      return;
    }

    setIsFirstStepLoaded(false);

    try {
      await accountService.deleteInvestor();

      setCurrentStep("second");
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
    } finally {
      setIsFirstStepLoaded(true);
    }
  };

  return (
    <div className={ st.wrapper }>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ .5 }
      >Two-Factor Authentication</Box>

      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ 3 }
      >Double up on security by protecting your AlphaAccount with two-factor authentication (2FA)</Box>

      { currentStep === "first" ? (
        <TwoFactorFirstStep
          sendForm={ sendPhone }
          isFirstStepLoaded={ isFirstStepLoaded }
          setIsFirstStepLoaded={ setIsFirstStepLoaded }
        />
      ) : (
        <TwoFactorSecondStep
          sendForm={ sendCode }
          setCurrentStep={ setCurrentStep }
          isSecondStepLoaded={ isSecondStepLoaded }
        />
      ) }

      { accountInfo?.security?.twoFactorAuth && (
        <Box className={ st.footer }>
          <Box mb={ 1 }>
            <Button
              className={ classnames(st.butt, st.link) }
              type="submit"
              style="link"
              loading={ !isSecondStepLoaded }
              disabled={ false }
            >Activate on new number</Button>
          </Box>

          <Button
            className={ classnames(st.butt, st.link) }
            type="submit"
            style="link"
            loading={ !isSecondStepLoaded }
            disabled={ false }
          >Disable two-factor authentication</Button>
        </Box>
      ) }
    </div>
  );
};
