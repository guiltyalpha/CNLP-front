import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation, Navigate, } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { AppContext } from "@context";
import { Loader } from "@components";

import { AlphaguiltyIncome } from "./components/alphaguilty-income";
import { AlphaLoyaltyIncome } from "./components/alphaloyalty-income";
import { ReferralIncome } from "./components/referral-income-month";
import { AvailableReferralIncome } from "./components/available-referral-income";
import { MonthlyReferralVolume } from "./components/monthly-referral-volume";
import { MonthlyGroupVolume } from "./components/monthly-group-volume";
import { AccountBar } from "./components/account-bar";

import st from "./account.module.css";

export const Account = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const accountInfo = useContextSelector(AppContext, state => state.accountInfo);
  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);
  const [activeState, setActiveState] = useState<string>("Main Activity");

  useEffect(() => {
    return () => {
      componentMounted.current = false;

      if(prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

  if(!accountInfo?.username) {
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
            >Main Activity</Box>

            <Box className={ st.sticky }>
              <AccountBar
                activeState={ activeState }
                setActiveState={ setActiveState }
              />
            </Box>

            <Box className={ st.blocks }>
              <Box mb={ { xs: 1.5, md: 0 } } className={ st.left }>
                <AlphaguiltyIncome />

                <AlphaLoyaltyIncome />

                <ReferralIncome />
              </Box>

              <div className={ st.right }>
                <AvailableReferralIncome />

                <MonthlyReferralVolume />

                <MonthlyGroupVolume />
              </div>
            </Box>
          </>
        ) }
      </Box>
    </div>
  );
};
