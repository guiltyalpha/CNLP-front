import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";

import { AppContext } from "@context";
import { Button } from "@components";

import st from "./activ-two-factor-auth.module.css";

type Props = {
  setActiveFlow: React.Dispatch<
    React.SetStateAction<"Change number" | "Remove 2fa" | null>
  >;
};

export const ActivTwoFactorAuth = ({ setActiveFlow }: Props) => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  return (
    <>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: accountInfo?.security?.phoneNumber ? 0.5 : 3 }}
      >
        Two-Factor Authentication has been activated
      </Box>

      {accountInfo?.security?.phoneNumber && (
        <Box className="c-font-14-20 c-font-color" component="p" mb={3}>
          {accountInfo.security.phoneNumber}
        </Box>
      )}

      <Box className={st.footer}>
        <Box mb={1.2}>
          <Button
            className={st.link}
            type="submit"
            style="icon"
            onClick={() => {
              setActiveFlow("Change number");
            }}
          >
            Activate on new number
          </Button>
        </Box>

        <Button
          className={st.link}
          type="submit"
          style="icon"
          onClick={() => {
            setActiveFlow("Remove 2fa");
          }}
        >
          Disable two-factor authentication
        </Button>
      </Box>
    </>
  );
};
