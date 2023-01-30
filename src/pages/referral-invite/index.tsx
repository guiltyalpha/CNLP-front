import { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";

const ReferralInvite = () => {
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
  const setIsReferralCodeLoading = useContextSelector(
    AppContext,
    state => state.setIsReferralCodeLoading,
  );
  const setIsReferralPopupResultOpen = useContextSelector(
    AppContext,
    state => state.setIsReferralPopupResultOpen,
  );
  const setAccountPageActiveTab = useContextSelector(
    AppContext,
    state => state.setAccountPageActiveTab,
  );

  useEffect(() => {
    if (
      !setLocalReferralCode ||
      !setAccountPageActiveTab ||
      !setIsReferralCodeLoading ||
      !setIsReferralPopupResultOpen
    ) {
      return;
    }

    const code = searchParams.get("code");

    if (!code && accountInfo?.connected) {
      navigate("/account");

      return;
    }

    if (!code && !accountInfo?.connected) {
      navigate("/sign-up");

      return;
    }

    if (accountInfo?.connected && code) {
      setAccountPageActiveTab("Settings");

      if (accountInfo?.isAbilityToBeReferrer) {
        setLocalReferralCode(code);
        setIsReferralCodeLoading(true);

        navigate("/account");

        return;
      }

      setLocalReferralCode(null);
      navigate("/account");
      setIsReferralPopupResultOpen({
        open: true,
        type: "error",
      });

      return;
    }

    if (!accountInfo?.connected && code) {
      setLocalReferralCode(code);
      navigate("/sign-up");
    }
  }, [accountInfo]);

  return <div className="background-other"></div>;
};

export default ReferralInvite;
