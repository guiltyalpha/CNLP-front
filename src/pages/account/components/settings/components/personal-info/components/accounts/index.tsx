import { useState } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import { CircularProgress } from "@mui/material";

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

import st from "./accounts.module.css";

interface Accounts {
  code: string
}

export const Accounts = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const socialConnect = useContextSelector(AppContext, state => state.socialConnect);
  const socDisconnect = useContextSelector(ApiContext, state => state.socDisconnect);
  const setIsSocialAuthLoaded = useContextSelector(AppContext, state => state.setIsSocialAuthLoaded);
  const setAccountInfo = useContextSelector(AppContext, state => state.setAccountInfo);
  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const isSocialAuthLoaded = useContextSelector(AppContext, state => state.isSocialAuthLoaded);


  const clickInitFn = () => {
    if(setIsSocialAuthLoaded) {
      setIsSocialAuthLoaded(false);
    }
  };

  const handleConnectAccount = (data: TSocialDataType, type: TSocialAuthType) => {
    if(!socialConnect || !setIsSocialAuthLoaded) {
      return;
    }

    socialConnect(data, type);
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

      <Box mb={ 3 }>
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
              style="icon"
              size="small"
              loading={ !isLoaded }
              disabled={ !isLoaded }
              onClick={ () => handleRemove("twitter") }
            >
              <Icon
                name="menu-close"
                size="24"
              />
            </Button>
          </div>
        ) }
      </Box>

      <Box mb={ 3 }>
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
              style="icon"
              size="small"
              loading={ !isLoaded }
              disabled={ !isLoaded }
              onClick={ () => handleRemove("discord") }
            >
              <Icon
                name="menu-close"
                size="24"
              />
            </Button>
          </div>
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
            style="icon"
            size="small"
            loading={ !isLoaded || !isSocialAuthLoaded }
            disabled={ !isLoaded }
            onClick={ () => handleRemove("telegram") }
          >
            <Icon
              name="menu-close"
              size="24"
            />
          </Button>
        </div>
      ) }
    </div>
  );
};
