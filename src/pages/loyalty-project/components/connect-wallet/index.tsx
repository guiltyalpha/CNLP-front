import { useMemo } from "react";
import classnames from "classnames";
import { Link } from "react-router-dom";
import { useSwitchNetwork } from "wagmi";
import { useContextSelector } from "use-context-selector";
import { isMobile } from "react-device-detect";
import { Box } from "@mui/material";

import { Button } from "@components";
import { AppContext } from "@context";

import st from "./connect-wallet.module.css";

type Props = {
  title: string
}

export const ConnectWallet = ({
  title
}: Props) => {
  const { isLoading: switchNetworkLoading } = useSwitchNetwork();

  const isWalletPopupOpen = useContextSelector(AppContext, state => state.isWalletPopupOpen);
  const isWalletConnectLoading = useContextSelector(AppContext, state => state.isWalletConnectLoading);
  const isWalletHasSignMessage = useContextSelector(AppContext, state => state.isWalletHasSignMessage);

  const connectWallet = useContextSelector(AppContext, state => state.connectWallet);
  const auth = useContextSelector(AppContext, state => state.auth);
  const setIsWalletPopupOpen = useContextSelector(AppContext, state => state.setIsWalletPopupOpen);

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

  return (
    <section className={ st.wrapper }>
      { title && (
        <Box
          component="p"
          className="c-font-16-22 c-font-color"
          mb={ 2 }
        >{ title }</Box>
      ) }

      <Button
        style="primary"
        size="medium"
        loading={ isLoading }
        disabled={ isLoading }
        onClick={ handleConnect }
      >
        { isWalletHasSignMessage ? "Verify Wallet" : "Login via Wallet" }
      </Button>

      <Box
        component="p"
        className={ classnames(st.text, "c-font-12-16") }
        mt={ 2 }
      >By login via wallet, you agree to the <Link to="/terms-and-condition" className={ classnames(st.link, "c-font-12-16") }>Terms of Service</Link> and <Link to="/privacy-policy" className={ classnames(st.link, "c-font-12-16") }>Privacy Policy</Link>.</Box>
    </section>
  );
};
