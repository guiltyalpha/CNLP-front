import { useState } from "react";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";

import { ActivTwoFactorAuth } from "./components/activ-two-factor-auth";
import { AddingTwoFactorAuth } from "./components/adding-two-factor-auth";
import { ChangeTwoFactorPhoneNumber } from "./components/change-two-factor-phone-number";
import { DisableTwoFactorAuth } from "./components/disable-two-factor-auth";

import st from "./two-factor-auth.module.css";

export const TwoFactorAuth = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const [activeFlow, setActiveFlow] = useState<"Change number" | "Remove 2fa" | null>(null);

  return (
    <div className={ st.wrapper }>
      { accountInfo?.security?.twoFactorAuth && activeFlow !== "Change number" && activeFlow !== "Remove 2fa" && (
        <ActivTwoFactorAuth
          setActiveFlow={ setActiveFlow }
        />
      ) }

      { !accountInfo?.security?.twoFactorAuth && (
        <AddingTwoFactorAuth />
      ) }

      { accountInfo?.security?.twoFactorAuth && activeFlow === "Change number" && (
        <ChangeTwoFactorPhoneNumber
          setActiveFlow={ setActiveFlow }
        />
      ) }

      { accountInfo?.security?.twoFactorAuth && activeFlow === "Remove 2fa" && (
        <DisableTwoFactorAuth
          setActiveFlow={ setActiveFlow }
        />
      ) }
    </div>
  );
};
