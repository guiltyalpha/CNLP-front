import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { IEvent } from "@models";
import { LoggerService } from "@services";
import { Loader } from "@components";
import { ApiContext } from "@context";

import { Header } from "./components/header";
import { Footer } from "./components/footer";

import st from "./loyalty-event.module.css";

export const OldLoyalty = () => {
  const componentMounted = useRef(true);
  const navigate = useNavigate();

  const getLoyaltyEventData = useContextSelector(ApiContext, state => state.getLoyaltyEventData);

  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [eventData, setEventData] = useState<IEvent | null>(null);

  const getLoyaltyEvent = async () => {
    if(!getLoyaltyEventData) {
      return;
    }

    setIsLoaded(false);

    try {
      const { data: eventData } = await getLoyaltyEventData();
      if(!eventData.description) {
        navigate("/404");
      }

      if (componentMounted.current) {
        setEventData(eventData);
      }
    } catch (error: any) {
      LoggerService.error("Error during event response", error);
      navigate("/404");
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises
    getLoyaltyEvent();

    return () => {
      componentMounted.current = false;
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>AlphaLoyalty</title>
      </Helmet>

      { !isLoaded ? (
        <Loader />
      ) : (
        <>
          <Box
            className={ classnames(st.container) }
            sx={ { flexDirection: "column" } }
            mt={ 5 }
          >
            { eventData && (
              <>
                <div className="c-wrap-2">
                  <Header eventData={ eventData }/>
                </div>

                <Box
                  className="c-wrap-2"
                  mt={ { xs: 2 } }
                >
                  <Footer eventData={ eventData }/>
                </Box>
              </>
            ) }
          </Box>
        </>
      ) }
    </>
  );
};
