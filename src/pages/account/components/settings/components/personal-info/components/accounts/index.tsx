import { useState } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import {
  Icon,
  DiscordLogin,
  TwitterLogin,
  TelegramLogin,
  Button,
} from "@components";
import { TSocialDataType, TSocialAuthType } from "@models";
import { AppContext } from "@context";
import { LoggerService } from "@services";
import { authService } from "@api";

import { DisconnectPopup } from "./components/disconnect-popup";

import st from "./accounts.module.css";

interface Accounts {
  code: string;
}

export const Accounts = () => {
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const setIsSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.setIsSocialAuthLoaded,
  );
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );
  const setIsRestrictionForCreationPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsRestrictionForCreationPopupOpen,
  );
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const isSocialAuthLoaded = useContextSelector(
    AppContext,
    state => state.isSocialAuthLoaded,
  );
  const [removeType, setRemoveType] = useState<TSocialAuthType | "">("");

  const clickInitFn = () => {
    if (!setIsSocialAuthLoaded) {
      return;
    }

    setIsSocialAuthLoaded(false);
  };

  const handleConnectAccount = async (
    data: TSocialDataType,
    type: TSocialAuthType,
  ) => {
    if (
      !setAccountInfo ||
      !accountInfo ||
      !setIsSocialAuthLoaded ||
      data.error
    ) {
      if (setIsSocialAuthLoaded) {
        setIsSocialAuthLoaded(true);
      }

      return;
    }

    let fn = authService.twitterToken;

    if (type == "discord") {
      fn = authService.discordToken;
    }

    if (type === "telegram") {
      fn = authService.telegramValidateUserData;
    }

    try {
      const { data: res } = await fn(data);

      setAccountInfo({
        ...accountInfo,
        connectedAccounts: {
          discord:
            type === "discord"
              ? res.username
              : accountInfo.connectedAccounts.discord,
          telegram:
            type === "telegram"
              ? res.username
              : accountInfo.connectedAccounts.telegram,
          twitter:
            type === "twitter"
              ? res.username
              : accountInfo.connectedAccounts.twitter,
        },
      });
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

  const handleRemove = async (type: TSocialAuthType) => {
    if (!setAccountInfo || !accountInfo) {
      return;
    }

    try {
      setIsLoaded(false);
      await authService.socDisconnect(type);

      setAccountInfo({
        ...accountInfo,
        connectedAccounts: {
          discord:
            type === "discord" ? null : accountInfo.connectedAccounts.discord,
          telegram:
            type === "telegram" ? null : accountInfo.connectedAccounts.telegram,
          twitter:
            type === "twitter" ? null : accountInfo.connectedAccounts.twitter,
        },
      });
    } catch (error) {
      LoggerService.error(`Error during disconnect soc: ${type}`, error);
    } finally {
      setIsLoaded(true);
    }
  };

  return (
    <div className={st.content}>
      <Box
        className="c-font-20-24 c-fw-500 c-font-color"
        component="p"
        mb={0.5}
      >
        <Trans>Activity accounts</Trans>
      </Box>

      <Box className="c-font-14-20 c-font-color" component="p" mb={3}>
        <Trans>
          These accounts are used for AlphaQuest tasks and other activities
        </Trans>
      </Box>

      <Box mb={3}>
        {!accountInfo?.connectedAccounts.twitter ? (
          <TwitterLogin
            className={classnames(st.button, st["button-twitter"])}
            type="task"
            text="Connect Twitter"
            handleData={(data: TSocialDataType) => {
              handleConnectAccount(data, "twitter");
            }}
            iconSize="24"
            isSocialLoaded={isLoaded && isSocialAuthLoaded}
            clickInitFn={clickInitFn}
          />
        ) : (
          <div className={st["soc-wrapper"]}>
            <Box className={classnames(st.soc, st["button-twitter"])} mr={2}>
              <Icon name="twitter" size="24" />

              <Box
                className="c-font-16-22 c-fw-500 c-font-color"
                component="p"
                ml={1.25}
              >
                @{accountInfo?.connectedAccounts.twitter}
              </Box>
            </Box>

            <Button
              className={classnames(st.butt, "c-font-color")}
              style="task"
              size="medium"
              type="button"
              loading={!isLoaded || !isSocialAuthLoaded}
              disabled={!isLoaded || !isSocialAuthLoaded}
              onClick={() => {
                setRemoveType("twitter");
                setIsPopupOpen(true);
              }}
            >
              <>
                <Icon name="menu-close" size="20" />

                <Box
                  className={classnames(
                    st.disconnect,
                    "c-font-16-20 c-fw-500 c-font-color",
                  )}
                  component="p"
                  ml={1.25}
                >
                  <Trans>Disconnect</Trans>
                </Box>
              </>
            </Button>
          </div>
        )}
      </Box>

      <Box mb={3}>
        {!accountInfo?.connectedAccounts.discord ? (
          <DiscordLogin
            className={classnames(st.button, st["button-discord"])}
            text="Connect Discord"
            handleData={(data: TSocialDataType) => {
              handleConnectAccount(data, "discord");
            }}
            iconSize="24"
            isSocialLoaded={isLoaded && isSocialAuthLoaded}
            clickInitFn={clickInitFn}
          />
        ) : (
          <div className={st["soc-wrapper"]}>
            <Box className={classnames(st.soc, st["button-discord"])} mr={2}>
              <Icon name="discord" size="24" />

              <Box
                className="c-font-16-22 c-fw-500 c-font-color"
                component="p"
                ml={1.25}
              >
                @{accountInfo?.connectedAccounts.discord}
              </Box>
            </Box>

            <Button
              className={classnames(st.butt, "c-font-color")}
              style="task"
              size="medium"
              type="button"
              loading={!isLoaded || !isSocialAuthLoaded}
              disabled={!isLoaded || !isSocialAuthLoaded}
              onClick={() => {
                setRemoveType("discord");
                setIsPopupOpen(true);
              }}
            >
              <>
                <Icon name="menu-close" size="20" />

                <Box
                  className={classnames(
                    st.disconnect,
                    "c-font-16-20 c-fw-500 c-font-color",
                  )}
                  component="p"
                  ml={1.25}
                >
                  <Trans>Disconnect</Trans>
                </Box>
              </>
            </Button>
          </div>
        )}
      </Box>

      {!accountInfo?.connectedAccounts.telegram ? (
        <TelegramLogin
          className={classnames(st.button, st["button-telegram"])}
          text="Connect Telegram"
          handleData={(data: TSocialDataType) => {
            handleConnectAccount(data, "telegram");
          }}
          iconSize="24"
          isSocialLoaded={isLoaded && isSocialAuthLoaded}
          clickInitFn={clickInitFn}
        />
      ) : (
        <div className={st["soc-wrapper"]}>
          <Box className={classnames(st.soc, st["button-telegram"])} mr={2}>
            <Icon name="telegram" size="24" />

            <Box
              className="c-font-16-22 c-fw-500 c-font-color"
              component="p"
              ml={1.25}
            >
              {accountInfo?.connectedAccounts.telegram}
            </Box>
          </Box>

          <Button
            className={classnames(st.butt, "c-font-color")}
            style="task"
            size="medium"
            type="button"
            loading={!isLoaded || !isSocialAuthLoaded}
            disabled={!isLoaded || !isSocialAuthLoaded}
            onClick={() => {
              setRemoveType("telegram");
              setIsPopupOpen(true);
            }}
          >
            <>
              <Icon name="menu-close" size="20" />

              <Box
                className={classnames(
                  st.disconnect,
                  "c-font-16-20 c-fw-500 c-font-color",
                )}
                component="p"
                ml={1.25}
              >
                <Trans>Disconnect</Trans>
              </Box>
            </>
          </Button>
        </div>
      )}

      <DisconnectPopup
        isPopupOpen={isPopupOpen}
        accountInfo={accountInfo}
        removeType={removeType}
        setIsPopupOpen={setIsPopupOpen}
        handleRemove={handleRemove}
        setRemoveType={setRemoveType}
      />
    </div>
  );
};
