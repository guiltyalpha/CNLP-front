import { useState } from "react";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";

import { ActivTwoFactorAuth } from "./components/activ-two-factor-auth";
import { AddingTwoFactorAuth } from "./components/adding-two-factor-auth";
import { ChangeTwoFactorPhoneNumber } from "./components/change-two-factor-phone-number";
import { DisableTwoFactorAuth } from "./components/disable-two-factor-auth";
import { LimitMessage } from "../../../limit-message";

import st from "./two-factor-auth.module.css";

export const TwoFactorAuth = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const [activeFlow, setActiveFlow] = useState<
    "Change number" | "Remove 2fa" | null
  >(null);
  const [isReqError, setIsReqError] = useState<boolean>(false);

  return (
    <div className={st.wrapper}>
      {!isReqError &&
        accountInfo?.security?.twoFactorAuth &&
        activeFlow !== "Change number" &&
        activeFlow !== "Remove 2fa" && (
          <ActivTwoFactorAuth setActiveFlow={setActiveFlow} />
        )}

      {!isReqError && !accountInfo?.security?.twoFactorAuth && (
        <AddingTwoFactorAuth setIsReqError={setIsReqError} />
      )}

      {!isReqError &&
        accountInfo?.security?.twoFactorAuth &&
        activeFlow === "Change number" && (
          <ChangeTwoFactorPhoneNumber
            setIsReqError={setIsReqError}
            setActiveFlow={setActiveFlow}
          />
        )}

      {!isReqError &&
        accountInfo?.security?.twoFactorAuth &&
        activeFlow === "Remove 2fa" && (
          <DisableTwoFactorAuth
            setIsReqError={setIsReqError}
            setActiveFlow={setActiveFlow}
          />
        )}

      {isReqError && <LimitMessage />}
    </div>
  );
};
