import { useMemo, useState } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import { Trans } from "@lingui/macro";

import { Button } from "@components";
import { accountService } from "@api";
import { LoggerService } from "@services";
import { AppContext, AnalyticsContext } from "@context";

import st from "./first-step.module.css";

type Props = {
  setIsReqError: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentStep: React.Dispatch<
    React.SetStateAction<"first" | "second" | "third" | "fourth">
  >;
  setCurrentDate: React.Dispatch<React.SetStateAction<number | null>>;
  setActiveFlow: React.Dispatch<
    React.SetStateAction<"Change number" | "Remove 2fa" | null>
  >;
};

export const TwoFactorFirstStep = ({
  setIsReqError,
  setCurrentStep,
  setCurrentDate,
  setActiveFlow,
}: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const sendCode = async () => {
    setIsLoaded(false);

    try {
      await accountService.post2faDisconnect();

      setCurrentStep("second");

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

    LoggerService.error("Error during disconnect 2fa - send code step", error);
  };

  const isDisabled = useMemo(() => {
    if (!isLoaded) {
      return true;
    }

    return false;
  }, [isLoaded]);

  const userPhone = useMemo(() => {
    if (accountInfo?.security?.phoneNumber) {
      return accountInfo.security.phoneNumber.slice(-2);
    }

    return "";
  }, [accountInfo]);

  return (
    <>
      <Box className="c-font-14-20 c-font-color" component="p" mb={1.2}>
        <Trans>Send code to your current phone number</Trans>{" "}
        {userPhone !== "" && `which ends on ${userPhone}`}
      </Box>

      <Box className={st.form} mb={2}>
        <Button
          className={st.button}
          type="submit"
          style="task"
          loading={!isLoaded}
          disabled={isDisabled}
          onClick={sendCode}
        >
          <Trans>Send</Trans>
        </Button>
      </Box>

      <Box className={st.footer}>
        <Button
          className={st.link}
          type="button"
          style="icon"
          onClick={() => setActiveFlow(null)}
        >
          <Trans>Cancel</Trans>
        </Button>
      </Box>
    </>
  );
};
