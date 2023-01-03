import { Box } from "@mui/material";

import { Username } from "./components/username";
import { Referral } from "./components/referral";
import { Accounts } from "./components/accounts";

export const PersonalInfo = () => {
  return (
    <>
      <Box mb={ 3 }>
        <Username />
      </Box>

      <Box mb={ 3 }>
        <Referral />
      </Box>

      <Accounts />
    </>
  );
};
