import { useState, useRef } from "react";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { ApiContext } from "@context";
import { Button, Icon } from "@components";
import { LoggerService } from "@services";

type Props = {
  className?: string
  text?: string
  handleData: any
  isSocialLoaded?: boolean
  iconSize?: string
}

export const DiscordLogin = ({
  className,
  text,
  handleData,
  isSocialLoaded,
  iconSize,
}: Props) => {
  const popup = useRef<Window | null>(null);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const discordLogin = useContextSelector(ApiContext, state => state.discordLogin);
  const socialEntry = useContextSelector(ApiContext, state => state.socialEntry);

  const onMessage = function (event: any) {
    let data;

    try {
      data = JSON.parse(event.data);
    } catch(e) {
      data = {};
    }

    if (data.event == "auth_result") {
      onAuthDone(data);
    }
  };

  const checkClose = () => {
    if (!popup.current || popup.current.closed) {
      return getAuthData();
    }

    setTimeout(checkClose, 100);
  };

  const onAuthDone = function (authData: any) {
    if(authData.error) {
      console.log("onAuthDone - authData.error: ", authData);
    }

    if(authData.code) {
      handleData(authData);
    }

    window.removeEventListener("message", onMessage);

    setIsLoaded(true);
    if(popup.current) {
      popup.current.close();
    }
  };

  const getAuthData = () => {
    if(!socialEntry || !popup.current) {
      return;
    }

    if(popup.current && popup.current.location.href) {
      const params = (new URL(popup.current.location.href)).searchParams;
      const code = params.get("code");
      onAuthDone({ code });

      return;
    }

    if(popup.current && popup.current.closed) {
      onAuthDone({ error: "Not_authorized" });
    }
  };

  const connectDiscord = async () => {
    if(discordLogin) {
      setIsLoaded(false);
      popup.current = window.open("", "discord_oauth", "height=700,width=500");

      try {
        const { data: discordData } = await discordLogin();
        const popup_url = discordData.authorizationUrl;

        if(popup.current) {
          popup.current.location = popup_url;

          window.addEventListener("message", onMessage);
          popup.current.focus();
          checkClose();
        }
      } catch (error) {
        LoggerService.error("Error during connect discord", error);
      }
    }
  };

  return (
    <>
      <Button
        style="task"
        size="task"
        type="button"
        className={ className }
        loading={ !isLoaded || !isSocialLoaded }
        onClick={ connectDiscord }
      >
        <>
          <Icon
            name="discord"
            size={ iconSize }
          />

          <Box component="span" ml={ 1 }>{ text }</Box>
        </>
      </Button>
    </>
  );
};

DiscordLogin.defaultProps = {
  text: "Connect",
  isSocialLoaded: true,
  iconSize: "16",
} as Partial<Props>;
