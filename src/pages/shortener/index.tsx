import { useEffect, useState, useRef } from "react";
import { Navigate, useParams } from "react-router-dom";
import { useContextSelector } from "use-context-selector";

import { Loader } from "@components";
import { ApiContext } from "@context";

export const Shortener = () => {
  const componentMounted = useRef(true);

  const getShortenerData = useContextSelector(ApiContext, state => state.getShortenerData);

  const { param } = useParams();
  const [redirectUrl, setRedirectUrl] = useState<string>("");
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const getShortenerInfo = async () => {
    if(!param || !getShortenerData) {
      return;
    }

    try {
      const regex = new RegExp(/^https?:\/\//m);
      const { data } = await getShortenerData(param);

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
