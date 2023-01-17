import { useMemo, useState } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import { DateTime } from "luxon";

import { Button } from "@components";
import { accountService } from "@api";
import { LoggerService } from "@services";
import { AppContext } from "@context";

import st from "./first-step.module.css";

type Props = {
  setCurrentStep: React.Dispatch<React.SetStateAction<"first" | "second" | "third" | "fourth">>
  setCurrentDate: React.Dispatch<React.SetStateAction<number | null>>
  setActiveFlow: React.Dispatch<React.SetStateAction<"Change number" | "Remove 2fa" | null>>
}

export const TwoFactorFirstStep = ({
  setCurrentStep,
  setCurrentDate,
  setActiveFlow,
}: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);

  const sendCode = async () => {
    setIsLoaded(false);

    try {
      await accountService.post2faDisconnect();

      setCurrentStep("second");

      const time = DateTime.now().plus({ minutes: 2 }).toUnixInteger();
      setCurrentDate(time);
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
    } finally {
      setIsLoaded(true);
    }
  };

  const isDisabled = useMemo(() => {
    if(!isLoaded) {
      return true;
    }

    return false;
  }, [isLoaded]);

  const userPhone = useMemo(() => {
    if(accountInfo?.security?.phoneNumber) {
      return accountInfo.security.phoneNumber.slice(-2);
    }

    return "";
  }, [accountInfo]);

  return (
    <>
      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ 1.2 }
      >Send code to your current phone number { userPhone !== "" && `which ends on ${ userPhone }` }</Box>

      <Box
        className={ st.form }
        mb={ 2 }
      >
        <Button
          className={ st.button }
          type="submit"
          style="task"
          loading={ !isLoaded }
          disabled={ isDisabled }
          onClick={ sendCode }
        >Send Code</Button>
      </Box>

      <Box className={ st.footer }>
        <Button
          className={ st.link }
          type="button"
          style="icon"
          onClick={ () => setActiveFlow(null) }
        >Cancel</Button>
      </Box>
    </>
  );
};
