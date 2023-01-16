import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";

import { TwoFactorAuth } from "./components/two-factor-auth";
import { VerificationInfo } from "./components/verification-info";

export const Security = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);

  return (
    <>
      <Box mb={ 3 }>
        <TwoFactorAuth />
      </Box>

      <VerificationInfo />
    </>
  );
};
