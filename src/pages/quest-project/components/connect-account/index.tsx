import classnames from "classnames";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Account } from "@components";

import st from "./connect-account.module.css";

type Props = {
  title: string;
  redirectUrl?: string;
};

export const ConnectAccount = ({ title, redirectUrl }: Props) => {
  return (
    <section className={st.wrapper}>
      {title && (
        <Box component="p" className="c-font-16-22 c-font-color" mb={2}>
          {title}
        </Box>
      )}

      <Account redirectUrl={redirectUrl ? redirectUrl : "/account"} />

      <Box component="p" className={classnames(st.text, "c-font-12-16")} mt={2}>
        <Trans>By login, you agree to the</Trans>{" "}
        <Link
          to="/terms-and-condition"
          className={classnames(st.link, "c-font-12-16")}
        >
          <Trans>Terms of Service</Trans>
        </Link>{" "}
        and{" "}
        <Link
          to="/privacy-policy"
          className={classnames(st.link, "c-font-12-16")}
        >
          <Trans>Privacy Policy</Trans>
        </Link>
        .
      </Box>
    </section>
  );
};
