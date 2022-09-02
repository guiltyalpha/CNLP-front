import classnames from "classnames";
import { Box } from "@mui/material";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
import { useConnect, useAccount } from "wagmi";

import { updateWalletPopupOpen } from "@store/reducers";
import { InfoCard } from "@components";

import { ActiveProjects } from "./components/active-projects";
import { LoyaltyProjects } from "./components/loyalty-projects";
import { PreviousProjects } from "./components/previous-projects";

import st from "./loyalty-event.module.css";

export const Loyalty = () => {
  const dispatch = useDispatch();

  const { isConnected } = useAccount();
  const { connect, connectors, isLoading: connectIsLoading } = useConnect();

  const connectWallet = () => {
    if(isMobile) {
      connect({ connector: connectors[1] });
    } else {
      dispatch(updateWalletPopupOpen({ status: true, chainId: null }));
    }
  };

  return (
    <>
      { isConnected ? (
        <Box
          component="section"
          className={ classnames(st.wrapper, "c-wrap") }
          mt={ 5 }
          mb={ 5 }
        >
          {/* <Box mb={ 5 }>
            <ActiveProjects />
          </Box> */}

          {/* <Box mb={ 5 }> */}
          <LoyaltyProjects />
          {/* </Box> */}

          {/* <PreviousProjects /> */}
        </Box>
      ) : (
        <InfoCard
          title="Please, connect wallet"
          subTitle="Connect your wallet and start participating in sales"
          actionName="Connect Wallet"
          loading={ connectIsLoading }
          onClick={ connectWallet }
        />
      ) }
    </>
  );
};
