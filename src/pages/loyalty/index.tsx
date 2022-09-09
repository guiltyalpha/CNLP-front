import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import classnames from "classnames";
import { Box } from "@mui/material";

import { IEvent } from "@models";
import { LoggerService } from "@services";
import { Loader } from "@components";
import { ApiContext, AppContext } from "@context";

import { ActiveProjects } from "./components/active-projects";
import { LoyaltyProjects } from "./components/loyalty-projects";
import { PreviousProjects } from "./components/previous-projects";

import st from "./loyalty-event.module.css";

export const Loyalty = () => {
  const componentMounted = useRef(true);

  const getLoyaltyData = useContextSelector(ApiContext, state => state.getLoyaltyData);

  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [eventData, setEventData] = useState<IEvent | null>(null);

  const getLoyalty = async () => {
    if(!getLoyaltyData) {
      return;
    }

    setIsLoaded(false);

    try {
      const { data: eventData } = await getLoyaltyData();
      console.log("loyalty data: ", eventData);

      // if(!eventData.description) {
      //   navigate("/404");
      // }

      // if (componentMounted.current) {
      //   setEventData(eventData);
      // }
    } catch (error: any) {
      LoggerService.error("Error during event response", error);
      // navigate("/404");
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    if(isWalletConnected) {
      getLoyalty();
    }
  }, [isWalletConnected]);

  useEffect(() => {
    return () => {
      componentMounted.current = false;
    };
  }, []);

  return !isLoaded ? (
    <Loader />
  ) : (
    <>
      <Box
        component="section"
        className={ classnames(st.wrapper, "c-wrap") }
        mt={ 5 }
        mb={ 5 }
      >
        {/* <Box mb={ 5 }>
          <ActiveProjects />
        </Box> */}

        <Box mb={ 5 }>
          <LoyaltyProjects />
        </Box>

        <PreviousProjects />
      </Box>
    </>
  );
};
