import { useMemo } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import * as yup from "yup";
import PhoneInput from "react-phone-input-2";

import { Button } from "@components";
import { AppContext, AnalyticsContext } from "@context";

import st from "./first-step.module.css";

interface FormFields {
  phone: string
}

type Props = {
  isFirstStepLoaded: boolean
  setIsFirstStepLoaded: React.Dispatch<React.SetStateAction<boolean>>
  sendForm: (values: FormFields) => Promise<void>
}

export const TwoFactorFirstStep = ({
  isFirstStepLoaded,
  sendForm,
}: Props) => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const userData = useContextSelector(AnalyticsContext, state => state.userData);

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
    onSubmit: sendForm,
  });

  const isDisabled = useMemo(() => {
    if(formik.errors.phone) {
      return true;
    }

    if(formik.values.phone === "") {
      return true;
    }

    if(!isFirstStepLoaded) {
      return true;
    }

    return false;
  }, [formik, isFirstStepLoaded, accountInfo]);

  const userCountry = useMemo(() => {
    if(userData?.country) {
      return userData.country.toLowerCase();
    }

    return "";
  }, [userData]);

  return (
    <div className={ st.form }>
      <Box
        className="c-font-14-20 c-font-color"
        component="p"
        mb={ 2 }
      >Enter your phone number</Box>

      <form
        className={ st.form }
        autoComplete="off"
        onSubmit={ (e) => {
          e.preventDefault();

          if(accountInfo?.username !== formik.values.phone) {
            return;
          }
        } }
      >
        <Box mb={ 3 }>
          <PhoneInput
            containerClass={ st["number-wrapper"] }
            inputClass={ st.input }
            buttonClass={ st["input-button"] }
            country={ userCountry }
            value={ formik.values.phone }
            specialLabel=""
            placeholder="Enter your phone number"
            onChange={ (phone) => {
              formik.setTouched({ ...formik.touched, phone: true });
              formik.handleChange({
                target: {
                  name: "phone",
                  value: phone,
                }
              });
            } }
          />
        </Box>

        <Button
          className={ st.butt }
          type="submit"
          style="task"
          loading={ !isFirstStepLoaded }
          disabled={ isDisabled }
        >Send</Button>
      </form>
    </div>
  );
};
