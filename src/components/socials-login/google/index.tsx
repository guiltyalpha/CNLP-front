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

export const GoogleLogin = ({
  className,
  text,
  handleData,
  isSocialLoaded,
  iconSize,
  clickInitFn,
}: Props) => {
  const popup = useRef<Window | null>(null);
  const popupLocation = useRef<string | null>(null);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const getSocialEntry = useContextSelector(ApiContext, state => state.getSocialEntry);

  const onMessage = function (event: any) {
    if(event.data.target === "auth_result") {
      popupLocation.current = event.data.location;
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
    if(popup.current && popupLocation.current) {
      const params = (new URL(popupLocation.current)).searchParams;
      const code = params.get("code");
      onAuthDone({ code });

      return;
    }

    if(popup.current && popup.current.closed) {
      onAuthDone({ error: "Not_authorized" });
    }
  };

  const connectGoogle = async () => {
    if(!getSocialEntry) {
      return;
    }

    if(clickInitFn) {
      clickInitFn();
    }

    setIsLoaded(false);
    popupLocation.current = null;
    popup.current = window.open("", "google_oauth", "height=700,width=500");

    try {
      const { data: googleData } = await getSocialEntry("google");
      const popup_url = googleData.authorizationUrl;

      if(popup.current) {
        popup.current.location = popup_url;

        window.addEventListener("message", onMessage);
        popup.current.focus();
        checkClose();
      }
    } catch (error) {
      LoggerService.error("Error during connect google", error);
      setIsLoaded(true);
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
        onClick={ connectGoogle }
      >
        <>
          <Icon
            name="google"
            size={ iconSize }
          />

          <Box component="span" ml={ 1 }>{ text }</Box>
        </>
      </Button>
    </>
  );
};

GoogleLogin.defaultProps = {
  text: "Connect",
  isSocialLoaded: true,
  iconSize: "16",
} as Partial<Props>;
