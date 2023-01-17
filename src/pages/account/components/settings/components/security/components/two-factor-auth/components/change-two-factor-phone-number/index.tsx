import { useState } from "react";
import { Box } from "@mui/material";

import { TwoFactorFirstStep } from "./components/first-step";
import { TwoFactorSecondStep } from "./components/second-step";
import { TwoFactorThirdStep } from "./components/third-step";
import { TwoFactorFourthStep } from "./components/fourth-step";

type Props = {
  setActiveFlow: React.Dispatch<React.SetStateAction<"Change number" | "Remove 2fa" | null>>
}

export const ChangeTwoFactorPhoneNumber = ({
  setActiveFlow,
}: Props) => {
  const [currentDate, setCurrentDate] = useState<number | null>(null);
  const [currentStep, setCurrentStep] = useState<"first" | "second" | "third" | "fourth">("first");

  return (
    <>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ 3 }
      >Activate 2FA on new number</Box>

      { currentStep === "first" && (
        <TwoFactorFirstStep
          setActiveFlow={ setActiveFlow }
          setCurrentStep={ setCurrentStep }
          setCurrentDate={ setCurrentDate }
        />
      ) }

      { currentStep === "second" && (
        <TwoFactorSecondStep
          currentDate={ currentDate }
          setCurrentStep={ setCurrentStep }
          setCurrentDate={ setCurrentDate }
        />
      ) }

      { currentStep === "third" && (
        <TwoFactorThirdStep
          setCurrentStep={ setCurrentStep }
          setCurrentDate={ setCurrentDate }
        />
      ) }

      { currentStep === "fourth" && (
        <TwoFactorFourthStep
          currentDate={ currentDate }
          setCurrentStep={ setCurrentStep }
          setCurrentDate={ setCurrentDate }
        />
      ) }
    </>
  );
};
