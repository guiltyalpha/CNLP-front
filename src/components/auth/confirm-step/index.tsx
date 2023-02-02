import { useMemo, useState } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import * as yup from "yup";
import { DateTime } from "luxon";
import Countdown from "react-countdown";
import { HelperService, LoggerService } from "@services";
import { Trans } from "@lingui/macro";

import { Button, Input } from "@components";
import { AppContext } from "@context";
import { accountService, authService } from "@api";

import st from "./confirm-step.module.css";

interface FormFields {
  code: string;
}

type Props = {
  currentDate: number | null;
  userPhoneNumber: number | null;
  twoFaToken: string | null;
  setIsReqError: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentStep: React.Dispatch<
    React.SetStateAction<
      "login" | "sign-up" | "referral-code" | "code" | "confirm"
    >
  >;
  setCurrentDate: React.Dispatch<React.SetStateAction<number | null>>;
};

export const AuthConfirmStep = ({
  currentDate,
  userPhoneNumber,
  twoFaToken,
  setIsReqError,
  setCurrentStep,
  setCurrentDate,
}: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isResendDisabled, setIsResendDisabled] = useState<boolean>(true);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );

  const sendCode = async (values: FormFields) => {
    if (values.code === "" || !twoFaToken || !setAccountInfo || !accountInfo) {
      return;
    }

    setIsLoaded(false);

    try {
      const { data } = await authService.post2faEntryConfirm({
        code: values.code,
        twoFactorAuthToken: twoFaToken,
      });

      HelperService.setupAuthData(data);

      const { data: userInfo } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...userInfo,
      });
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoaded(true);
    }
  };

  const reSendCode = async () => {
    if (!twoFaToken) {
      return;
    }

    setIsLoaded(false);

    try {
      await authService.post2faEntryRetry({
        twoFactorAuthToken: twoFaToken,
      });

      const time = DateTime.now().plus({ minutes: 2 }).toUnixInteger();
      setCurrentDate(time);
      setIsResendDisabled(true);
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoaded(true);
    }
  };

  const handleError = (error: any) => {
    const { response } = error;

    if (
      response.status === 429 ||
      (response.status === 400 && response.data.errorCode === 1003)
    ) {
      setIsReqError(true);

      return;
    }

    if (response.status === 400 && response.data.errorCode === 1001) {
      formik.setErrors({ code: "Wrong code" });

      return;
    }

    LoggerService.error("Error during login entry code", error);
  };

  const initialValues: FormFields = {
    code: "",
  };

  const validationSchema = yup.object({
    code: yup
      .string()
      .trim()
      .min(6, "Min length 6")
      .required("This field is required"),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendCode,
  });

  const endTime = useMemo(() => {
    if (currentDate) {
      return `${DateTime.fromSeconds(currentDate)}`;
    }

    return null;
  }, [currentDate]);

  const isDisabled = useMemo(() => {
    if (formik.errors.code) {
      return true;
    }

    if (formik.values.code === "") {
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
        className="c-font-24-26 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={{ xs: 1 }}
      >
        <Trans>Two-Factor Authentication</Trans>
      </Box>

      <Box className="c-font-20-24 c-fw-500 c-font-color" component="p">
        <Trans>
          SMS with the code will be sent to a phone number ending with
        </Trans>{" "}
        {userPhoneNumber && <span>{userPhoneNumber}</span>}
      </Box>

      <Box className={st["pre-head"]} mb={3}>
        <Box component="p" className="c-font-20-24 c-font-color" mr={1}>
          <Trans>The code is active during</Trans>

          {endTime && (
            <Box component="span" ml={1}>
              <Countdown
                date={endTime}
                renderer={({ formatted }: any) => {
                  return (
                    <span>
                      {formatted.minutes}m : {formatted.seconds}s
                    </span>
                  );
                }}
                zeroPadTime={2}
                zeroPadDays={2}
                onComplete={() => {
                  setIsResendDisabled(false);
                }}
              />
            </Box>
          )}
        </Box>
      </Box>

      <Box
        className={st.form}
        component="form"
        mb={2}
        autoComplete="off"
        onSubmit={(e: any) => {
          e.preventDefault();
          formik.handleSubmit();
        }}
      >
        <Box mb={{ xs: 2, md: formik.errors.code ? 2 : 3 }}>
          <Input
            className="c-full-width"
            placeholder="Authentication code"
            name="code"
            type="text"
            value={formik.values.code}
            error={formik.touched.code && Boolean(formik.errors.code)}
            errortext={formik.errors.code}
            onChange={e => {
              const { value } = e.target;
              const regex =
                /^(0*[0-9][0-9]*(\.[0-9]*)?|0*\.[0-9]*[1-9][0-9]*)$/;

              if (!value || regex.test(value.toString())) {
                formik.setTouched({ ...formik.touched, code: true });
                formik.handleChange(e);
              }
            }}
          />
        </Box>

        <Box>
          <Button
            className={st.button}
            type="submit"
            style="colorfull"
            loading={!isLoaded}
            disabled={isDisabled}
          >
            <Trans>Confirm</Trans>
          </Button>
        </Box>
      </Box>

      <div className={st.footer}>
        <Button
          className={st.link}
          type="button"
          style="icon"
          loading={!isLoaded}
          disabled={isResendDisabled || !isLoaded}
          onClick={() => {
            setCurrentDate(null);
            reSendCode();
          }}
        >
          <Trans>Resend SMS code</Trans>
        </Button>

        <Button
          className={st.link}
          type="button"
          style="icon"
          loading={!isLoaded}
          disabled={!isLoaded}
          onClick={() => setCurrentStep("code")}
        >
          <Trans>Back</Trans>
        </Button>
      </div>
    </>
  );
};
