import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import classnames from "classnames";
import { useSwitchNetwork, useAccount, useDisconnect } from "wagmi";
import { useContextSelector } from "use-context-selector";
import { isMobile } from "react-device-detect";
import { Trans } from "@lingui/macro";

import { HelperService, pageName } from "@services";
import { Button, Icon, Menu } from "@components";
import { AppContext, AnalyticsContext } from "@context";

import st from "./wallet.module.css";
import { amplitude } from "@analytics";

export const Wallet = () => {
  const { address, connector } = useAccount();
  const { disconnectAsync } = useDisconnect();
  const { isLoading: switchNetworkLoading } = useSwitchNetwork();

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
  const accountInfo = useContextSelector(
    AppContext,
    state => state.accountInfo,
  );

  const connectWallet = useContextSelector(
    AppContext,
    state => state.connectWallet,
  );
  const disconnectAccount = useContextSelector(
    AppContext,
    state => state.disconnectAccount,
  );
  const setIsWalletPopupOpen = useContextSelector(
    AppContext,
    state => state.setIsWalletPopupOpen,
  );
  const sendAnalyticsData = useContextSelector(
    AnalyticsContext,
    state => state.sendAnalyticsData,
  );
  const sourceInfo = useContextSelector(AppContext, state => state.sourceInfo);

  const shortAddress = useMemo(() => {
    if (!address) {
      return;
    }

    return HelperService.getShortAddress(address, 6);
  }, [address]);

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

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleConnect = async () => {
    if (!connectWallet || !sendAnalyticsData) {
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

  const handleDisconnect = () => {
    if (disconnectAccount) {
      disconnectAccount();
    }

    handleClose();
  };

  const menuItems = [
    {
      id: 1,
      disabled: true,
      style: { opacity: 1 },
      render: () => (
        <>
          <Box className="c-flex-items-center c-font-16-22" mr={5}>
            <Icon name="wallet" size="20" />

            <Box ml={1}>
              <Trans>My Wallet</Trans>
            </Box>
          </Box>

          {shortAddress && <Box>{shortAddress}</Box>}
        </>
      ),
    },
    {
      id: 2,
      render: () => (
        <>
          <Box
            className={classnames(
              st.disconnect,
              "c-flex-items-center c-font-16-22",
            )}
            onClick={handleDisconnect}
          >
            <Icon name="exit" size="20" />

            <Box ml={1}>
              <Trans>Disconnect</Trans>
            </Box>
          </Box>
        </>
      ),
    },
  ];

  return (
    <>
      <Button
        style={isWalletConnected ? "outlined" : "primary"}
        size="small"
        loading={isLoading}
        disabled={isLoading}
        onClick={isWalletConnected ? handleClick : handleConnect}
      >
        {isWalletConnected ? (
          <Box className="c-flex-items-center">
            {shortAddress && (
              <Box className="c-font-16-20" mr={2}>
                {shortAddress}
              </Box>
            )}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
              mx={-0.5}
              my={-0.6}
              style={{ transform: anchorEl ? "rotate(180deg)" : undefined }}
            >
              <Icon name="menu-select" size="24" />
            </Box>
          </Box>
        ) : (
          <span>
            <Trans>Connect Wallet</Trans>
          </span>
        )}
      </Button>

      {isWalletConnected && (
        <Menu
          anchorEl={anchorEl}
          items={menuItems}
          open={!!anchorEl}
          handleClose={handleClose}
        />
      )}
    </>
  );
};
