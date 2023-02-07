import { useState } from "react";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { Trans } from "@lingui/macro";

import { Button } from "@components";
import { authService } from "@api";
import { LoggerService } from "@services";

import st from "./code-step.module.css";
import { amplitude } from "@analytics";
import { useContextSelector } from "use-context-selector";
import { AppContext } from "@context";
import { useLocation } from "react-router-dom";

type Props = {
  userPhoneNumber: number | null;
  twoFaToken: string | null;
  setIsReqError: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentStep: React.Dispatch<
    React.SetStateAction<
      "login" | "sign-up" | "referral-code" | "code" | "confirm"
    >
  >;
  setCurrentDate: React.Dispatch<React.SetStateAction<number | null>>;
};

export const AuthCodeStep = ({
  userPhoneNumber,
  twoFaToken,
  setIsReqError,
  setCurrentDate,
  setCurrentStep,
}: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const location = useLocation();

  const sendCode = async () => {
    if (!twoFaToken) {
      return;
    }

    setIsLoaded(false);

    try {
      await authService.post2faEntryCode({ twoFactorAuthToken: twoFaToken });

      setCurrentStep("confirm");

      amplitude.captureEvent({
        eventType: "login_complete",
        eventOptions: {
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || "unknown",
        },
      });

      const time = DateTime.now().plus({ minutes: 2 }).toUnixInteger();
      setCurrentDate(time);
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoaded(true);
    }
  };

  const handleError = (error: any) => {
    const { response } = error;

    if (
      response.status === 429 ||
      (response.status === 400 && response.data.errorCode === 1003)
    ) {
      setIsReqError(true);

      return;
    }

    LoggerService.error("Error during login entry code", error);
  };

  return (
    <>
      <Box
        className="c-font-24-26 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={{ xs: 1 }}
      >
        <Trans>Two-Factor Authentication</Trans>
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>
          SMS with the code will be sent to a phone number ending with
        </Trans>{" "}
        {userPhoneNumber && <span>{userPhoneNumber}</span>}
      </Box>

      <Box className={st.buttons}>
        <Button
          className={st.button}
          type="submit"
          style="colorfull"
          loading={!isLoaded}
          disabled={!isLoaded}
          onClick={sendCode}
        >
          <Trans>Send Code</Trans>
        </Button>

        <Button
          className={st.link}
          type="button"
          style="icon"
          onClick={() => {
            localStorage.removeItem("au-t");
            localStorage.removeItem("auD-t");
            localStorage.removeItem("entryUN");
            localStorage.removeItem("entryType");

            setCurrentStep("login");
          }}
        >
          <Trans>Back</Trans>
        </Button>
      </Box>
    </>
  );
};
