import { useState, useMemo, useEffect } from "react";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";
import * as yup from "yup";
import { Trans } from "@lingui/macro";

import { Button, Input } from "@components";
import { LoggerService } from "@services";
import { accountService } from "@api";
import { AppContext } from "@context";

import st from "./referral.module.css";

interface FormFields {
  referralCode: string;
}

export const Referral = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const isReferralCodeLoading = useContextSelector(
    AppContext,
    state => state.isReferralCodeLoading,
  );
  const localReferralCode = useContextSelector(
    AppContext,
    state => state.localReferralCode,
  );
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );
  const setIsReferralCodeLoading = useContextSelector(
    AppContext,
    state => state.setIsReferralCodeLoading,
  );
  const setLocalReferralCode = useContextSelector(
    AppContext,
    state => state.setLocalReferralCode,
  );
  const setIsReferralPopupResultOpen = useContextSelector(
    AppContext,
    state => state.setIsReferralPopupResultOpen,
  );

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const initialValues: FormFields = {
    referralCode: "",
  };

  const validationSchema = yup.object({
    referralCode: yup.string().trim().required("This field is required"),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

  async function sendForm(values: FormFields) {
    if (
      values.referralCode === "" ||
      !setAccountInfo ||
      !accountInfo ||
      !setIsReferralPopupResultOpen ||
      !setLocalReferralCode
    ) {
      return;
    }

    setIsLoaded(false);

    try {
      await accountService.postAddReferral({
        code: values.referralCode,
      });

      setIsReferralPopupResultOpen({
        open: true,
        type: "success",
      });
    } catch (error: any) {
      const { response } = error;

      if (
        (response.status === 400 && response.data.errorCode === 1010) ||
        response.data.errorCode === 1011
      ) {
        setIsReferralPopupResultOpen({
          open: true,
          type: "error",
        });

        return;
      }

      LoggerService.error("Error during update user info", error);
    } finally {
      setIsLoaded(true);
      setLocalReferralCode(null);
    }
  }

  const addReferralCode = async () => {
    if (
      !localReferralCode ||
      !setIsReferralCodeLoading ||
      !setIsReferralPopupResultOpen ||
      !setLocalReferralCode
    ) {
      return;
    }

    try {
      await accountService.postAddReferral({
        code: localReferralCode,
      });

      setIsReferralPopupResultOpen({
        open: true,
        type: "success",
      });
    } catch (error: any) {
      const { response } = error;

      if (response.status === 400 && response.data.errorCode === 1010) {
        formik.setErrors({ referralCode: error.message });

        return;
      }

      if (response.status === 400 && response.data.errorCode === 1011) {
        formik.setErrors({ referralCode: error.message });

        return;
      }

      if (response.status === 400 && response.data.errorCode === 1012) {
        formik.setErrors({ referralCode: error.message });

        return;
      }

      if (response.status === 400 && response.data.errorCode === 1015) {
        formik.setErrors({ referralCode: error.message });

        return;
      }

      LoggerService.error("Error during adding referral code", error);
    } finally {
      setIsReferralCodeLoading(false);
      setLocalReferralCode(null);
    }
  };

  const isDisabled = useMemo(() => {
    if (isReferralCodeLoading) {
      return true;
    }

    if (!isLoaded) {
      return true;
    }

    if (formik.errors.referralCode) {
      return true;
    }

    if (formik.values.referralCode === "") {
      return true;
    }

    return false;
  }, [isLoaded, isReferralCodeLoading, formik]);

  useEffect(() => {
    if (localReferralCode) {
      addReferralCode();
    }
  }, [localReferralCode]);

  return (
    <div className={st.wrapper}>
      <div className={st.content}>
        <Box
          className="c-font-20-24 c-fw-500 c-font-color"
          component="p"
          mb={0.5}
        >
          <Trans>Referral</Trans>
        </Box>

        <Box className="c-font-14-20 c-font-color" component="p" mb={3}>
          <Trans>Add your referral code and increase your income</Trans>
        </Box>

        <form
          className={st.form}
          autoComplete="off"
          onSubmit={e => {
            e.preventDefault();
            formik.handleSubmit();
          }}
        >
          <Box mb={{ xs: 2, md: 3 }}>
            <Input
              className="c-full-width"
              placeholder="Referral code"
              name="referralCode"
              value={formik.values.referralCode}
              error={
                formik.touched.referralCode &&
                Boolean(formik.errors.referralCode)
              }
              errortext={formik.errors.referralCode}
              onChange={e => {
                formik.setTouched({ ...formik.touched, referralCode: true });
                formik.handleChange(e);
              }}
            />
          </Box>

          <Button
            className={st.butt}
            type="submit"
            style="task"
            size="medium"
            loading={!isLoaded || isReferralCodeLoading}
            disabled={isDisabled}
          >
            <Trans>Add Code</Trans>
          </Button>
        </form>
      </div>
    </div>
  );
};
