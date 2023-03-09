import { useState, useRef, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import ReCAPTCHA from "react-google-recaptcha";
import { FormikProps, useFormik } from "formik";
import { t, Trans } from "@lingui/macro";
import classnames from "classnames";
import * as yup from "yup";

import { AnalyticsContext, AppContext } from "@context";
import { Icon, Input } from "@components";
import { amplitude } from "@analytics";
import { pageName } from "@services";
import { ApiService } from "@api";

import st from "./subscription.module.css";

interface FormFields {
  email: string;
}

export const Subscription = () => {
  const [isLoaded, setIsLoaded] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const userData = useContextSelector(
    AnalyticsContext,
    state => state.userData,
  );
  const sendAnalyticsData = useContextSelector(
    AnalyticsContext,
    state => state.sendAnalyticsData,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const recaptchaRef = useRef<ReCAPTCHA>();

  const submit = async () => {
    try {
      setIsLoaded(false);
      const token = await (recaptchaRef as any).current.executeAsync();
      (recaptchaRef as any).current.reset();

      if (process.env.REACT_APP_API_HOST) {
        const api = new ApiService(process.env.REACT_APP_API_HOST);

        await api.post("/email", {
          email: formik.values.email,
          reCaptchaToken: token,
        });

        if (sendAnalyticsData && userData) {
          const prevLocationValue = prevLocation ? prevLocation.current : null;

          amplitude.captureEvent({
            eventType: "Email Subscription",
            eventOptions: {
              previous_page: prevLocation?.current || "unknown",
              current_page: location.pathname,
              is_wallet_connected: Boolean(isWalletConnected),
              is_logined: Boolean(accountInfo?.connected),
              campaign_source: sourceInfo?.campaign_source || "unknown",
              campaign_name: sourceInfo?.campaign_name || "unknown",
              campaign_creative: sourceInfo?.campaign_creative || "unknown",
              user_creation_time:
                accountInfo?.investorCreatingTime || "unknown",
              active_quests: accountInfo?.activeQuests || 0,
            },
            userId: accountInfo?.analytics_id,
          });

          sendAnalyticsData({
            ...userData,
            type: "Email Subscription",
            currentPageName: pageName(location.pathname),
            email: formik.values.email,
            previousPage: pageName(prevLocationValue),
          });
        }

        setIsSuccess(true);
      }
    } catch (error) {
      setIsError(true);
    } finally {
      setIsLoaded(true);
    }
  };

  const initialValues: FormFields = {
    email: "",
  };

  const validationSchema = yup.object({
    email: yup
      .string()
      .trim()
      .required("This field is required")
      .matches(
        // eslint-disable-next-line no-useless-escape
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        t({
          id: "The email you've entered is invalid",
          message: "The email you've entered is invalid",
        }),
      ),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: submit,
  });

  const isDisabled = useMemo(() => {
    if (!formik.isValid) {
      return true;
    }

    if (formik.values.email === "") {
      return true;
    }

    if (!isLoaded) {
      return true;
    }

    return false;
  }, [formik, isLoaded]);

  const handleClick = () => {
    if (isSuccess) {
      formik.resetForm();
      setIsSuccess(false);

      return;
    }

    submit();
  };

  return (
    <div className={st.wrapper}>
      <form
        autoComplete="off"
        onSubmit={(e: any) => {
          e.preventDefault();
          formik.handleSubmit();
        }}
      >
        <div className={st["input-wrapper"]}>
          {process.env.REACT_APP_RECAPTCHA_INVISIBLE_PUBLIC && (
            <ReCAPTCHA
              // @ts-ignore
              ref={recaptchaRef}
              size="invisible"
              sitekey={process.env.REACT_APP_RECAPTCHA_INVISIBLE_PUBLIC}
            />
          )}

          <Input
            className={classnames(st.input, "c-full-width")}
            placeholder={t({ id: "Email address", message: "Email address" })}
            name="email"
            styles="secondary"
            value={formik.values.email}
            error={formik.touched.email && Boolean(formik.errors.email)}
            errortext={formik.errors.email}
            onChange={e => {
              setIsSuccess(false);
              setIsError(false);
              formik.setTouched({ ...formik.touched, email: true });
              formik.handleChange(e);
            }}
            onKeyPress={e => {
              if (e.key === "Enter" && !isDisabled) {
                submit();
              }
            }}
          />

          <button
            className={classnames(
              { [st.loading]: !isLoaded, [st.success]: isSuccess },
              "c-button-icon",
            )}
            type="submit"
            onClick={handleClick}
            disabled={isDisabled}
          >
            {isLoaded && !isSuccess && (
              <Icon name="link-arrow-left" size="20" />
            )}

            {isLoaded && isSuccess && <Icon name="check-mark" size="20" />}

            {!isLoaded && (
              <Icon
                className={classnames("rotating")}
                name="loading"
                size="20"
              />
            )}
          </button>
        </div>
      </form>

      {isError && (
        <p className={classnames(st.message, "c-text-error c-font-14-20")}>
          <Trans>The email address you&#39;ve entered is invalid.</Trans>
        </p>
      )}
    </div>
  );
};
