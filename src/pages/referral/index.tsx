import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";
import { LoggerService } from "@services";

export const Referral = () => {
  const navigate = useNavigate();

  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const setLocalReferralCode = useContextSelector(AppContext, state => state.setLocalReferralCode);

  const addCode = () => {
    try {
      navigate("/account");
    } catch (error) {
      LoggerService.error("Error during adding referral code", error);
    }
  };

  useEffect(() => {
    if(accountInfo?.connected) {
      addCode();

      return;
    }

    if(setLocalReferralCode) {
      setLocalReferralCode("code");
    }

    navigate("/sign-up");
  }, [accountInfo]);

  return (
    <div style={ { flex: 1 } }></div>
  );
};