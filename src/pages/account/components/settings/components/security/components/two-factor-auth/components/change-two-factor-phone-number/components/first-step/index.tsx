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

import st from "./first-step.module.css";

interface FormFields {
  phone: string;
}

type Props = {
  setIsReqError: React.Dispatch<React.SetStateAction<boolean>>;
  setCurrentStep: React.Dispatch<
    React.SetStateAction<"first" | "second" | "third" | "fourth">
  >;
  setCurrentDate: React.Dispatch<React.SetStateAction<number | null>>;
  setActiveFlow: React.Dispatch<
    React.SetStateAction<"Change number" | "Remove 2fa" | null>
  >;
};

export const TwoFactorFirstStep = ({
  setIsReqError,
  setCurrentStep,
  setCurrentDate,
  setActiveFlow,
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

  const sendCode = async (values: FormFields) => {
    if (values.phone === "") {
      return;
    }

    setIsLoaded(false);

    try {
      await accountService.post2faDisconnect();

      setCurrentStep("second");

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
    onSubmit: sendCode,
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
  }, [isLoaded, formik]);

  const userPhone = useMemo(() => {
    if (accountInfo?.security?.phoneNumber) {
      return accountInfo.security.phoneNumber.slice(-2);
    }

    return "";
  }, [accountInfo]);

  const userCountry = useMemo(() => {
    if (userData?.country) {
      return userData.country.toLowerCase();
    }

    return "";
  }, [userData]);

  return (
    <>
      <Box className="c-font-14-20 c-font-color" component="p" mb={1.2}>
        Send code to your current phone number{" "}
        {userPhone !== "" && `which ends on ${userPhone}`}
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
          onClick={sendCode}
        >
          Send
        </Button>
      </Box>

      <Box className={st.footer}>
        <Button
          className={st.link}
          type="button"
          style="icon"
          onClick={() => setActiveFlow(null)}
        >
          Cancel
        </Button>
      </Box>
    </>
  );
};
