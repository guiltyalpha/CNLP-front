import { useContextSelector } from "use-context-selector";
import { Link } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Trans } from "@lingui/macro";
import { object, string } from "yup";
import { FormikProps, useFormik } from "formik";
import { FocusEvent, useCallback } from "react";

import { AppContext } from "@context";
import {
  DiscordLogin,
  TwitterLogin,
  GoogleLogin,
  Button,
  Input,
} from "@components";
import { TSocialAuthType, TSocialDataType } from "@models";

import st from "./init-step.module.css";

type Props = {
  handleAuth: (data: TSocialDataType, type: TSocialAuthType) => Promise<void>;
  handleForgotPass: () => void;
};

interface FormFields {
  email: string;
  password: string;
}

const PASSWORD_ERROR_MESSAGE = "Incorrect password";

const loginSchema = object({
  email: string()
    .email("Please enter a valid email")
    .required("Email is required"),
  password: string()
    .min(8, PASSWORD_ERROR_MESSAGE)
    .required("Password is required")
    .matches(/(?=.*[A-Z])(?=.*[0-9]).+/, PASSWORD_ERROR_MESSAGE),
});

const initialValues: FormFields = {
  email: "",
  password: "",
};

export const InitStep = ({ handleAuth, handleForgotPass }: Props) => {
  const setIsSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.setIsSocialAuthLoaded,
  );
  const isSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.isSocialAuthLoaded,
  );

  const clickInitFn = () => {
    if (setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(false);
    }
  };

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validationSchema: loginSchema,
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
        <Trans>Welcome</Trans>
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 3 }}
      >
        <Trans>Login wth your email</Trans>
      </Box>

      <Box className={st.buttons} mb={{ xs: 2, md: 3 }}>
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

          <Box mb={{ xs: 3, md: 3 }} position="relative">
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
          </Box>

          <Button
            className="c-full-width"
            type="submit"
            style="colorfull"
            loading={!isSocialAuthLoaded}
          >
            <div>
              <Trans>Login</Trans>
            </div>
          </Button>
        </form>

        <Box
          m="0 auto"
          sx={{ cursor: "pointer" }}
          className={st.passReset}
          onClick={handleForgotPass}
          component="p"
        >
          Forgot password?
        </Box>

        <TwitterLogin
          className={classnames(st.button, st["button-twitter"])}
          text="Twitter"
          handleData={(data: TSocialDataType) => {
            handleAuth(data, "twitter");
          }}
          isSocialLoaded={isSocialAuthLoaded}
          iconSize="24"
          clickInitFn={clickInitFn}
        />

        <DiscordLogin
          className={classnames(st.button, st["button-discord"])}
          text="Discord"
          handleData={(data: TSocialDataType) => {
            handleAuth(data, "discord");
          }}
          isSocialLoaded={isSocialAuthLoaded}
          iconSize="24"
          clickInitFn={clickInitFn}
        />

        <GoogleLogin
          className={classnames(st.button, st["button-google"])}
          text="Google"
          handleData={(data: TSocialDataType) => {
            handleAuth(data, "google");
          }}
          isSocialLoaded={isSocialAuthLoaded}
          iconSize="24"
          clickInitFn={clickInitFn}
        />
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>No account?</Trans>{" "}
        <Link to="/sign-up" className={classnames(st.link, "c-font-color-3")}>
          <Trans>Create one!</Trans>
        </Link>
      </Box>
    </>
  );
};
