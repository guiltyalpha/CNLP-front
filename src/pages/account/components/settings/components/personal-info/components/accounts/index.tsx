import { useState } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import {
  Icon,
  DiscordLogin,
  TwitterLogin,
  TelegramLogin,
  Button,
} from "@components";
import {
  TSocialDataType,
  TSocialAuthType,
} from "@models";
import { AppContext, ApiContext } from "@context";
import { LoggerService } from "@services";

import { DisconnectPopup } from "./components/disconnect-popup";

import st from "./accounts.module.css";

interface Accounts {
  code: string
}

export const Accounts = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const socDisconnect = useContextSelector(ApiContext, state => state.socDisconnect);
  const setIsSocialAuthLoaded = useContextSelector(AppContext, state => state.setIsSocialAuthLoaded);
  const setAccountInfo = useContextSelector(AppContext, state => state.setAccountInfo);
  const twitterToken = useContextSelector(ApiContext, state => state.twitterToken);
  const discordToken = useContextSelector(ApiContext, state => state.discordToken);
  const telegramValidateUserData = useContextSelector(ApiContext, state => state.telegramValidateUserData);
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const isSocialAuthLoaded = useContextSelector(AppContext, state => state.isSocialAuthLoaded);
  const [isTwitterError, setIsTwitterError] = useState<string>("");
  const [isDiscordError, setIsDiscordError] = useState<string>("");
  const [isTelegramError, setIsTelegramError] = useState<string>("");
  const [removeType, setRemoveType] = useState<TSocialAuthType | "">("");

  const clickInitFn = () => {
    if(!setIsSocialAuthLoaded) {
      return;
    }

    setIsSocialAuthLoaded(false);
    setIsTwitterError("");
    setIsDiscordError("");
    setIsTelegramError("");
  };

  const handleConnectAccount = async (data: TSocialDataType, type: TSocialAuthType) => {
    if(!twitterToken
      || !discordToken
      || !telegramValidateUserData
      || !setAccountInfo
      || !accountInfo
      || !setIsSocialAuthLoaded
      || data.error
    ) {
      if(setIsSocialAuthLoaded) {
        setIsSocialAuthLoaded(true);
      }

      return;
    }

    let fn = twitterToken;

    if(type == "discord") {
      fn = discordToken;
    }

    if(type === "telegram") {
      fn = telegramValidateUserData;
    }

    try {
      const { data: res } = await fn(data);

      setAccountInfo({
        ...accountInfo,
        connectedAccounts: {
          discord: type === "discord" ? res.username : accountInfo.connectedAccounts.discord,
          telegram: type === "telegram" ? res.username : accountInfo.connectedAccounts.telegram,
          twitter: type === "twitter" ? res.username : accountInfo.connectedAccounts.twitter,
        }
      } );
    } catch (error: any) {
      const response = error.response;

      if(response?.status === 409) {
        const { username } = response.data;

        if(type === "twitter") {
          setIsTwitterError(`${ username } already in use by another account`);
        }

        if(type === "discord") {
          setIsDiscordError(`${ username } already in use by another account`);
        }

        if(type === "telegram") {
          setIsTelegramError(`${ username } already in use by another account`);
        }

        return;
      }

      LoggerService.error(`Error during ${ type } auth`, error);
    } finally {
      setIsSocialAuthLoaded(true);
    }
  };

  const handleRemove = async (type: TSocialAuthType) => {
    if(!socDisconnect || !setAccountInfo || !accountInfo) {
      return;
    }

    try {
      setIsLoaded(false);
      await socDisconnect(type);

      setAccountInfo({
        ...accountInfo,
        connectedAccounts: {
          discord: type === "discord" ? null : accountInfo.connectedAccounts.discord,
          telegram: type === "telegram" ? null : accountInfo.connectedAccounts.telegram,
          twitter: type === "twitter" ? null : accountInfo.connectedAccounts.twitter,
        }
      });
    } catch (error) {
      LoggerService.error(`Error during disconnect soc: ${ type }`, error);
    } finally {
      setIsLoaded(true);
    }
  };

  return (
    <div className={ st.content }>
      <div className={ st.text }>
        <Box
          className="c-font-20-24 c-fw-500 c-font-color"
          component="p"
          mb={ .5 }
        >Connect your accounts</Box>

        <Box
          className="c-font-14-20 c-font-color"
          component="p"
          mb={ 3 }
        >Add your referral code and increase your income</Box>
      </div>

      <Box mb={ isTwitterError ? 2.5 : 3 }>
        { !accountInfo?.connectedAccounts.twitter ? (
          <TwitterLogin
            className={ classnames(st.button, st["button-twitter"]) }
            type="task"
            text="Connect Twitter"
            handleData={ (data: TSocialDataType) => {
              handleConnectAccount(data, "twitter");
            } }
            iconSize="24"
            isSocialLoaded={ isLoaded && isSocialAuthLoaded }
            clickInitFn={ clickInitFn }
          />
        ) : (
          <div className={ st["soc-wrapper"] }>
            <Box
              className={ classnames(st.soc, st["button-twitter"]) }
              mr={ 2 }
            >
              <Icon
                name="twitter"
                size="24"
              />

              <Box
                className="c-font-16-22 c-fw-500 c-font-color"
                component="p"
                ml={ 1.25 }
              >@{ accountInfo?.connectedAccounts.twitter }</Box>
            </Box>

            <Button
              className={ classnames(st.butt, "c-font-color") }
              style="task"
              size="medium"
              type="button"
              loading={ !isLoaded || !isSocialAuthLoaded }
              disabled={ !isLoaded || !isSocialAuthLoaded}
              onClick={ () => {
                setRemoveType("twitter");
                setIsPopupOpen(true);
              } }
            >
              <>
                <Icon
                  name="menu-close"
                  size="20"
                />

                <Box
                  className="c-font-16-20 c-fw-500 c-font-color"
                  component="p"
                  ml={ 1.25 }
                >Disconnect</Box>
              </>
            </Button>
          </div>
        ) }

        { isTwitterError && (
          <Box
            component="p"
            className="c-font-14-20 c-font-color-4"
            mt={ .5 }
          >{ isTwitterError }</Box>
        ) }
      </Box>

      <Box mb={ isDiscordError ? 2.5 : 3 }>
        { !accountInfo?.connectedAccounts.discord ? (
          <DiscordLogin
            className={ classnames(st.button, st["button-discord"]) }
            text="Connect Discord"
            handleData={ (data: TSocialDataType) => {
              handleConnectAccount(data, "discord");
            } }
            iconSize="24"
            isSocialLoaded={ isLoaded && isSocialAuthLoaded }
            clickInitFn={ clickInitFn }
          />
        ) : (
          <div className={ st["soc-wrapper"] }>
            <Box
              className={ classnames(st.soc, st["button-discord"]) }
              mr={ 2 }
            >
              <Icon
                name="discord"
                size="24"
              />

              <Box
                className="c-font-16-22 c-fw-500 c-font-color"
                component="p"
                ml={ 1.25 }
              >@{ accountInfo?.connectedAccounts.discord }</Box>
            </Box>

            <Button
              className={ classnames(st.butt, "c-font-color") }
              style="task"
              size="medium"
              type="button"
              loading={ !isLoaded || !isSocialAuthLoaded }
              disabled={ !isLoaded || !isSocialAuthLoaded}
              onClick={ () => {
                setRemoveType("discord");
                setIsPopupOpen(true);
              } }
            >
              <>
                <Icon
                  name="menu-close"
                  size="20"
                />

                <Box
                  className="c-font-16-20 c-fw-500 c-font-color"
                  component="p"
                  ml={ 1.25 }
                >Disconnect</Box>
              </>
            </Button>
          </div>
        ) }

        { isDiscordError && (
          <Box
            component="p"
            className="c-font-14-20 c-font-color-4"
            mt={ .5 }
          >{ isDiscordError }</Box>
        ) }
      </Box>

      { !accountInfo?.connectedAccounts.telegram ? (
        <TelegramLogin
          className={ classnames(st.button, st["button-telegram"]) }
          text="Connect Telegram"
          handleData={ (data: TSocialDataType) => {
            handleConnectAccount(data, "telegram");
          } }
          iconSize="24"
          isSocialLoaded={ isLoaded && isSocialAuthLoaded }
          clickInitFn={ clickInitFn }
        />
      ) : (
        <div className={ st["soc-wrapper"] }>
          <Box
            className={ classnames(st.soc, st["button-telegram"]) }
            mr={ 2 }
          >
            <Icon
              name="telegram"
              size="24"
            />

            <Box
              className="c-font-16-22 c-fw-500 c-font-color"
              component="p"
              ml={ 1.25 }
            >{ accountInfo?.connectedAccounts.telegram }</Box>
          </Box>

          <Button
            className={ classnames(st.butt, "c-font-color") }
            style="task"
            size="medium"
            type="button"
            loading={ !isLoaded || !isSocialAuthLoaded }
            disabled={ !isLoaded || !isSocialAuthLoaded}
            onClick={ () => {
              setRemoveType("telegram");
              setIsPopupOpen(true);
            } }
          >
            <>
              <Icon
                name="menu-close"
                size="20"
              />

              <Box
                className="c-font-16-20 c-fw-500 c-font-color"
                component="p"
                ml={ 1.25 }
              >Disconnect</Box>
            </>
          </Button>
        </div>
      ) }

      { isTelegramError && (
        <Box
          component="p"
          className="c-font-14-20 c-font-color-4"
          mt={ .5 }
        >{ isTelegramError }</Box>
      ) }

      <DisconnectPopup
        isPopupOpen={ isPopupOpen }
        accountInfo={ accountInfo }
        removeType={ removeType }
        setIsPopupOpen={ setIsPopupOpen }
        handleRemove={ handleRemove }
        setRemoveType={ setRemoveType }
      />
    </div>
  );
};
