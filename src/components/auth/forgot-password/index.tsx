import { FocusEvent, useCallback } from "react";
import { Button, Input } from "@components";
import { Trans } from "@lingui/macro";
import { Box } from "@mui/material";
import classNames from "classnames";

import st from "./forgot-password.module.css";
import { object, string } from "yup";
import { FormikProps, useFormik } from "formik";

interface FormFields {
  email: string;
}

const loginSchema = object({
  email: string()
    .email("Please enter a valid email")
    .required("Email is required"),
});

const initialValues: FormFields = {
  email: "",
};

interface Props {
  handleBack: () => void;
  handleNextStep: () => void;
}

export const ForgotPassword = ({ handleBack, handleNextStep }: Props) => {
  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validationSchema: loginSchema,
    initialErrors: initialValues,
    validateOnBlur: true,
    onSubmit: data => {
      console.log(data);
      handleNextStep();
    },
  });

  const onBlur = (e: FocusEvent<HTMLInputElement>) => {
    formik.setTouched({ ...formik.touched, [e.target.name]: true });
  };

  const getError = useCallback(
    (name: keyof typeof formik.errors) => ({
      error: Boolean(formik.touched[name] && formik.errors[name]),
      errorText: formik.touched[name] ? formik.errors[name] : "",
    }),
    [formik.errors, formik.touched],
  );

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
        <Trans>Enter email provided during registration</Trans>
      </Box>

      <Box className={st.buttons} mb={{ xs: 3, md: 3 }}>
        <form
          className="c-full-width"
          autoComplete="off"
          onSubmit={e => {
            e.preventDefault();
            formik.handleSubmit();
          }}
        >
          <Box mb={{ xs: 3, md: 3 }}>
            <Input
              className={classNames("c-full-width", st.input)}
              placeholder="Email"
              name="email"
              value={formik.values.email}
              onBlur={onBlur}
              onChange={formik.handleChange}
              error={getError("email").error}
              errortext={getError("email").errorText}
              classnames={{ error: st.error }}
            />
          </Box>

          <Button className="c-full-width" type="submit" style="colorfull">
            <div>
              <Trans>Send</Trans>
            </div>
          </Button>
        </form>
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
