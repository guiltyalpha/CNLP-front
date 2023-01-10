import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, Navigate } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { AppContext } from "@context";
import { Loader } from "@components";
import { IInvestorStatistic } from "@models";
import { LoggerService } from "@services";
import { accountService } from "@api";

import { AccountBar } from "./components/account-bar";
import { MainActivity } from "./components/main-activity";
import { Settings } from "./components/settings";
import { Banner } from "./components/bunner";

import st from "./account.module.css";

export const Account = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);
  const [investorStatistic, setInvestorStatistic] = useState<IInvestorStatistic | null>(null);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [isBunnerClosed, setIsBunnerClosed] = useState<boolean>(false);
  const [activeState, setActiveState] = useState<"Main Activity" | "Settings">("Main Activity");

  // const getAccountInfo = async () => {
  const getAccountInfo = () => {
    try {
      // const data = await accountService.getInvestorStatistics();

      // console.log(data);
    } catch (error) {
      LoggerService.error("Error during fetch data", error);
    } finally {
      setIsLoaded(true);
    }
  };

  useEffect(() => {
    getAccountInfo();

    return () => {
      componentMounted.current = false;

      if(prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  if(!accountInfo?.connected) {
    return (
      <div className="background-other">
        <Navigate to="/login" />
      </div>
    );
  }

  return (
    <div className="background-other">
      <Helmet>
        <title>Account</title>
      </Helmet>

      { !accountInfo?.referralCode && !isBunnerClosed && (
        <Banner
          setIsBunnerClosed={ setIsBunnerClosed }
          setActiveState={ setActiveState }
        />
      ) }

      <Box
        className={ classnames(st.container) }
        mt={ 5 }
        mb={ 5 }
      >
        { !isLoaded ? (
          <Loader />
        ) : (
          <>
            <Box
              className={ classnames(st.header, "c-font-20-24 c-sm-font-32-38 c-fw-500 c-font-color") }
              component="h3"
              mb={ { md: 3 } }
            >{ activeState }</Box>

            <Box className={ st.sticky }>
              <AccountBar
                activeState={ activeState }
                setActiveState={ setActiveState }
              />
            </Box>

            <Box className={ st.blocks }>
              { activeState === "Main Activity" && <MainActivity investorStatistic={ investorStatistic } /> }

              { activeState === "Settings" && <Settings /> }
            </Box>
          </>
        ) }
      </Box>
    </div>
  );
};
