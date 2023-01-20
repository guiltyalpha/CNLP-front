import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { AppContext } from "@context";

import { Username } from "./components/username";
import { Referral } from "./components/referral";
import { Accounts } from "./components/accounts";

export const PersonalInfo = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  return (
    <>
      <Box mb={3}>
        <Username />
      </Box>

      {accountInfo?.isAbilityToBeReferrer && (
        <Box mb={3}>
          <Referral />
        </Box>
      )}

      <Accounts />
    </>
  );
};
