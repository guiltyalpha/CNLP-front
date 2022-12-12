import { useEffect, useState, useRef } from "react";
import { useContextSelector } from "use-context-selector";
import { useLocation } from "react-router-dom";
import classnames from "classnames";
import { Box } from "@mui/material";
import { Helmet } from "react-helmet";

import { AppContext } from "@context";
import { Loader } from "@components";

import { AlphaguiltyIncome } from "./components/alphaguilty-income";
import { AlphaLoyaltyIncome } from "./components/alphaloyalty-income";
import { ReferralIncome } from "./components/referral-income-month";

import st from "./account.module.css";

export const Account = () => {
  const componentMounted = useRef(true);
  const location = useLocation();

  const prevLocation = useContextSelector(AppContext, state => state.prevLocation);

  const [isLoaded, setIsLoaded] = useState<boolean>(true);

  useEffect(() => {
    return () => {
      componentMounted.current = false;

      if(prevLocation) {
        prevLocation.current = location.pathname;
      }
    };
  }, []);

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
              <div>Sticky</div>
            </Box>

            <Box className={ st.blocks }>
              <AlphaguiltyIncome />

              <AlphaLoyaltyIncome />

              <ReferralIncome />
            </Box>
          </>
        ) }
      </Box>
    </div>
  );
};
