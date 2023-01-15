import { useState } from "react";
import { useContextSelector } from "use-context-selector";
import { useNavigate } from "react-router-dom";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { accountService } from "@api";
import { LoggerService } from "@services";

import { InitStep } from "./components/init-step";
import { DeletePopup } from "./components/delete-popup";
import { TwoFactorFirstStep } from "./components/2fa-first-step";
import { TwoFactorSecondStep } from "./components/2fa-second-step";
import { LimitMessage } from "../limit-message";

export const Delete = () => {
  const navigate = useNavigate();
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isReqError, setIsReqError] = useState<boolean>(false);
  const [currentStep, setCurrentStep] = useState<"init" | "code" | "confirm">(
    "init",
  );
  const [currentDate, setCurrentDate] = useState<number | null>(null);
  const [deleteToken, setDeleteToken] = useState<number | null>(null);

  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );

  const deleteUser = async () => {
    if (!setAccountInfo) {
      return;
    }

    setIsLoaded(false);

    try {
      await accountService.deleteInvestor({
        deleteToken: deleteToken,
      });

      setAccountInfo({
        connected: false,
        wallet: null,
        username: "",
        newInvestor: false,
        connectedAccounts: {
          discord: null,
          telegram: null,
          twitter: null,
        },
      });

      navigate("/");
    } catch (err: any) {
      LoggerService.error("Error during delete account", err);
    } finally {
      setIsLoaded(true);
    }
  };

  return (
    <>
      {currentStep === "init" && (
        <InitStep
          setIsPopupOpen={setIsPopupOpen}
          setCurrentStep={setCurrentStep}
          isLoaded={isLoaded}
        />
      )}

      {currentStep === "code" && (
        <TwoFactorFirstStep
          setIsReqError={setIsReqError}
          setCurrentStep={setCurrentStep}
          setCurrentDate={setCurrentDate}
        />
      )}

      {currentStep === "confirm" && (
        <TwoFactorSecondStep
          currentDate={currentDate}
          setIsReqError={setIsReqError}
          setCurrentStep={setCurrentStep}
          setCurrentDate={setCurrentDate}
          setIsPopupOpen={setIsPopupOpen}
          setDeleteToken={setDeleteToken}
        />
      )}

      <DeletePopup
        isPopupOpen={isPopupOpen}
        setIsPopupOpen={setIsPopupOpen}
        handleDelete={deleteUser}
        handleCancelDelete={() => setCurrentStep("init")}
      />

      {isReqError && <LimitMessage />}
    </>
  );
};
