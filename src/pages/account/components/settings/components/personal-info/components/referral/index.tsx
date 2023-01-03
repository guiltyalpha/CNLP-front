import { useState } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import * as yup from "yup";

import { Button, Input } from "@components";
import { LoggerService } from "@services";
import { accountService } from "@api";
import { AppContext } from "@context";

import st from "./referral.module.css";

interface FormFields {
  referralCode: string
}

export const Referral = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const setAccountInfo = useContextSelector(AppContext, state => state.setAccountInfo);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const initialValues: FormFields = {
    referralCode: "",
  };

  const validationSchema = yup.object({
    referralCode: yup.string().trim().required("This field is required"),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

  async function sendForm(values: FormFields) {
    if(values.referralCode === "" || !setAccountInfo || !accountInfo) {
      return;
    }

    setIsLoaded(false);

    try {
      await accountService.putInvestor({
        referralCode: values.referralCode
      });

      setAccountInfo({
        ...accountInfo,
        referralCode: values.referralCode,
      });
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
    } finally {
      setIsLoaded(true);
    }
  }

  return (
    <div className={ st.wrapper }>
      <div className={ st.content }>
        <Box
          className="c-font-20-24 c-fw-500 c-font-color"
          component="p"
          mb={ .5 }
        >Referral { accountInfo?.referralCode ? "code:" : "" }</Box>

        { accountInfo?.referralCode ? (
          <p className="c-font-14-20 c-font-color">{ accountInfo?.referralCode }</p>
        ) : (
          <>
            <Box
              className="c-font-14-20 c-font-color"
              component="p"
              mb={ 3 }
            >Add your referral code and increase your income</Box>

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
                  placeholder="Referral code"
                  name="referralCode"
                  value={ formik.values.referralCode }
                  error={ (formik.touched.referralCode && Boolean(formik.errors.referralCode)) }
                  errortext={ formik.errors.referralCode }
                  onChange={ (e) => {
                    formik.setTouched({ ...formik.touched, referralCode: true });
                    formik.handleChange(e);
                  } }
                />
              </Box>

              <Button
                className={ st.butt }
                type="submit"
                style="task"
                size="medium"
                loading={ !isLoaded }
                disabled={ Boolean(formik.errors.referralCode) || formik.values.referralCode === "" || !isLoaded }
              >Add Code</Button>
            </form>
          </>
        ) }
      </div>
    </div>
  );
};
