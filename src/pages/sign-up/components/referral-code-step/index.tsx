import { useMemo } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { FormikProps, useFormik } from "formik";

import { ApiContext } from "@context";
import { IAccount } from "@models";
import { Icon, Button, Input } from "@components";
import { LoggerService } from "@services";

import st from "../../sign-up.module.css";

type Props = {
  accountInfo: IAccount | null | undefined
}

interface FormFields {
  referralCode: string
}

export const ReferralCodeStep = ({
  accountInfo,
}: Props) => {
  const navigate = useNavigate();
  const putInvestor = useContextSelector(ApiContext, state => state.putInvestor);

  const initialValues: FormFields = {
    referralCode: "",
  };

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    onSubmit: sendForm,
  });

  const iconName = useMemo(() =>  {
    if(accountInfo?.authType) {
      return accountInfo.authType;
    }

    return "";
  }, [accountInfo]);

  const userName = useMemo(() =>  {
    if(accountInfo?.entryUsername) {
      return accountInfo.entryUsername;
    }

    return "";
  }, [accountInfo]);

  async function sendForm(values: FormFields) {
    if(!putInvestor) {
      return;
    }

    if(values.referralCode === "") {
      navigate("/account");

      return;
    }

    try {
      await putInvestor({
        referralCode: values.referralCode
      });

      navigate("/account");
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
    }
  }

  return (
    <>
      <Box
        className="c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={ { xs: 1 } }
      >Referral code</Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ { xs: 2, md: 3 } }
      >If you have a code, you can add it here or later in the settings</Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ { xs: 2, md: 3 } }
      >You signed up with <span className="c-capitalize">{ iconName }</span></Box>

      <Box
        className={ classnames(st["user-label"], st[`button-${ iconName }`]) }
        component="p"
        mb={ { xs: 2, md: 3 } }
      >
        <Icon
          name={ iconName }
          size="24"
        />

        <Box
          component="span"
          className="c-font-16-22 c-fw-500 c-font-color"
          ml={ 2 }
        >{ userName }</Box>
      </Box>

      <Box
        mb={ { xs: 2, md: 3 } }
        className={ st.decor }
      />

      <form
        className={ st.form }
        autoComplete="off"
        onSubmit={ (e) => {
          e.preventDefault();
          formik.handleSubmit();
        } }
      >
        <Box mb={ { xs: 2, md: 3 } }>
          <Input
            className="c-full-width"
            placeholder="Add Referral Code"
            name="referralCode"
            value={ formik.values.referralCode }
            onChange={ (e) => {
              formik.setTouched({ ...formik.touched, referralCode: true });
              formik.handleChange(e);
            } }
          />
        </Box>

        <Button
          className={ st.butt }
          type="submit"
          style="colorfull"
        >Continue</Button>
      </form>

      <Box
        className="c-font-14-20 c-font-color-2"
        component="p"
        mt={ { xs: 2, md: 3 } }
        mb={ { xs: 2, md: 3 } }
      >By creating account i agree with <Link to="/privacy-policy" className={ classnames(st["link-u"], "c-font-color-2") }>Privacy policy</Link></Box>
    </>
  );
};
