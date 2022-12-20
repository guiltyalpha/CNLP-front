import { useState, useRef } from "react";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";

import { ApiContext, AppContext } from "@context";
import { Button, Icon } from "@components";
import { LoggerService } from "@services";

type Props = {
  className?: string
  text?: string
  handleData: any
  isSocialLoaded?: boolean
  iconSize?: string
  clickInitFn?: any
}

export const DiscordLogin = ({
  className,
  text,
  handleData,
  isSocialLoaded,
  iconSize,
  clickInitFn,
}: Props) => {
  const popup = useRef<Window | null>(null);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const getSocialEntry = useContextSelector(ApiContext, state => state.getSocialEntry);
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
      handleData(authData);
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
    if(clickInitFn) {
      clickInitFn();
    }

    if(getSocialEntry) {
      setIsLoaded(false);
      popup.current = window.open("", "discord_oauth", "height=700,width=500");

      try {
        const { data: discordData } = await getSocialEntry("discord");
        const popup_url = discordData.authorizationUrl;

        if(popup.current) {
          popup.current.location = popup_url;

          window.addEventListener("message", onMessage);
          popup.current.focus();
          checkClose();
        }
      } catch (error) {
        LoggerService.error("Error during connect discord", error);
        setIsLoaded(true);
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
