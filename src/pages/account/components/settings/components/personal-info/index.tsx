import { FormikProps, useFormik } from "formik";
import { Box } from "@mui/material";

import { Icon, Button, Input } from "@components";

import { Username } from "./components/username";
import { Referral } from "./components/referral";
import { Accounts } from "./components/accounts";

interface FormFields {
  username: string
}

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
