import { useMemo } from "react";
import classnames from "classnames";
import { Box } from "@mui/material";
import { useContextSelector } from "use-context-selector";
import { Trans } from "@lingui/macro";

import { Icon, Modal, Button } from "@components";
import { AppContext } from "@context";
import { HelperService } from "@services";

import st from "./restriction-for-wallet.module.css";

export const RestrictionForWalletPopup = () => {
  const isRestrictionForWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.isRestrictionForWalletPopupOpen,
  );
  const setIsRestrictionForWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsRestrictionForWalletPopupOpen,
  );

  const walletLogo = useMemo(() => {
    if (
      isRestrictionForWalletPopupOpen?.type &&
      isRestrictionForWalletPopupOpen.type === "MetaMask"
    ) {
      return "metamask-logo";
    }

    if (
      isRestrictionForWalletPopupOpen?.type &&
      isRestrictionForWalletPopupOpen.type === "WalletConnect"
    ) {
      return "wallet-connect";
    }

    return "";
  }, [isRestrictionForWalletPopupOpen]);

  const shortAddress = useMemo(() => {
    if (
      isRestrictionForWalletPopupOpen &&
      isRestrictionForWalletPopupOpen.address
    ) {
      return HelperService.getShortAddress(
        isRestrictionForWalletPopupOpen.address,
        4,
      ).toLocaleLowerCase();
    }

    return "";
  }, [isRestrictionForWalletPopupOpen]);

  return (
    <>
      {isRestrictionForWalletPopupOpen &&
        isRestrictionForWalletPopupOpen.open && (
          <Modal
            isOpen={true}
            handleClose={() => {
              if (setIsRestrictionForWalletPopupOpen) {
                setIsRestrictionForWalletPopupOpen(null);
              }
            }}
          >
            <section className={st.wrapper}>
              <header className={st.header}>
                <Box
                  className={classnames(
                    st.title,
                    "c-font-24-26 c-fw-500 c-font-color",
                  )}
                  component="p"
                >
                  <Trans>Restriction for connection</Trans>
                </Box>

                <Button
                  className="c-font-color"
                  style="icon"
                  type="button"
                  onClick={() => {
                    if (setIsRestrictionForWalletPopupOpen) {
                      setIsRestrictionForWalletPopupOpen(null);
                    }
                  }}
                >
                  <Icon name="menu-close" size="24" />
                </Button>
              </header>

              <div className={st.content}>
                <Box className={st.soc} mb={3}>
                  <Icon name={walletLogo} size="24" />

                  <Box
                    className="c-font-16-22 c-fw-500 c-font-color"
                    component="p"
                    ml={1.25}
                  >
                    {shortAddress}
                  </Box>
                </Box>

                <Box className="c-font-16-22 c-font-color" component="p" mb={3}>
                  <Trans>
                    This wallet is already used in another account on Platform.
                    Please disconnect it first, to use it here.
                  </Trans>
                </Box>

                <footer className={st.footer}>
                  <Button
                    className={classnames(st.butt, "c-font-color")}
                    style="colorfull"
                    size="medium"
                    type="button"
                    onClick={() => {
                      if (setIsRestrictionForWalletPopupOpen) {
                        setIsRestrictionForWalletPopupOpen(null);
                      }
                    }}
                  >
                    <Box className="c-font-16-20 c-fw-500">OK</Box>
                  </Button>
                </footer>
              </div>
            </section>
          </Modal>
        )}
    </>
  );
};
