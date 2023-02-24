import { useMemo, useState } from "react";
import classNames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";
import { useDisconnect, useAccount } from "wagmi";

import { Icon, Modal } from "@components";
import { AppContext } from "@context";

import st from "./wallets-popup.module.css";

export const WalletsPopup = () => {
  const [isInstallClicked, setIsInstallClicked] = useState<boolean>(false);
  const { address } = useAccount();
  const { disconnectAsync } = useDisconnect();

  const connectWallet = useContextSelector(
    AppContext,
    state => state.connectWallet,
  );
  const isWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.isWalletPopupOpen,
  );
  const setIsWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsWalletPopupOpen,
  );

  const isMetamaskInstalled = useMemo(() => {
    return window && window.ethereum;
  }, []);

  return (
    <>
      {isWalletPopupOpen && isWalletPopupOpen.status && (
        <Modal
          isOpen={true}
          handleClose={() => {
            if (setIsWalletPopupOpen) {
              setIsWalletPopupOpen({ status: false, chainId: null });
            }
          }}
        >
          <section className={st.wrapper}>
            <Box
              className={st.button}
              onClick={async () => {
                if (!isMetamaskInstalled) {
                  if (!isInstallClicked) {
                    window
                      .open("https://metamask.io/download/", "_blank")
                      ?.focus();
                    setIsInstallClicked(true);
                  } else {
                    location.reload();
                  }

                  return;
                }

                if (!connectWallet) {
                  return;
                }

                if (address) {
                  await disconnectAsync();
                }

                if (isWalletPopupOpen.chainId) {
                  connectWallet(isWalletPopupOpen.chainId, "Metamask");
                } else {
                  connectWallet(null, "Metamask");
                }

                if (setIsWalletPopupOpen) {
                  setIsWalletPopupOpen({ status: false, chainId: null });
                }
              }}
            >
              <Icon name="metamask-logo" size="55" />

              <p className={classNames(st.title, "c-fw-700 c-font-24-31")}>
                MetaMask
              </p>
              <p
                className={classNames(st["sub-title"], "c-fw-500 c-font-16-22")}
              >
                {isMetamaskInstalled ? (
                  <Trans>Connect to your MetaMask wallet</Trans>
                ) : !isInstallClicked ? (
                  <Trans>Install Metamask</Trans>
                ) : (
                  <Trans>Reload Page</Trans>
                )}
              </p>
            </Box>

            <Box
              className={st.button}
              onClick={async () => {
                if (!connectWallet) {
                  return;
                }

                if (address) {
                  await disconnectAsync();
                }

                if (isWalletPopupOpen.chainId) {
                  connectWallet(isWalletPopupOpen.chainId, "WalletConnect");
                } else {
                  connectWallet(null, "WalletConnect");
                }

                if (setIsWalletPopupOpen) {
                  setIsWalletPopupOpen({ status: false, chainId: null });
                }
              }}
            >
              <Icon name="wallet-connect" size="45" />

              <Box
                component="p"
                className={classNames(st.title, "c-fw-700 c-font-24-31")}
                mt={0.4}
              >
                WalletConnect
              </Box>
              <p
                className={classNames(st["sub-title"], "c-fw-500 c-font-16-22")}
              >
                <Trans>Scan with WalletConnect to connect</Trans>
              </p>
            </Box>
          </section>
        </Modal>
      )}
    </>
  );
};
