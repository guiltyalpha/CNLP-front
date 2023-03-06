import { useMemo, useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { FormikProps, useFormik } from "formik";
import { useContextSelector } from "use-context-selector";
import { t, Trans } from "@lingui/macro";

import { Icon, Button, Input } from "@components";
import { LoggerService } from "@services";
import { accountService, loyaltyService } from "@api";
import { AppContext } from "@context";

import st from "./referral-code-step.module.css";
import { TSocialAuthType, ILoyaltyTask } from "@models";
import { amplitude } from "@analytics";

interface FormFields {
  referralCode: string;
}

interface Props {
  authType: TSocialAuthType;
}

export const ReferralCodeStep = ({ authType }: Props) => {
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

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
  const setIsObrodringPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsOnbordingPopupOpen,
  );
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const location = useLocation();

  const initialValues: FormFields = {
    referralCode: "",
  };

  const formik: FormikProps<FormFields> = useFormik({
    initialValues,
    validateOnBlur: true,
    onSubmit: sendForm,
  });

  const entryType = useMemo(() => {
    const authType = localStorage.getItem("entryType");

    if (authType) {
      return authType;
    }

    return "";
  }, [accountInfo]);

  const entryUserName = useMemo(() => {
    const userName = localStorage.getItem("entryUN");

    if (userName) {
      return userName;
    }

    return "";
  }, [accountInfo]);

  const isDisabled = useMemo(() => {
    if (isReferralCodeLoading) {
      return true;
    }

    if (!isLoaded) {
      return true;
    }

    return false;
  }, [isLoaded, isReferralCodeLoading]);

  async function sendForm(values: FormFields) {
    if (
      !setAccountInfo ||
      !setIsReferralPopupResultOpen ||
      !setLocalReferralCode
    ) {
      return;
    }

    setIsLoaded(false);

    const { data: onbordingData } = await loyaltyService.getOnbordingTasks();

    if (values.referralCode === "") {
      const { data: userInfo } = await accountService.getAccountUserInfo();

      amplitude.captureEvent({
        eventType: "signup_complete",
        eventOptions: {
          signup_source: authType,
          signup_with_referral: false,
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });

      setAccountInfo({
        connected: true,
        ...userInfo,
      });

      if (setIsObrodringPopupOpen && onbordingData) {
        const isHasActive = onbordingData.find(
          (task: ILoyaltyTask) => task.status === "active",
        );

        if (isHasActive) {
          setIsObrodringPopupOpen(true);
        }
      }

      return;
    }

    try {
      await accountService.postAddReferral({
        code: values.referralCode,
      });

      const { data: userInfo } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...userInfo,
      });

      amplitude.captureEvent({
        eventType: "signup_complete",
        eventOptions: {
          signup_source: authType,
          signup_with_referral: true,
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });

      if (setIsObrodringPopupOpen && onbordingData) {
        const isHasActive = onbordingData.find(
          (task: ILoyaltyTask) => task.status === "active",
        );

        if (isHasActive) {
          setIsObrodringPopupOpen(true);
        }
      }

      setIsReferralPopupResultOpen({
        open: true,
        type: "success",
      });

      formik.resetForm();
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

      LoggerService.error("Data fetching error", error);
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
      !setLocalReferralCode ||
      !setAccountInfo
    ) {
      return;
    }

    try {
      await accountService.postAddReferral({
        code: localReferralCode,
      });

      const { data: userInfo } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...userInfo,
      });

      amplitude.captureEvent({
        eventType: "signup_complete",
        eventOptions: {
          signup_source: authType,
          signup_with_referral: true,
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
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

      LoggerService.error("Error during adding referral code", error);
    } finally {
      setIsReferralCodeLoading(false);
      setLocalReferralCode(null);
    }
  };

  useEffect(() => {
    if (localReferralCode) {
      addReferralCode();
    }
  }, [localReferralCode]);

  return (
    <>
      <Box
        className="c-font-24-26 c-sm-font-32-38 c-fw-500 c-font-color"
        component="h3"
        mb={{ xs: 1 }}
      >
        <Trans>Referral code</Trans>
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>
          If you have a code, you can add it here or later in the settings
        </Trans>
      </Box>

      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>You signed up with</Trans>{" "}
        <span className="c-capitalize">{entryType}</span>
      </Box>

      <Box
        className={classnames(st["user-label"], st[`button-${entryType}`])}
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Icon name={entryType} size="24" />

        <Box
          component="span"
          className="c-font-16-22 c-fw-500 c-font-color"
          ml={2}
        >
          {entryUserName}
        </Box>
      </Box>

      <Box mb={{ xs: 2, md: 3 }} className={st.decor} />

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
            placeholder={t({
              id: "Add Referral Code",
              message: "Add Referral Code",
            })}
            name="referralCode"
            value={formik.values.referralCode}
            onChange={e => {
              formik.setTouched({ ...formik.touched, referralCode: true });
              formik.handleChange(e);
            }}
          />
        </Box>

        <Button
          className={st.butt}
          type="submit"
          style="colorfull"
          loading={!isLoaded || isReferralCodeLoading}
          disabled={isDisabled}
        >
          <div>
            <Trans>Continue</Trans>
          </div>
        </Button>
      </form>

      <Box
        className="c-font-14-20 c-font-color-2"
        component="p"
        mt={{ xs: 2, md: 3 }}
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>By creating account i agree with</Trans>{" "}
        <Link
          to="/privacy-policy"
          className={classnames(st["link-u"], "c-font-color-2")}
        >
          <Trans>Privacy policy</Trans>
        </Link>
      </Box>
    </>
  );
};
