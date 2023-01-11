import { useState, useMemo } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-input-2";

import { Button, Input } from "@components";
import { LoggerService } from "@services";
import { AppContext } from "@context";
import { accountService } from "@api";

import st from "./security.module.css";

interface FormFields {
  username: string
}

export const Security = () => {
  const navigate = useNavigate();

  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const setAccountInfo = useContextSelector(AppContext, state => state.setAccountInfo);

  const initialValues: FormFields = {
    username: "",
  };

  const validationSchema = yup.object({
    username: yup.string().trim().required("This field is required"),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

  const isDisabled = useMemo(() => {
    if(formik.errors.username) {
      return true;
    }

    if(formik.values.username === "") {
      return true;
    }

    if(formik.values.username !== accountInfo?.username) {
      return true;
    }

    if(!isLoaded) {
      return true;
    }

    return false;
  }, [formik, isLoaded, accountInfo]);

  async function sendForm(values: FormFields) {
    if(values.username === "" || !setAccountInfo) {
      return;
    }

    setIsLoaded(false);

    try {
      await accountService.deleteInvestor();

      setAccountInfo({
        connected: false,
        referralCode: null,
        wallet: null,
        username: "",
        newInvestor: false,
        connectedAccounts: {
          discord: null,
          telegram: null,
          twitter: null,
        }
      });

      navigate("/login");
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
    } finally {
      setIsLoaded(true);
    }
  }

  return (
    <div>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ .5 }
      >Two-Factor Authentication</Box>

      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ 3 }
      >Double up on security by protecting your AlphaAccount with two-factor authentication (2FA)</Box>

      <div className={ st.wrapper }>
        <form
          className={ st.form }
          autoComplete="off"
          onSubmit={ (e) => {
            e.preventDefault();

            if(accountInfo?.username !== formik.values.username) {
              return;
            }
          } }
        >
          <PhoneInput
          />
          {/* <Box mb={ { xs: 2, md: 3 } }>
            <Input
              className="c-full-width"
              placeholder="Username"
              name="username"
              value={ formik.values.username }
              error={ (formik.touched.username && Boolean(formik.errors.username)) }
              errortext={ formik.errors.username }
              onChange={ (e) => {
                formik.setTouched({ ...formik.touched, username: true });
                formik.handleChange(e);
              } }
            />
          </Box> */}

          <Button
            className={ st.butt }
            type="submit"
            style="task"
            loading={ !isLoaded }
            disabled={ isDisabled }
          >Send</Button>
        </form>
      </div>
    </div>
  );
};
