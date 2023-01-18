import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";
import { LoggerService } from "@services";

export const Referral = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const setLocalReferralCode = useContextSelector(
    AppContext,
    state => state.setLocalReferralCode,
  );
  const setAccountPageActiveTab = useContextSelector(
    AppContext,
    state => state.setAccountPageActiveTab,
  );

  const addCode = (code: string) => {
    if (!setAccountPageActiveTab) {
      return;
    }

    try {
      navigate("/account");
      setAccountPageActiveTab("Settings");

      console.log("referral page code: ", code);
    } catch (error) {
      LoggerService.error("Error during adding referral code", error);
    }
  };

  useEffect(() => {
    const code = searchParams.get("code");

    if (accountInfo?.connected && code) {
      if (accountInfo?.newInvestor) {
        addCode(code);
      }

      return;
    }

    if (setLocalReferralCode) {
      setLocalReferralCode("code");
    }

    navigate("/sign-up");
  }, [accountInfo]);

  return <div style={{ flex: 1 }}></div>;
};
