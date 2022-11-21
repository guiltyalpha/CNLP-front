import { useMemo } from "react";
import { isMobile } from "react-device-detect";
import { Box } from "@mui/material";
import classnames from "classnames";
import { useContextSelector } from "use-context-selector";
import { useSwitchNetwork, useAccount } from "wagmi";

import { HelperService } from "@services";
import { AppContext } from "@context";
import { Button, Icon } from "@components";

import st from "./wallet.module.css";

export const Wallet = () => {
  const { address } = useAccount();
  const { isLoading: switchNetworkLoading } = useSwitchNetwork();

  const isWalletPopupOpen = useContextSelector(AppContext, state => state.isWalletPopupOpen);
  const isWalletConnected = useContextSelector(AppContext, state => state.isWalletConnected);
  const isWalletConnectLoading = useContextSelector(AppContext, state => state.isWalletConnectLoading);
  const isWalletHasSignMessage = useContextSelector(AppContext, state => state.isWalletHasSignMessage);

  const connectWallet = useContextSelector(AppContext, state => state.connectWallet);
  const auth = useContextSelector(AppContext, state => state.auth);
  const disconnectWallet = useContextSelector(AppContext, state => state.disconnectWallet);
  const setIsWalletPopupOpen = useContextSelector(AppContext, state => state.setIsWalletPopupOpen);

  const shortAddress = useMemo(() => {
    if(!address) {
      return;
    }

    return HelperService.getShortAddress(address, 6);
  }, [address]);

  const isLoading = useMemo(() => {
    if(switchNetworkLoading) {
      return true;
    }

    if(isWalletPopupOpen?.status) {
      return true;
    }

    if(isWalletConnectLoading) {
      return true;
    }

    return false;
  }, [switchNetworkLoading, isWalletPopupOpen, isWalletConnectLoading]);

  const handleConnect = () => {
    if(!connectWallet || !auth) {
      return;
    }

    if(isWalletHasSignMessage) {
      auth();

      return;
    }

    if(isMobile) {
      connectWallet(null, "WalletConnect");

      return;
    }

    if(setIsWalletPopupOpen) {
      setIsWalletPopupOpen({ status: true, chainId: null });
    }
  };

  const handleDisconnect = () => {
    if(disconnectWallet) {
      disconnectWallet();
    }
  };

  return (
    <>
      <section className={ st.wrapper }>
        { isWalletConnected ? (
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
            loading={ isLoading }
            disabled={ isLoading }
            onClick={ handleConnect }
          >
            { isWalletHasSignMessage ? "Verify Wallet" : "Connect Wallet" }
          </Button>
        ) }
      </section>
    </>
  );
};
