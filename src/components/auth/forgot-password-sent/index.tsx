import { Trans } from "@lingui/macro";
import { Box } from "@mui/material";

import { Button } from "@components";

import st from "./forgot-password-sent.module.css";

interface Props {
  handleBack: () => void;
}

export const ForgotPasswordSent = ({ handleBack }: Props) => {
  return (
    <>
      <Box
        className="c-font-24-26 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={{ xs: 1 }}
      >
        <Trans>Forgot Password</Trans>
      </Box>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 3 }}
      >
        <Trans>Check your email for password reset</Trans>
      </Box>

      <Box sx={{ width: "286px" }} mb={{ xs: 3 }}>
        <Button
          className="c-full-width"
          type="button"
          onClick={handleBack}
          style="colorfull"
        >
          <div>
            <Trans>OK</Trans>
          </div>
        </Button>
      </Box>

      <Box
        m="0 auto"
        sx={{ cursor: "pointer" }}
        className={st.back}
        onClick={handleBack}
        component="p"
      >
        <Trans>Back to Login page</Trans>
      </Box>
    </>
  );
};
