import { useState } from "react";
import { Box } from "@mui/material";
import { DateTime } from "luxon";

import { Button } from "@components";
import { accountService } from "@api";
import { LoggerService } from "@services";

import st from "./code-step.module.css";

type Props = {
  userPhoneNumber: number | null
  setCurrentStep: React.Dispatch<React.SetStateAction<"login" | "code" | "confirm">>
  setCurrentDate: React.Dispatch<React.SetStateAction<number | null>>
}

export const CodeStep = ({
  userPhoneNumber,
  setCurrentDate,
  setCurrentStep,
}: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const sendCode = async () => {
    setIsLoaded(false);

    try {
      await accountService.post2faEntryCode();

      setCurrentStep("confirm");

      const time = DateTime.now().plus({ minutes: 2 }).toUnixInteger();
      setCurrentDate(time);
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
    } finally {
      setIsLoaded(true);
    }
  };

  return (
    <>
      <Box
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={ { xs: 1 } }
      >Two-Factor Authentication</Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ { xs: 2, md: 3 } }
      >SMS will send to number ending in { userPhoneNumber && ( <span>{ userPhoneNumber }</span> ) }</Box>

      <Box className={ st.buttons }>
        <Button
          className={ st.button }
          type="submit"
          style="colorfull"
          loading={ !isLoaded }
          disabled={ !isLoaded }
          onClick={ sendCode }
        >Send Code</Button>

        <Button
          className={ st.link }
          type="button"
          style="icon"
          onClick={ () => {
            localStorage.removeItem("au-t");
            localStorage.removeItem("entryUN");
            localStorage.removeItem("entryType");

            setCurrentStep("login");
          } }
        >Back</Button>
      </Box>
    </>
  );
};
