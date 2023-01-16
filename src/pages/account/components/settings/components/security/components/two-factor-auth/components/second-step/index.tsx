import { useMemo } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import * as yup from "yup";
import { DateTime } from "luxon";
import classnames from "classnames";
import Countdown from "react-countdown";

import { Button, Input } from "@components";
import { AppContext } from "@context";

import st from "./second-step.module.css";

interface FormFields {
  code: string
}

type Props = {
  isSecondStepLoaded: boolean
  setCurrentStep: React.Dispatch<React.SetStateAction<"first" | "second">>
  sendForm: (values: FormFields) => Promise<void>
}

export const TwoFactorSecondStep = ({
  isSecondStepLoaded,
  setCurrentStep,
  sendForm,
}: Props) => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);

  const initialValues: FormFields = {
    code: "",
  };

  const validationSchema = yup.object({
    code: yup.string().trim().required("This field is required"),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

  const endTime = useMemo(() => {
    const time = DateTime.now().plus({ minutes: 2 }).toUnixInteger();
    const date = `${ DateTime.fromSeconds(time) }`;

    return date;
  }, []);

  const isDisabled = useMemo(() => {
    if(formik.errors.code) {
      return true;
    }

    if(formik.values.code === "") {
      return true;
    }

    if(!isSecondStepLoaded) {
      return true;
    }

    return false;
  }, [formik, isSecondStepLoaded, accountInfo]);

  return (
    <div className={ st.form }>
      <Box
        className="c-font-14-20 c-font-color"
        component="p"
      >Enter the code you received via SMS</Box>

      <Box
        className={ st["pre-head"] }
        mb={ 2 }
      >
        <Box
          component="p"
          className="c-font-14-15 c-font-color"
          mr={ 1 }
        >The code is active during</Box>

        <p className="c-font-14-20 c-fw-500 c-font-color">
          <Countdown
            date={ endTime }
            renderer={ ({ formatted }: any) => {
              return <span>{ formatted.minutes }m : { formatted.seconds }s</span>;
            } }
            zeroPadTime={ 2 }
            zeroPadDays={ 2 }
            onComplete={ () => {
              console.log("lol");
            } }
          />
        </p>
      </Box>

      <form
        className={ st.form }
        autoComplete="off"
        onSubmit={ (e) => {
          e.preventDefault();

          if(accountInfo?.username !== formik.values.code) {
            return;
          }
        } }
      >
        <Box mb={ { xs: 2, md: formik.errors.code ? 2 : 3 } }>
          <Input
            className="c-full-width"
            placeholder="Enter code"
            name="code"
            type="text"
            value={ formik.values.code }
            error={ (formik.touched.code && Boolean(formik.errors.code)) }
            errortext={ formik.errors.code }
            onChange={ (e) => {
              e.preventDefault();

              const { value } = e.target;
              const regex = /^(0*[0-9][0-9]*(\.[0-9]*)?|0*\.[0-9]*[1-9][0-9]*)$/;

              if (!value || regex.test(value.toString())) {
                formik.setTouched({ ...formik.touched, code: true });
                formik.handleChange(e);
              }
            } }
          />
        </Box>

        <Box mb={ 2 }>
          <Button
            className={ st.butt }
            type="submit"
            style="task"
            loading={ !isSecondStepLoaded }
            disabled={ isDisabled }
          >Confirm</Button>
        </Box>

        <Box mb={ 1 }>
          <Button
            className={ classnames(st.butt, st.link) }
            type="submit"
            style="link"
            loading={ !isSecondStepLoaded }
            disabled={ true }
          >Resend SMS code</Button>
        </Box>

        <Button
          className={ classnames(st.butt, st.link) }
          type="submit"
          style="link"
          loading={ !isSecondStepLoaded }
          disabled={ false }
          onClick={ () => setCurrentStep("first") }
        >Cancel</Button>
      </form>
    </div>
  );
};
