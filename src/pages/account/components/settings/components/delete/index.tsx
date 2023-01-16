import { useState, useMemo } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";

import { Button, Input } from "@components";
import { LoggerService } from "@services";
import { AppContext } from "@context";
import { accountService } from "@api";

import { DeletePopup } from "./components/delete-popup";

import st from "./delete.module.css";

interface FormFields {
  username: string
}

export const Delete = () => {
  const navigate = useNavigate();

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);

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
    <div className={ st.wrapper }>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={ .5 }
      >Delete your account</Box>

      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ 3 }
      >Enter your details to delete your account</Box>

      <form
        className={ st.form }
        autoComplete="off"
        onSubmit={ (e) => {
          e.preventDefault();

          if(accountInfo?.username !== formik.values.username) {
            return;
          }

          setIsPopupOpen(true);
        } }
      >
        <Box mb={ { xs: 2, md: formik.errors.username ? 2 : 3  } }>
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
        </Box>

        <Button
          className={ st.butt }
          type="submit"
          style="colorfull-error"
          loading={ !isLoaded }
          disabled={ isDisabled }
        >Delete</Button>
      </form>

      <DeletePopup
        isPopupOpen={ isPopupOpen }
        setIsPopupOpen={ setIsPopupOpen }
        handleDelete={ () => {
          formik.handleSubmit();
        } }
      />
    </div>
  );
};
