import { useEffect, useState, useRef, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import { FormikProps, useFormik } from "formik";
import ReCAPTCHA from "react-google-recaptcha";
import { Box, Grid } from "@mui/material";
import classnames from "classnames";
import { useAccount } from "wagmi";
import * as yup from "yup";
import { Helmet } from "react-helmet";
import { t, Trans } from "@lingui/macro";

import { LoggerService } from "@services";
import { Button, Loader, Input, InfoCard } from "@components";
import { ITaskData, IWhitelistData } from "@models";
import { AppContext } from "@context";
import { whitelistingService } from "@api";

import { Task } from "./components/social-task";

import st from "./whitelisting.module.css";

interface FormFields {
  fullName: string;
  email: string;
  wallet: string | null | undefined;
  twitter: string;
  telegram: string;
}

const Whitelisting = () => {
  const navigate = useNavigate();
  const componentMounted = useRef(true);
  const recaptchaRef = useRef<ReCAPTCHA>();
  const { projectLinkTitle } = useParams();

  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );

  const { address } = useAccount();

  const [whitelistData, setWhitelistData] = useState<IWhitelistData>();
  const [socialTasks, setSocialTasks] = useState<ITaskData[]>([]);
  const [completedIds, setCompletedIds] = useState<number[]>([]);

  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  const fetchData = async () => {
    if (!projectLinkTitle) {
      return;
    }

    try {
      const { data } = await whitelistingService.getWhitelistingStepsData(
        projectLinkTitle,
      );

      const list = whitelistingService.whitelistingRestoreCompletedTask(
        // @ts-ignore
        [...data.socialTasks],
        projectLinkTitle,
      );

      const completedIds =
        whitelistingService.whitelistingRememberCompletedTask(
          [...list],
          projectLinkTitle,
        );

      if (componentMounted.current) {
        setSocialTasks(list);
        setCompletedIds(completedIds);

        delete data.socialTasks;
        setWhitelistData(data);
      }
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
      navigate("/404");
    }
  };

  const updateSocialTasks = (id: number) => {
    const updatedList = whitelistingService.whitelistingUpdateSocialTasks(id, [
      ...socialTasks,
    ]);

    setSocialTasks(updatedList);

    return updatedList;
  };

  const onTaskCompleted = (id: number) => {
    if (!projectLinkTitle) {
      return;
    }

    const list = updateSocialTasks(id);

    const completedIds = whitelistingService.whitelistingRememberCompletedTask(
      [...list],
      projectLinkTitle,
    );

    setCompletedIds(completedIds);
  };

  const tasksDone = useMemo(() => {
    return socialTasks.length === completedIds.length;
  }, [socialTasks, completedIds]);

  const initialValues: FormFields = {
    fullName: "",
    email: "",
    wallet: address,
    twitter: "",
    telegram: "",
  };

  const validationSchema = yup.object({
    fullName: yup.string().trim().required("This field is required"),
    email: yup
      .string()
      .required("Required")
      .matches(
        // eslint-disable-next-line no-useless-escape
        /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
        "The email address you've entered is invalid",
      ),
    twitter: yup
      .string()
      .required("This field is required")
      .matches(
        /^@\S{1,255}$/,
        "The twitter username you've entered is invalid",
      ),
    telegram: yup
      .string()
      .required("This field is required")
      .matches(
        /^@\S{1,255}$/,
        "The telegram username you've entered is invalid",
      ),
    wallet: yup
      .string()
      .required("This field is required")
      .matches(
        /0x[a-fA-F0-9]{40}/g,
        "The wallet account you've entered is invalid",
      ),
  });

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    validationSchema: validationSchema,
    onSubmit: sendForm,
  });

  async function sendForm(values: FormFields) {
    if (!whitelistData?.projectId) {
      return;
    }

    if (componentMounted.current) {
      setSubmitting(true);
    }

    try {
      const data = { ...values, projectId: whitelistData?.projectId };
      if (!data.wallet) {
        return;
      }

      const reCaptchaToken = await (recaptchaRef as any).current.executeAsync();

      (recaptchaRef as any).current.reset();

      const { data: isWalletWhitelistedData } =
        await whitelistingService.postWhitelistingCheckCandidate(
          whitelistData.projectId,
          data.wallet,
        );

      if (isWalletWhitelistedData.isWalletWhitelisted) {
        formik.setFieldError(
          "wallet",
          "This wallet already applied to Project. You can only apply once",
        );

        if (componentMounted.current) {
          setSubmitting(false);
        }

        return;
      }

      const { data: isWhitelistCandidate } =
        // @ts-ignore
        await whitelistingService.postWhitelistingSaveCandidate({
          ...data,
          reCaptchaToken,
        });

      if (!isWhitelistCandidate.success) {
        return;
      }

      if (isWhitelistCandidate.success && componentMounted.current) {
        setSubmitted(true);
        setSubmitting(false);
      }
    } catch (err: any) {
      LoggerService.error("Data fetching error", err);
      if (componentMounted.current) {
        setSubmitting(false);
      }
    }
  }

  const goToDashboard = () => {
    navigate("/dashboard");
  };

  useEffect(() => {
    if (address) {
      formik.setFieldValue("wallet", address);

      return;
    }

    formik.setFieldValue("wallet", "");
  }, [address]);

  useEffect(() => {
    fetchData();

    return () => {
      componentMounted.current = false;

      if (prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Whitelist</title>
      </Helmet>

      {!whitelistData && <Loader />}

      {submitted && (
        <InfoCard
          icon="check-mark"
          title="Application submitted!"
          subTitle="You can track the status of your application"
          subTitle2="on Dashboard and on our social media."
          actionName="Go to Dashboard"
          onClick={goToDashboard}
        />
      )}

      {whitelistData && !submitted && (
        <Box
          className={classnames(st.wrap, "c-wrap")}
          component="section"
          mt={5}
          mb={5}
        >
          <Box
            component="h1"
            className="c-font-32-38 c-sm-font-48-56 c-font-color"
          >
            {whitelistData.projectName} <Trans>whitelist</Trans>
          </Box>

          <Box
            className="c-font-16-22 c-sm-font-20-28 c-font-color"
            component="p"
            mt={{ xs: 1, sm: 1.25 }}
          >
            {whitelistData.projectInfo}
          </Box>

          <Box
            mt={{ xs: 5, sm: 7.5 }}
            component="h2"
            className="c-font-20-24 c-sm-font-32-40 c-font-color"
          >
            <Trans>Basic information</Trans>
          </Box>

          <Box
            component="p"
            className="c-font-14-19 c-sm-font-16-22 c-font-color-2"
            mt={1}
          >
            {whitelistData.basicInfo}
          </Box>

          <form
            autoComplete="off"
            onSubmit={e => {
              e.preventDefault();
              formik.handleSubmit();
            }}
          >
            <Grid
              container
              columnSpacing={{ xs: 1, md: 1.5 }}
              alignItems="stretch"
            >
              <Grid item sm={6} xs={12} mt={3}>
                <Input
                  className="c-full-width"
                  placeholder="Your name"
                  label="FULL NAME"
                  name="fullName"
                  value={formik.values.fullName}
                  error={
                    formik.touched.fullName && Boolean(formik.errors.fullName)
                  }
                  errortext={formik.errors.fullName}
                  onChange={e => {
                    formik.setTouched({ ...formik.touched, fullName: true });
                    formik.handleChange(e);
                  }}
                />
              </Grid>

              <Grid item sm={6} xs={12} mt={3}>
                <Input
                  className="c-full-width"
                  placeholder={t({
                    id: "Email address",
                    message: "Email address",
                  })}
                  label="EMAIL ADDRESS"
                  name="email"
                  value={formik.values.email}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  errortext={formik.errors.email}
                  onChange={e => {
                    formik.setTouched({ ...formik.touched, email: true });
                    formik.handleChange(e);
                  }}
                />
              </Grid>
            </Grid>

            <Box mt={3}>
              <Input
                className="c-full-width"
                placeholder="Wallet address"
                label="WALLET ACCOUNT"
                name="wallet"
                value={formik.values.wallet}
                error={formik.touched.wallet && Boolean(formik.errors.wallet)}
                errortext={formik.errors.wallet}
                onChange={e => {
                  formik.setTouched({ ...formik.touched, wallet: true });
                  formik.handleChange(e);
                }}
              />
            </Box>

            <Grid
              container
              columnSpacing={{ xs: 1, md: 1.5 }}
              alignItems="stretch"
            >
              <Grid item sm={6} xs={12} mt={3}>
                <Input
                  className="c-full-width"
                  placeholder="@account"
                  label="TWITTER USERNAME"
                  name="twitter"
                  value={formik.values.twitter}
                  error={
                    formik.touched.twitter && Boolean(formik.errors.twitter)
                  }
                  errortext={formik.errors.twitter}
                  onChange={e => {
                    formik.setTouched({ ...formik.touched, twitter: true });
                    formik.handleChange(e);
                  }}
                />
              </Grid>

              <Grid item sm={6} xs={12} mt={3}>
                <Input
                  className="c-full-width"
                  placeholder="@account"
                  label="TELEGRAM USERNAME"
                  name="telegram"
                  value={formik.values.telegram}
                  error={
                    formik.touched.telegram && Boolean(formik.errors.telegram)
                  }
                  errortext={formik.errors.telegram}
                  onChange={e => {
                    formik.setTouched({ ...formik.touched, telegram: true });
                    formik.handleChange(e);
                  }}
                />
              </Grid>
            </Grid>

            {socialTasks.length > 0 && (
              <>
                <Box
                  mt={{ xs: 6.25, sm: 7.5 }}
                  component="h2"
                  className="c-font-20-24 c-sm-font-32-40 c-font-color"
                >
                  <Trans>Social media</Trans>
                </Box>

                <Box
                  component="p"
                  className="c-font-14-19 c-sm-font-16-22 c-font-color-2"
                  mt={1}
                >
                  <Trans>
                    Please complete the social tasks below. They&#39;re provide
                    increased chances of getting whitelisted.
                  </Trans>
                </Box>

                <Box mt={3}>
                  {socialTasks.map(task => (
                    <Task
                      key={task.id}
                      task={task}
                      onCompleted={onTaskCompleted}
                    />
                  ))}
                </Box>
              </>
            )}

            {process.env.REACT_APP_RECAPTCHA_INVISIBLE_PUBLIC && (
              // @ts-ignore
              <ReCAPTCHA
                // @ts-ignore
                ref={recaptchaRef}
                size="invisible"
                sitekey={process.env.REACT_APP_RECAPTCHA_INVISIBLE_PUBLIC}
              />
            )}

            <Box mt={3.5} className="c-flex-center">
              <Button
                className={st.button}
                loading={submitting}
                style="primary"
                type="submit"
                disabled={!formik.isValid || !tasksDone}
              >
                <Trans>Submit Application</Trans>
              </Button>
            </Box>
          </form>

          <Box mt={2} className="c-font-14-19 c-text-center c-font-color">
            <div>
              <Trans>By submitting this form, you agree to the</Trans>
            </div>
            <a
              className="c-font-color"
              rel="noreferrer"
              target="_blank"
              href="/terms-and-condition"
            >
              <Trans>Terms of Service</Trans>
            </a>
            &nbsp;and&nbsp;
            <a
              className="c-font-color"
              rel="noreferrer"
              target="_blank"
              href="/privacy-policy"
            >
              <Trans>Privacy Policy</Trans>
            </a>
          </Box>
        </Box>
      )}
    </>
  );
};

export default Whitelisting;
