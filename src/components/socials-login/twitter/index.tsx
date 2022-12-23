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
  isSocialLoaded?: boolean,
  iconSize?: string
  clickInitFn?: any
  type?: "auth" | "task"
}

export const TwitterLogin = ({
  className,
  text,
  handleData,
  isSocialLoaded,
  iconSize,
  clickInitFn,
  type,
}: Props) => {
  const popup = useRef<Window | null>(null);
  const popupLocation = useRef<string | null>(null);

  const socialData = useRef<any>({});
  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  const getSocialEntry = useContextSelector(ApiContext, state => state.getSocialEntry);
  const twitterLogin = useContextSelector(ApiContext, state => state.twitterLogin);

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

    if(authData.oauthVerifier) {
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
      const oauthVerifier = params.get("oauth_verifier") || params.get("oauth_token");
      onAuthDone({
        oauthVerifier: oauthVerifier,
        ...socialData.current,
      });

      return;
    }

    if(popup.current && popup.current.closed) {
      onAuthDone({ error: "Not_authorized" });
    }
  };

  const connectTwitter = async () => {
    if(!getSocialEntry || !twitterLogin) {
      return;
    }

    if(clickInitFn) {
      clickInitFn();
    }

    setIsLoaded(false);
    popupLocation.current = null;
    popup.current = window.open("", "twitter_oauth", "height=700,width=500");

    try {
      const { data: twitterData } = type === "auth" ? await getSocialEntry("twitter") : await twitterLogin();
      const popup_url = twitterData.authorizationUrl;
      socialData.current = {
        oauthRequestToken: twitterData.oauthRequestToken,
        oauthRequestTokenSecret: twitterData.oauthRequestTokenSecret,
      };

      if(popup.current) {
        popup.current.location = popup_url;

        window.addEventListener("message", onMessage);
        popup.current.focus();
        checkClose();
      }
    } catch (error) {
      LoggerService.error("Error during connect twitter", error);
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
        onClick={ connectTwitter }
      >
        <>
          <Icon
            name="twitter"
            size={ iconSize }
          />

          <Box component="span" ml={ 1 }>{ text }</Box>
        </>
      </Button>
    </>
  );
};

TwitterLogin.defaultProps = {
  text: "Connect",
  isSocialLoaded: true,
  iconSize: "16",
  type: "auth",
} as Partial<Props>;
