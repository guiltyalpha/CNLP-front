import { useMemo } from "react";
import { Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { FormikProps, useFormik } from "formik";
import { Trans } from "@lingui/macro";

import { IAccount } from "@models";
import { Icon, Button, Input } from "@components";
import { LoggerService } from "@services";
import { accountService } from "@api";

import st from "./referral-code-step.module.css";

type Props = {
  accountInfo: IAccount | null | undefined;
  setAccountInfo: React.Dispatch<React.SetStateAction<IAccount>> | undefined;
};

interface FormFields {
  referralCode: string;
}

export const ReferralCodeStep = ({ accountInfo, setAccountInfo }: Props) => {
  const initialValues: FormFields = {
    referralCode: "",
  };

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    onSubmit: sendForm,
  });

  const entryType = useMemo(() => {
    const authType = localStorage.getItem("entryType");

    if (authType) {
      return authType;
    }

    return "";
  }, [accountInfo]);

  const entryUserName = useMemo(() => {
    const userName = localStorage.getItem("entryUN");

    if (userName) {
      return userName;
    }

    return "";
  }, [accountInfo]);

  async function sendForm(values: FormFields) {
    if (!setAccountInfo) {
      return;
    }

    if (values.referralCode === "") {
      const { data: userInfo } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...userInfo,
      });

      return;
    }

    try {
      await accountService.putInvestor({
        referralCode: values.referralCode,
      });

      const { data: userInfo } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...userInfo,
      });
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
    }
  }

  return (
    <>
      <Box
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={{ xs: 1 }}
      >
        <Trans>Referral code</Trans>
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>
          If you have a code, you can add it here or later in the settings
        </Trans>
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>You signed up with</Trans>{" "}
        <span className="c-capitalize">{entryType}</span>
      </Box>

      <Box
        className={classnames(st["user-label"], st[`button-${entryType}`])}
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Icon name={entryType} size="24" />

        <Box
          component="span"
          className="c-font-16-22 c-fw-500 c-font-color"
          ml={2}
        >
          {entryUserName}
        </Box>
      </Box>

      <Box mb={{ xs: 2, md: 3 }} className={st.decor} />

      <form
        className={st.form}
        autoComplete="off"
        onSubmit={e => {
          e.preventDefault();
          formik.handleSubmit();
        }}
      >
        <Box mb={{ xs: 2, md: 3 }}>
          <Input
            className="c-full-width"
            placeholder="Add Referral Code"
            name="referralCode"
            value={formik.values.referralCode}
            onChange={e => {
              formik.setTouched({ ...formik.touched, referralCode: true });
              formik.handleChange(e);
            }}
          />
        </Box>

        <Button className={st.butt} type="submit" style="colorfull">
          <div>
            <Trans>Continue</Trans>
          </div>
        </Button>
      </form>

      <Box
        className="c-font-14-20 c-font-color-2"
        component="p"
        mt={{ xs: 2, md: 3 }}
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>By creating account i agree with</Trans>{" "}
        <Link
          to="/privacy-policy"
          className={classnames(st["link-u"], "c-font-color-2")}
        >
          <Trans>Privacy policy</Trans>
        </Link>
      </Box>
    </>
  );
};
