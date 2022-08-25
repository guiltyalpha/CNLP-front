import { useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { isMobile } from "react-device-detect";
import { Box } from "@mui/material";
import classnames from "classnames";

import { HelperService } from "@services";
import { WalletContext } from "@context";
import { Button, Icon } from "@components";

import st from "./wallet.module.css";

export const Wallet = () => {
  const isWalletLoading = useContextSelector(WalletContext, state => state.isWalletLoading);
  const isWalletConnected = useContextSelector(WalletContext, state => state.isWalletConnected);
  const address = useContextSelector(WalletContext, state => state.address);

  const connectWallet = useContextSelector(WalletContext, state => state.connectWallet);
  const disconnectWallet = useContextSelector(WalletContext, state => state.disconnectWallet);

  const shortAddress = useMemo(() => {
    if(!address) {
      return;
    }

    return HelperService.getShortAddress(address);
  }, [address]);

  const handleConnect = () => {
    if(connectWallet) {
      connectWallet();
    }
  };

  const handleDisconnect = () => {
    if(disconnectWallet) {
      disconnectWallet();
    }
  };

  return (
    <>
      { isMobile && (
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
              loading={ isWalletLoading }
              disabled={ isWalletLoading }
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
