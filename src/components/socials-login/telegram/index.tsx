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
  clickInitFn?: any
}

export const TelegramLogin = ({
  className,
  text,
  handleData,
  isSocialLoaded,
  iconSize,
  clickInitFn,
}: Props) => {
  const popup = useRef<Window | null>(null);

  const telegramLogin = useContextSelector(ApiContext, state => state.telegramLogin);
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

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

  const checkClose = (bot_id: string) => {
    if (!popup.current || popup.current.closed) {

      return getAuthData(bot_id);
    }

    setTimeout(checkClose, 100, bot_id);
  };

  const onAuthDone = function (authData: any) {
    if(authData.error) {
      handleData(authData);
    }

    if(authData.user) {
      handleData(authData.user);
    }

    window.removeEventListener("message", onMessage);
    setIsLoaded(true);
  };

  const getAuthData = async (bot_id: string) => {
    if (!bot_id) {
      throw new Error("Bot id required");
    }

    const req = new Request("https://oauth.telegram.org/auth/get", {
      method: "post",
      credentials: "include",
      headers: {
        "Content-type": "application/x-www-form-urlencoded; charset=UTF-8",
        "X-Requested-With": "XMLHttpRequest"
      },
      body: `bot_id=${ encodeURIComponent(bot_id) }`,
    });

    try {
      const data = await fetch(req);
      const res = await data.json();

      if(res.error) {
        onAuthDone({ error: res.error });
      }

      if(res.user) {
        onAuthDone({ user: res.user });
      }
    } catch (error) {
      onAuthDone({ error });
    }
  };

  const connectTelegram = async () => {
    if(!telegramLogin) {
      return;
    }

    if(clickInitFn) {
      clickInitFn();
    }

    setIsLoaded(false);
    popup.current = window.open("", "telegram_oauth_bot", "height=700,width=500");

    try {
      const { data: telegramData } = await telegramLogin();
      const popup_url = `https://oauth.telegram.org/auth?bot_id=${ telegramData.botId }&origin=${ encodeURIComponent( location.origin )}&return_to=${ encodeURIComponent(location.href) }`;

      if(popup.current) {
        popup.current.location = popup_url;

        window.addEventListener("message", onMessage);
        popup.current.focus();
        checkClose(telegramData.botId);
      }
    } catch (error) {
      LoggerService.error("Error during connect telegram", error);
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
        disabled={ !isLoaded || !isSocialLoaded }
        onClick={ connectTelegram }
      >
        <>
          <Icon
            name="telegram"
            size={ iconSize }
          />

          <Box component="span" ml={ 1 }>{ text }</Box>
        </>
      </Button>
    </>
  );
};

TelegramLogin.defaultProps = {
  text: "Connect",
  isSocialLoaded: true,
  iconSize: "16",
} as Partial<Props>;
