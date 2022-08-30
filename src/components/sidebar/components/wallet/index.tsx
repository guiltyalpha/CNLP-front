import { useMemo } from "react";
import { isMobile } from "react-device-detect";
import { useDispatch } from "react-redux";
import { Box } from "@mui/material";
import classnames from "classnames";
import { useConnect, useAccount, useDisconnect } from "wagmi";

import { updateWalletPopupOpen } from "@store/reducers";
import { HelperService } from "@services";
import { Button, Icon } from "@components";

import st from "./wallet.module.css";

export const Wallet = () => {
  const dispatch = useDispatch();

  const { address, isConnected } = useAccount();
  const { connect, connectors, isLoading: connectIsLoading } = useConnect();
  const { disconnect } = useDisconnect();

  const shortAddress = useMemo(() => {
    if(!address) {
      return;
    }

    return HelperService.getShortAddress(address);
  }, [address]);

  const handleConnect = () => {
    if(isMobile) {
      return;
    }

    if(window && !window.ethereum) {
      //@ts-ignore
      if(!window.r) {
        window.open("https://metamask.io/download/", "_blank")?.focus();

        //@ts-ignore
        window.r = true;

        return;
      } else {
        location.reload();

        return;
      }
    }

    connect({ connector: connectors[0] });
    // if(isMobile) {
    //   connect({ connector: connectors[1] });
    // } else {
    //   dispatch(updateWalletPopupOpen({ status: true, chainId: null }));
    // }
  };

  const handleDisconnect = () => {
    disconnect();
  };

  return (
    <>
      { isMobile && (
        <section className={ st.wrapper }>
          { isConnected ? (
            <section className={ st.menu }>
              <Box className={ classnames(st.item, st["item-wallet-wrapper"], "c-font-16-22") }>
                <Icon
                  name="wallet"
                  size="20"
                />

                <Box
                  className={  st["item-wallet"] }
                  component="p"
                  ml={ 1 }
                >
                  My Wallet <Box component="span" ml={ "auto" }>{ shortAddress }</Box>
                </Box>
              </Box>

              <Box
                className={ classnames(st.item, "c-font-16-22") }
                onClick={ handleDisconnect }
              >
                <Icon
                  name="exit"
                  size="20"
                />

                <Box ml={ 1 }>Disconnect</Box>
              </Box>
            </section>
          ) : (
            <Button
              className={ st.button }
              style="primary"
              size="small"
              loading={ connectIsLoading }
              disabled={ connectIsLoading }
              onClick={ handleConnect }
            >
              Connect Wallet
            </Button>
          ) }
        </section>
      ) }
    </>
  );
};
