import { useState } from "react";
import { Box } from "@mui/material";

import { TwoFactorFirstStep } from "./components/first-step";
import { TwoFactorSecondStep } from "./components/second-step";

type Props = {
  setIsReqError: React.Dispatch<React.SetStateAction<boolean>>
}

export const AddingTwoFactorAuth = ({
  setIsReqError,
}: Props) => {
  const [currentDate, setCurrentDate] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState<"first" | "second">("first");

  return (
    <>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ .5 }
      >Two-Factor Authentication</Box>

      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ { xs: 3 } }
      >Double up on security by protecting your AlphaAccount with two-factor authentication (2FA)</Box>

      { currentStep === "first" && (
        <TwoFactorFirstStep
          setIsReqError={ setIsReqError }
          setCurrentStep={ setCurrentStep }
          setCurrentDate={ setCurrentDate }
        />
      ) }

      { currentStep === "second" && (
        <TwoFactorSecondStep
          setIsReqError={ setIsReqError }
          currentDate={ currentDate }
          setCurrentStep={ setCurrentStep }
          setCurrentDate={ setCurrentDate }
        />
      ) }
    </>
  );
};
