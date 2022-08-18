import { useEffect, useState, useRef } from "react";
import { Navigate, useParams } from "react-router-dom";

import { ShortenerService } from "@services";
import { Loader } from "@components";

export const Shortener = () => {
  const componentMounted = useRef(true);

  const { param } = useParams();
  const [redirectUrl, setRedirectUrl] = useState<string>("");
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const getShortenerInfo = async () => {
    if(!param) {
      return;
    }

    try {
      const regex = new RegExp(/^https?:\/\//m);
      const data = await ShortenerService.getShortenerData(param);

      if(data && data.redirectUrl && regex.test(`${ data.redirectUrl }`)) {
        window.location.replace(`${ data.redirectUrl }`);
      } else {
        if (componentMounted.current) {
          setRedirectUrl("404");
        }
      }
    } catch (error) {
      if (componentMounted.current) {
        setRedirectUrl("404");
      }
    } finally {
      if (componentMounted.current) {
        setIsLoaded(true);
      }
    }
  };

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    getShortenerInfo();

    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      { !isLoaded ? <Loader /> : ( redirectUrl === "404" && <Navigate to="/404" />) }
    </>
  );
};
