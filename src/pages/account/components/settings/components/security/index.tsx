import { Box } from "@mui/material";

import { TwoFactorAuth } from "./components/two-factor-auth";
import { VerificationInfo } from "./components/verification-info";

export const Security = () => {
  return (
    <>
      <Box mb={ 3 }>
        <TwoFactorAuth />
      </Box>

      <VerificationInfo />
    </>
  );
};
