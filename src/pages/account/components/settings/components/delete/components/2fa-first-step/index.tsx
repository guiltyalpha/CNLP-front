import { useMemo, useState } from "react";
import { Box } from "@mui/material";
import { DateTime } from "luxon";

import { Button } from "@components";
import { accountService } from "@api";
import { LoggerService } from "@services";

import st from "./2fa-first-step.module.css";

type Props = {
  setIsReqError: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentStep: React.Dispatch<
    React.SetStateAction<"init" | "code" | "confirm">
  >;
  setCurrentDate: React.Dispatch<React.SetStateAction<number | null>>;
};

export const TwoFactorFirstStep = ({
  setIsReqError,
  setCurrentStep,
  setCurrentDate,
}: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const sendCode = async () => {
    setIsLoaded(false);

    try {
      await accountService.deleteInvestor2FaCode();

      setCurrentStep("confirm");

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

    if(response.status === 429 || response.status === 400 && response.data.errorCode === 1003) {
      setIsReqError(true);

      return;
    }

    LoggerService.error("Error during delete account - code step", error);
  };

  const isDisabled = useMemo(() => {
    if(!isLoaded) {
      return true;
    }

    return false;
  }, [isLoaded]);

  return (
    <>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={0.5}
      >
        Delete your account
      </Box>

      <Box className="c-font-14-20 c-font-color" component="p" mb={3}>
        Enter your details to delete your account
      </Box>

      <Box className="c-font-14-20 c-font-color" component="p" mb={1.2}>
        Pass Two-Factor Authentication to delete your account
      </Box>

      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ 3 }
      >Enter your details to delete your account</Box>

      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ 1.2 }
      >Pass Two-Factor Authentication to delete your account</Box>

      <Box
        className={ st.form }
        mb={ 2 }
      >
        <Button
          className={st.button}
          type="submit"
          style="task"
          loading={ !isLoaded }
          disabled={ isDisabled }
          onClick={ sendCode }
        >Send</Button>
      </Box>

      <div className={st.footer}>
        <Button
          className={st.link}
          type="button"
          style="icon"
          loading={!isLoaded}
          disabled={!isLoaded}
          onClick={() => setCurrentStep("init")}
        >
          Cancel
        </Button>
      </div>
    </>
  );
};
