import { useMemo, useState } from "react";
import { Box } from "@mui/system";
import classnames from "classnames";
import { isMobile } from "react-device-detect";
import { useContextSelector } from "use-context-selector";
import { useSwitchNetwork, useDisconnect, useAccount } from "wagmi";
import { Trans } from "@lingui/macro";

import { Icon, Button } from "@components";
import { AppContext, AnalyticsContext } from "@context";
import { HelperService, LoggerService, pageName } from "@services";
import { accountService } from "@api";

import st from "./wallet-button.module.css";
import { amplitude } from "@analytics";

export const WalletButton = () => {
  const { disconnectAsync } = useDisconnect();
  const { address, connector } = useAccount();

  const [isWalletCopied, setIsWalletCopied] = useState<boolean>(false);

  const { isLoading: switchNetworkLoading } = useSwitchNetwork();
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );
  const userData = useContextSelector(
    AnalyticsContext,
    state => state.userData,
  );
  const isWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.isWalletPopupOpen,
  );
  const isWalletConnected = useContextSelector(
    AppContext,
    state => state.isWalletConnected,
  );
  const isWalletConnectLoading = useContextSelector(
    AppContext,
    state => state.isWalletConnectLoading,
  );
  const prevLocation = useContextSelector(
    AppContext,
    state => state.prevLocation,
  );
  const setAccountInfo = useContextSelector(
    AppContext,
    state => state.setAccountInfo,
  );
  const connectWallet = useContextSelector(
    AppContext,
    state => state.connectWallet,
  );
  const setIsWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsWalletPopupOpen,
  );
  const setIsWalletMobileConnectInit = useContextSelector(
    AppContext,
    state => state.setIsWalletMobileConnectInit,
  );
  const sendAnalyticsData = useContextSelector(
    AnalyticsContext,
    state => state.sendAnalyticsData,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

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

  const handleConnect = async () => {
    if (!connectWallet || !setIsWalletMobileConnectInit || !sendAnalyticsData) {
      return;
    }

    if (address) {
      await disconnectAsync();
    }

    if (isMobile) {
      const prevLocationValue = prevLocation ? prevLocation.current : null;

      amplitude.captureEvent({
        eventType: "Wallet Connect click - Init",
        eventOptions: {
          previous_page: prevLocation?.current || "unknown",
          current_page: location.pathname,
          is_wallet_connected: Boolean(isWalletConnected),
          is_logined: Boolean(accountInfo?.connected),
          campaign_source: sourceInfo?.campaign_source || "unknown",
          campaign_name: sourceInfo?.campaign_name || "unknown",
          campaign_creative: sourceInfo?.campaign_creative || "unknown",
          user_creation_time: accountInfo?.investorCreatingTime || "unknown",
          active_quests: accountInfo?.activeQuests || 0,
        },
        userId: accountInfo?.analytics_id,
      });

      sendAnalyticsData({
        ...userData,
        type: "Wallet Connect click - Init",
        walletConnected: Boolean(address),
        walletAddress: address,
        walletType: connector?.name,
        walletVerifyed: Boolean(isWalletConnected),
        currentPageName: pageName(location.pathname),
        previousPage: pageName(prevLocationValue),
      });

      connectWallet(null, "WalletConnect");

      return;
    }

    if (setIsWalletPopupOpen) {
      setIsWalletPopupOpen({ status: true, chainId: null });
    }
  };

  const handleCopy = () => {
    if (accountInfo?.wallet) {
      setIsWalletCopied(true);
      navigator.clipboard.writeText(accountInfo.wallet);

      setTimeout(() => {
        setIsWalletCopied(false);
      }, 1500);
    }
  };

  const handleDisconnect = async () => {
    if (!disconnectAsync || !setAccountInfo || !accountInfo) {
      return;
    }

    try {
      await accountService.putInvestor({
        wallet: "",
      });

      setAccountInfo({
        ...accountInfo,
        wallet: "",
      });

      await disconnectAsync();
    } catch (error: any) {
      LoggerService.error("Error during delete wallet", error);
    }
  };

  const shortAddress = useMemo(() => {
    if (accountInfo?.wallet) {
      return HelperService.getShortAddress(
        accountInfo.wallet,
        4,
      ).toLocaleLowerCase();
    }

    return "";
  }, [accountInfo]);

  const walletLogo = useMemo(() => {
    if (connector?.name && connector.name === "MetaMask") {
      return "metamask-logo";
    }

    if (connector?.name && connector.name === "WalletConnect") {
      return "wallet-connect";
    }

    return "";
  }, [connector]);

  return (
    <section
      className={classnames(st.content, { [st.connect]: !accountInfo?.wallet })}
    >
      {isWalletConnected && accountInfo?.wallet ? (
        <>
          <div className={st.info}>
            <Box className={st.icon}>
              <Icon name={walletLogo} size="32" />
            </Box>

            <p className={classnames(st.text, "c-font-20-24 c-font-color")}>
              {shortAddress}
            </p>

            <Button
              className={st["info-btn"]}
              type="button"
              style="icon"
              disabled={shortAddress === ""}
              onClick={handleCopy}
            >
              <Icon
                style={{
                  color: !isWalletCopied ? "#fafafa" : "#87f696",
                }}
                name={!isWalletCopied ? "account-copy" : "check-mark"}
                size="24"
              />
            </Button>
          </div>

          <button className={st.button} onClick={handleDisconnect}>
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
