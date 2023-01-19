import { Link, useNavigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import { DateTime } from "luxon";
import { Trans } from "@lingui/macro";

import { AppContext } from "@context";
import { DiscordLogin, TwitterLogin, GoogleLogin } from "@components";
import { TSocialDataType, TSocialAuthType } from "@models";
import { LoggerService } from "@services";
import { accountService } from "@api";

import st from "../../sign-up.module.css";

type Props = {
  setCurrentStep: React.Dispatch<
    React.SetStateAction<"sign-up" | "referral-code">
  >;
};

export const SignUpStep = ({ setCurrentStep }: Props) => {
  const navigate = useNavigate();

  const setIsRestrictionForCreationPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsRestrictionForCreationPopupOpen,
  );
  const setAccountPageActiveTab = useContextSelector(
    AppContext,
    state => state.setAccountPageActiveTab,
  );
  const setIsSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.setIsSocialAuthLoaded,
  );
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );
  const setCountDate = useContextSelector(
    AppContext,
    state => state.setCountDate,
  );
  const isSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.isSocialAuthLoaded,
  );
  const localReferralCode = useContextSelector(
    AppContext,
    state => state.localReferralCode,
  );
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const addCode = (code: string) => {
    if (!setAccountPageActiveTab) {
      return;
    }

    try {
      navigate("/account");
      setAccountPageActiveTab("Settings");

      console.log("code: ", code);
    } catch (error) {
      LoggerService.error("Error during adding referral code", error);
    }
  };

  const handleAuth = async (data: TSocialDataType, type: TSocialAuthType) => {
    if (!setAccountInfo || !setCountDate || !setIsSocialAuthLoaded) {
      return;
    }

    if (data.error && setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(true);

      return;
    }

    try {
      const { data: res } = await accountService.socialEntry(type, data);

      localStorage.setItem("au-t", res.accessToken);
      localStorage.setItem("entryUN", res.entryUsername);
      localStorage.setItem("entryType", type);

      const auD = DateTime.now().plus({ minutes: 1440 }).toUnixInteger();
      localStorage.setItem("auD-t", `${auD}`);

      const { data: userInfo } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...userInfo,
      });

      const date = `${DateTime.fromSeconds(auD)}`;
      setCountDate(date);

      if (!userInfo.newInvestor) {
        navigate("/account");

        return;
      }

      if (localReferralCode) {
        addCode(localReferralCode);
      } else {
        setCurrentStep("referral-code");
      }
    } catch (error: any) {
      const response = error.response;

      if (response?.status === 409 && setIsRestrictionForCreationPopupOpen) {
        const { username } = response.data;

        if (type === "twitter") {
          setIsRestrictionForCreationPopupOpen({
            open: true,
            type: "twitter",
            username: username,
          });
        }

        if (type === "discord") {
          setIsRestrictionForCreationPopupOpen({
            open: true,
            type: "discord",
            username: username,
          });
        }

        if (type === "telegram") {
          setIsRestrictionForCreationPopupOpen({
            open: true,
            type: "telegram",
            username: username,
          });
        }

        return;
      }

      LoggerService.error(`Error during ${type} auth`, error);
    } finally {
      setIsSocialAuthLoaded(true);
    }
  };

  const clickInitFn = () => {
    if (setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(false);
    }
  };

  return (
    <>
      <Box
        className={classnames(
          st.header,
          "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color",
        )}
        component="h3"
        mb={{ xs: 1 }}
      >
        <Trans>Join AlphaLoyalty</Trans>
      </Box>

      <Box
        className={classnames(st.header, "c-font-20-24 c-fw-500 c-font-color")}
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>To create an account, select the registration method</Trans>
      </Box>

      <Box className={st.buttons} mb={{ xs: 2, md: 3 }}>
        {!accountInfo?.connected && (
          <>
            <TwitterLogin
              className={classnames(st.button, st["button-twitter"])}
              text="Sign Up via Twitter"
              handleData={(data: TSocialDataType) => {
                handleAuth(data, "twitter");
              }}
              isSocialLoaded={isSocialAuthLoaded}
              iconSize="24"
              clickInitFn={clickInitFn}
            />

            <DiscordLogin
              className={classnames(st.button, st["button-discord"])}
              text="Sign Up via Discord"
              handleData={(data: TSocialDataType) => {
                handleAuth(data, "discord");
              }}
              isSocialLoaded={isSocialAuthLoaded}
              iconSize="24"
              clickInitFn={clickInitFn}
            />

            <GoogleLogin
              className={classnames(st.button, st["button-google"])}
              text="Sign Up via Google"
              handleData={(data: TSocialDataType) => {
                handleAuth(data, "google");
              }}
              isSocialLoaded={isSocialAuthLoaded}
              iconSize="24"
              clickInitFn={clickInitFn}
            />
          </>
        )}
      </Box>

      <Box
        className={classnames(st.header, "c-font-20-24 c-fw-500 c-font-color")}
        component="p"
        mb={{ xs: 2, md: 3 }}
      >
        <Trans>Already have an account?</Trans>{" "}
        <Link to="/login" className={classnames(st.link, "c-font-color-3")}>
          <Trans>Login</Trans>
        </Link>
      </Box>
    </>
  );
};
