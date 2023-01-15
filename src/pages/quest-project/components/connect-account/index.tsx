import classnames from "classnames";
import { Link } from "react-router-dom";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";

import { Account } from "@components";

import st from "./connect-account.module.css";

type Props = {
  title: string;
};

export const ConnectAccount = ({ title }: Props) => {
  return (
    <section className={st.wrapper}>
      {title && (
        <Box component="p" className="c-font-16-22 c-font-color" mb={2}>
          {title}
        </Box>
      )}

      <Account />

      <Box component="p" className={classnames(st.text, "c-font-12-16")} mt={2}>
        By login, you agree to the{" "}
        <Link
          to="/terms-and-condition"
          className={classnames(st.link, "c-font-12-16")}
        >
          Terms of Service
        </Link>{" "}
        and{" "}
        <Link
          to="/privacy-policy"
          className={classnames(st.link, "c-font-12-16")}
        >
          Privacy Policy
        </Link>
        .
      </Box>
    </section>
  );
};
