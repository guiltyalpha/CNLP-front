import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import {
  Icon,
  DiscordLogin,
  TwitterLogin,
  TelegramLogin,
} from "@components";
import {
  TSocialDataType,
  TSocialAuthType,
} from "@models";
import { AppContext } from "@context";
import { LoggerService } from "@services";

import st from "./accounts.module.css";

interface Accounts {
  code: string
}

export const Accounts = () => {
  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const socialConnect = useContextSelector(AppContext, state => state.socialConnect);

  const handleConnectAccount = (data: TSocialDataType, type: TSocialAuthType) => {
    if(!socialConnect) {
      return;
    }

    socialConnect(data, type);
  };

  return (
    <div>
      <div className={ st.content }>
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

        <Box mb={ 3 }>
          <TwitterLogin
            className={ classnames(st.button, st["button-twitter"]) }
            type="task"
            text="Connect Twitter"
            handleData={ (data: TSocialDataType) => {
              handleConnectAccount(data, "twitter");
            } }
            iconSize="24"
          />
        </Box>

        <Box mb={ 3 }>
          <DiscordLogin
            className={ classnames(st.button, st["button-discord"]) }
            text="Connect Discord"
            handleData={ (data: TSocialDataType) => {
              handleConnectAccount(data, "discord");
            } }
            iconSize="24"
          />
        </Box>

        <TelegramLogin
          className={ classnames(st.button, st["button-telegram"]) }
          text="Connect Telegram"
          handleData={ (data: TSocialDataType) => {
            handleConnectAccount(data, "telegram");
          } }
          iconSize="24"
        />
      </div>
    </div>
  );
};
