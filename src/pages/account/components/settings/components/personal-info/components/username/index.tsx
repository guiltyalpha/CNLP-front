import { useState, useMemo } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import * as yup from "yup";
import { t, Trans } from "@lingui/macro";

import { Button, Input } from "@components";
import { LoggerService } from "@services";
import { accountService } from "@api";
import { AppContext } from "@context";

import st from "./username.module.css";

interface FormFields {
  username: string;
}

export const Username = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const initialValues: FormFields = {
    username: accountInfo?.username || "",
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

  const handleError = (error: any) => {
    const { response } = error;

    if (response.status === 400 && response.data.errorCode === 1000) {
      formik.setErrors({
        username: "This username is already taken. Please try another!",
      });

      return;
    }

    LoggerService.error("Error during update user info", error);
  };

  const isDisabled = useMemo(() => {
    if (formik.errors.username) {
      return true;
    }

    if (formik.values.username === "") {
      return true;
    }

    if (formik.values.username === accountInfo?.username) {
      return true;
    }

    if (!isLoaded) {
      return true;
    }

    return false;
  }, [formik, isLoaded, accountInfo]);

  async function sendForm(values: FormFields) {
    if (values.username === "" || !setAccountInfo || !accountInfo) {
      return;
    }

    setIsLoaded(false);

    try {
      await accountService.putInvestor({
        username: values.username,
      });

      setAccountInfo({
        ...accountInfo,
        username: values.username,
      });
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoaded(true);
    }
  }

  return (
    <div className={st.wrapper}>
      <div className={st.content}>
        <Box
          className="c-font-20-24 c-fw-500 c-font-color"
          component="p"
          mb={3}
        >
          <Trans>Username</Trans>
        </Box>

        <form
          className={st.form}
          autoComplete="off"
          onSubmit={e => {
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
            style="task"
            size="medium"
            loading={!isLoaded}
            disabled={isDisabled}
          >
            <Trans>Save</Trans>
          </Button>
        </form>
      </div>
    </div>
  );
};
