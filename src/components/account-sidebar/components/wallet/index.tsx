import { useMemo } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { isMobile } from "react-device-detect";
import { useContextSelector } from "use-context-selector";
import { useSwitchNetwork } from "wagmi";
import { Trans } from "@lingui/macro";

import { Icon, Button } from "@components";
import { AppContext } from "@context";

import st from "./wallet.module.css";

export const Wallet = () => {
  const { isLoading: switchNetworkLoading } = useSwitchNetwork();
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const isWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.isWalletPopupOpen,
  );
  const isWalletConnectLoading = useContextSelector(
    AppContext,
    state => state.isWalletConnectLoading,
  );
  const connectWallet = useContextSelector(
    AppContext,
    state => state.connectWallet,
  );
  const setIsWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsWalletPopupOpen,
  );

  const isLoading = useMemo(() => {
    if (switchNetworkLoading) {
      return true;
    }

    if (isWalletPopupOpen?.status) {
      return true;
    }

    if (isWalletConnectLoading) {
      return true;
    }

    return false;
  }, [switchNetworkLoading, isWalletPopupOpen, isWalletConnectLoading]);

  const handleConnect = () => {
    if (!connectWallet) {
      return;
    }

    if (isMobile) {
      connectWallet(null, "WalletConnect");

      return;
    }

    if (setIsWalletPopupOpen) {
      setIsWalletPopupOpen({ status: true, chainId: null });
    }
  };

  return (
    <section
      className={classnames(st.content, { [st.connect]: !accountInfo?.wallet })}
    >
      {accountInfo?.wallet ? (
        <>
          <div className={st.info}>
            <Box className={st.icon}>
              <Icon name="metamask-logo" size="32" />
            </Box>

            <p className={classnames(st.text, "c-font-20-24 c-font-color")}>
              0x12...7890
            </p>

            <button className={st["info-btn"]}>
              <Icon name="account-copy" size="24" />
            </button>
          </div>

          <button className={st.button}>
            <Icon name="account-disconnect-wallet" size="24" />

            <Box
              className="c-font-16-22 c-fw-500"
              component="span"
              mt={0.5}
              ml={1.25}
            >
              <Trans>Disconnect Wallet</Trans>
            </Box>
          </button>
        </>
      ) : (
        <Button
          className={classnames(st.button, {
            [st.connect]: !accountInfo?.wallet,
          })}
          style="task"
          size="medium"
          type="button"
          loading={isLoading}
          disabled={isLoading}
          onClick={handleConnect}
        >
          <>
            <Icon name="wallet" size="24" />

            <Box
              className="c-font-16-22 c-fw-500"
              component="span"
              mt={0.5}
              ml={1.25}
            >
              <Trans>Connect Wallet</Trans>
            </Box>
          </>
        </Button>
      )}
    </section>
  );
};
