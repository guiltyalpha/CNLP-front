import { useCallback, FocusEvent } from "react";
import { Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { FormikProps, useFormik } from "formik";
import { Trans } from "@lingui/macro";
import { object, ref, string } from "yup";

import { Button, Input } from "@components";

import st from "./email-auth.module.css";

interface FormFields {
  email: string;
  password: string;
  passwordConfirm: string;
  referralCode: string;
}

const PASSWORD_ERROR_MESSAGE =
  "The password must contain: at least 8 characters, at least one number, at least one capital letter";

const formSchema = object({
  email: string()
    .email("Please enter a valid email")
    .required("Email is required"),
  password: string()
    .min(8, PASSWORD_ERROR_MESSAGE)
    .required("Password is required")
    .matches(/(?=.*[A-Z])(?=.*[0-9]).+/, PASSWORD_ERROR_MESSAGE),
  passwordConfirm: string()
    .required("You need to confirm your password")
    .oneOf([ref("password")], "Passwords don't match"),
  referralCode: string(),
});

const initialValues: FormFields = {
  email: "",
  password: "",
  passwordConfirm: "",
  referralCode: "",
};

export const EmailAuth = () => {
  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validationSchema: formSchema,
    initialErrors: initialValues,
    validateOnBlur: true,
    onSubmit: data => console.log(data),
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
        <Trans>Create Account</Trans>
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 3, md: 3 }}
      >
        <Trans>Enter your email and password</Trans>
      </Box>

      <form
        className={st.form}
        autoComplete="off"
        onSubmit={e => {
          e.preventDefault();
          formik.handleSubmit();
        }}
      >
        <Box mb={{ xs: 3, md: 3 }}>
          <Input
            className={classnames("c-full-width", st.input)}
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

        <Box mb={{ xs: 8, md: 8 }} position="relative">
          <Input
            className={classnames("c-full-width", st.input)}
            placeholder="Password"
            name="password"
            type="password"
            value={formik.values.password}
            onBlur={onBlur}
            onChange={formik.handleChange}
            error={getError("password").error}
            errortext={getError("password").errorText}
            classnames={{ error: st.error }}
          />
          {!getError("password").error && (
            <p className={classnames(st.error, st.helper)}>
              {PASSWORD_ERROR_MESSAGE}
            </p>
          )}
        </Box>

        <Box mb={{ xs: 3, md: 3 }}>
          <Input
            className={classnames("c-full-width", st.input)}
            placeholder="Confirm password"
            name="passwordConfirm"
            type="password"
            value={formik.values.passwordConfirm}
            onBlur={onBlur}
            onChange={formik.handleChange}
            error={getError("passwordConfirm").error}
            errortext={getError("passwordConfirm").errorText}
            classnames={{ error: st.error }}
          />
        </Box>

        <Box mb={{ xs: 3, md: 3 }} className={st.decor} />

        <Box mb={{ xs: 3, md: 3 }}>
          <Input
            className={classnames("c-full-width", st.input)}
            placeholder="Add Referral Code"
            name="referralCode"
            value={formik.values.referralCode}
            onBlur={onBlur}
            onChange={formik.handleChange}
            error={getError("referralCode").error}
            errortext={getError("referralCode").errorText}
            classnames={{ error: st.error }}
          />
        </Box>

        <Button className={st.butt} type="submit" style="colorfull">
          <div>
            <Trans>Create</Trans>
          </div>
        </Button>
      </form>

      <Box
        className={classnames("c-font-14-20 c-font-color-2", st.policy)}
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
