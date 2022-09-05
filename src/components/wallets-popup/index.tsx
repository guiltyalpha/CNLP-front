import { useEffect, useMemo, useState } from "react";
import classNames from "classnames";
import { Box } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { useConnect, useSignMessage, useAccount } from "wagmi";

import { RootState } from "@store";
import { updateWalletPopupOpen } from "@store/reducers";
import { Icon, Modal } from "@components";

import st from "./wallets-popup.module.css";

export const WalletsPopup = () => {
  const dispatch = useDispatch();
  const app = useSelector((state: RootState) => state.app);
  const [isInstallClicked, setIsInstallClicked] = useState<boolean>(false);

  // const { isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  // const { signMessageAsync } = useSignMessage();

  const isMetamaskInstalled = useMemo(() => {
    return window && window.ethereum;
  }, []);

  const connectMetamask = () => {
    if(!isMetamaskInstalled) {
      if(!isInstallClicked) {
        window.open("https://metamask.io/download/", "_blank")?.focus();
        setIsInstallClicked(true);
      } else {
        location.reload();
      }

      return;
    }

    if(app.isWalletPopupOpen.chainId) {
      connect({ connector: connectors[0], chainId: app.isWalletPopupOpen.chainId });
    } else {
      connect({ connector: connectors[0] });
    }

    dispatch(updateWalletPopupOpen({ status: false, chainId: null }));
  };

  const connectWalletConnect = () => {
    if(app.isWalletPopupOpen.chainId) {
      connect({ connector: connectors[1], chainId: app.isWalletPopupOpen.chainId });
    } else {
      connect({ connector: connectors[1] });
    }

    dispatch(updateWalletPopupOpen({ status: false, chainId: null }));
  };

  // const authorizeUser = async () => {
  //   const data = await signMessageAsync({ message: "Hello" });
  //   console.log("data: ", data);
  // };

  // useEffect(() => {
  //   if(isConnected) {
  //     authorizeUser();
  //   }
  // }, [isConnected]);

  return (
    <>
      { app.isWalletPopupOpen && app.isWalletPopupOpen.status && (
        <Modal
          isOpen={ true }
          isCloseIcon={ false }
          handleClose={ () => dispatch(updateWalletPopupOpen({ status: false, chainId: null })) }
        >
          <section
            className={ st.wrapper }>

            <Box
              className={ classNames( st.button, "c-user-select-none") }
              onClick={ connectMetamask }
            >
              <Icon name="metamask-logo" size="55"/>

              <p className={ classNames( st.title, "c-fw-700 c-font-24-31" ) }>MetaMask</p>
              <p className={ classNames( st["sub-title"], "c-fw-500 c-font-16-22" ) }>
                { isMetamaskInstalled ? "Connect to your MetaMask wallet" : !isInstallClicked ? "Install Metamask" : "Reload Page" }
              </p>
            </Box>

            <Box
              className={ classNames( st.button, "c-user-select-none") }
              onClick={ connectWalletConnect }
            >
              <Icon name="wallet-connect" size="45"/>

              <Box
                component="p"
                className={ classNames( st.title, "c-fw-700 c-font-24-31" ) }
                mt={ .4 }
              >WalletConnect</Box>
              <p className={ classNames( st["sub-title"], "c-fw-500 c-font-16-22" ) }>Scan with WalletConnect to connect</p>
            </Box>
          </section>
        </Modal>
      ) }
    </>
  );
};
