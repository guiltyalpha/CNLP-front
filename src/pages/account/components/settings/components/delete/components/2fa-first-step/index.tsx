import { useMemo, useState } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import PhoneInput from "react-phone-input-2";
import { Box } from "@mui/material";
import { DateTime } from "luxon";
import * as yup from "yup";

import { Button } from "@components";
import { accountService } from "@api";
import { LoggerService } from "@services";
import { AppContext, AnalyticsContext } from "@context";

import st from "./2fa-first-step.module.css";

interface FormFields {
  phone: string;
}

type Props = {
  setIsReqError: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentStep: React.Dispatch<
    React.SetStateAction<"init" | "code" | "confirm">
  >;
  setCurrentDate: React.Dispatch<React.SetStateAction<number | null>>;
};

export const TwoFactorFirstStep = ({
  setIsReqError,
  setCurrentStep,
  setCurrentDate,
}: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const userData = useContextSelector(
    AnalyticsContext,
    state => state.userData,
  );

  const sendPhone = async (values: FormFields) => {
    if (values.phone === "") {
      return;
    }

    setIsLoaded(false);

    try {
      await accountService.post2faEntryCode();
      // await accountService.post2faEntryCode(
      //   phoneNumber: `+${ values.phone }`,
      // });

      setCurrentStep("confirm");

      const time = DateTime.now().plus({ minutes: 2 }).toUnixInteger();
      setCurrentDate(time);
    } catch (error: any) {
      handleError(error);
    } finally {
      setIsLoaded(true);
    }
  };

  const handleError = (error: any) => {
    const { response } = error;

    if (response.status === 429) {
      setIsReqError(true);

      return;
    }

    LoggerService.error("Error during adding phone for 2fa", error);
  };

  const initialValues: FormFields = {
    phone: "",
  };

  const validationSchema = yup.object({
    phone: yup.string().trim().required("This field is required"),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendPhone,
  });

  const isDisabled = useMemo(() => {
    if (formik.errors.phone) {
      return true;
    }

    if (formik.values.phone === "") {
      return true;
    }

    if (!isLoaded) {
      return true;
    }

    return false;
  }, [formik, isLoaded]);

  const userCountry = useMemo(() => {
    if (userData?.country) {
      return userData.country.toLowerCase();
    }

    return "";
  }, [userData]);

  return (
    <>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={0.5}
      >
        Delete your account
      </Box>

      <Box className="c-font-14-20 c-font-color" component="p" mb={3}>
        Enter your details to delete your account
      </Box>

      <Box className="c-font-14-20 c-font-color" component="p" mb={1.2}>
        Pass Two-Factor Authentication to delete your account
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
        <Box mb={3}>
          <PhoneInput
            containerClass={st["number-wrapper"]}
            inputClass={st.input}
            buttonClass={st["input-button"]}
            country={userCountry}
            value={formik.values.phone}
            specialLabel=""
            placeholder="Enter your phone number"
            onChange={phone => {
              formik.setTouched({ ...formik.touched, phone: true });
              formik.handleChange({
                target: {
                  name: "phone",
                  value: phone,
                },
              });
            }}
          />
        </Box>

        <Button
          className={st.button}
          type="submit"
          style="task"
          loading={!isLoaded}
          disabled={isDisabled}
        >
          Send
        </Button>
      </Box>

      <div className={st.footer}>
        <Button
          className={st.link}
          type="button"
          style="icon"
          loading={!isLoaded}
          disabled={!isLoaded}
          onClick={() => setCurrentStep("init")}
        >
          Cancel
        </Button>
      </div>
    </>
  );
};
