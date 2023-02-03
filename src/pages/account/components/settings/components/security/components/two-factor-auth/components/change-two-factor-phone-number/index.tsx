import { useState } from "react";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { TwoFactorFirstStep } from "./components/first-step";
import { TwoFactorSecondStep } from "./components/second-step";
import { TwoFactorThirdStep } from "./components/third-step";
import { TwoFactorFourthStep } from "./components/fourth-step";

type Props = {
  setIsReqError: React.Dispatch<React.SetStateAction<boolean>>;
  setActiveFlow: React.Dispatch<
    React.SetStateAction<"Change number" | "Remove 2fa" | null>
  >;
};

export const ChangeTwoFactorPhoneNumber = ({
  setIsReqError,
  setActiveFlow,
}: Props) => {
  const [phoneValue, setPhoneValue] = useState<string>("");
  const [currentDate, setCurrentDate] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState<
    "first" | "second" | "third" | "fourth"
  >("first");

  return (
    <>
      <Box className="c-font-20-24 c-fw-500 c-font-color" component="p" mb={3}>
        <Trans>Activate 2FA on new number</Trans>
      </Box>

      {currentStep === "first" && (
        <TwoFactorFirstStep
          setIsReqError={setIsReqError}
          setActiveFlow={setActiveFlow}
          setCurrentStep={setCurrentStep}
          setCurrentDate={setCurrentDate}
        />
      )}

      {currentStep === "second" && (
        <TwoFactorSecondStep
          currentDate={currentDate}
          setIsReqError={setIsReqError}
          setCurrentStep={setCurrentStep}
          setCurrentDate={setCurrentDate}
        />
      )}

      {currentStep === "third" && (
        <TwoFactorThirdStep
          phoneValue={phoneValue}
          setPhoneValue={setPhoneValue}
          setIsReqError={setIsReqError}
          setCurrentStep={setCurrentStep}
          setActiveFlow={setActiveFlow}
          setCurrentDate={setCurrentDate}
        />
      )}

      {currentStep === "fourth" && (
        <TwoFactorFourthStep
          phoneValue={phoneValue}
          currentDate={currentDate}
          setIsReqError={setIsReqError}
          setActiveFlow={setActiveFlow}
          setCurrentStep={setCurrentStep}
          setCurrentDate={setCurrentDate}
        />
      )}
    </>
  );
};
