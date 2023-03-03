import { useState, useMemo } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import * as yup from "yup";
import { t, Trans } from "@lingui/macro";

import { Button, Input } from "@components";
import { AppContext } from "@context";

import st from "./init-step.module.css";

interface FormFields {
  username: string;
}

type Props = {
  isLoaded: boolean;
  setCurrentStep: React.Dispatch<
    React.SetStateAction<"init" | "code" | "confirm">
  >;
  setIsPopupOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

export const InitStep = ({
  isLoaded,
  setCurrentStep,
  setIsPopupOpen,
}: Props) => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const handleSubmit = (values: FormFields) => {
    if (accountInfo?.username !== values.username) {
      return;
    }

    if (accountInfo.security?.twoFactorAuth) {
      setCurrentStep("code");

      return;
    }

    setIsPopupOpen(true);
  };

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
    onSubmit: handleSubmit,
  });

  const isDisabled = useMemo(() => {
    if (formik.errors.username) {
      return true;
    }

    if (formik.values.username === "") {
      return true;
    }

    if (formik.values.username !== accountInfo?.username) {
      return true;
    }

    if (!isLoaded) {
      return true;
    }

    return false;
  }, [formik, isLoaded, accountInfo]);

  return (
    <>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={0.5}
      >
        <Trans>Delete your account</Trans>
      </Box>

      <Box className="c-font-14-20 c-font-color" component="p" mb={3}>
        <Trans>Enter your details to delete your account</Trans>
      </Box>

      <form
        className={st.form}
        autoComplete="off"
        onSubmit={(e: any) => {
          e.preventDefault();
          formik.handleSubmit();
        }}
      >
        <Box mb={{ xs: 2, md: formik.errors.username ? 2 : 3 }}>
          <Input
            className="c-full-width"
            placeholder={t({ id: "Username", message: "Username" })}
            name="username"
            value={formik.values.username}
            error={formik.touched.username && Boolean(formik.errors.username)}
            errortext={formik.errors.username}
            onChange={e => {
              formik.setTouched({ ...formik.touched, username: true });
              formik.handleChange(e);
            }}
          />
        </Box>

        <Button
          className={st.butt}
          type="submit"
          style="colorfull-error"
          loading={!isLoaded}
          disabled={isDisabled}
        >
          <Trans>Delete</Trans>
        </Button>
      </form>
    </>
  );
};
