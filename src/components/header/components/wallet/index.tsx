import { useState, useMemo } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";

import { HelperService } from "@services";
import { WalletContext } from "@context";
import { Button, Icon, Menu } from "@components";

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

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleConnect = () => {
    if(connectWallet) {
      connectWallet();
    }
  };

  const handleDisconnect = () => {
    if(disconnectWallet) {
      disconnectWallet();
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
          <Box
            className="c-flex-items-center c-font-16-22"
            mr={ 5 }
          >
            <Icon
              name="wallet"
              size="20"
            />

            <Box ml={ 1 }>My Wallet</Box>
          </Box>

          { shortAddress && <Box>{ shortAddress }</Box> }
        </>
      ),
    },
    {
      id: 2,
      render: () => (
        <>
          <Box
            className="c-flex-items-center c-font-16-22"
            mr={ 5 }
            onClick={ handleDisconnect }
          >
            <Icon
              name="exit"
              size="20"
            />

            <Box ml={ 1 }>Disconnect</Box>
          </Box>
        </>
      )
    },
  ];

  return (
    <>
      <Button
        style={ isWalletConnected ? "outlined" : "primary" }
        size="small"
        loading={ isWalletLoading }
        disabled={ isWalletLoading }
        onClick={ isWalletConnected ? handleClick : handleConnect }
      >
        { isWalletConnected ? (
          <Box className="c-flex-items-center">
            { shortAddress && (
              <Box
                className="c-font-16-20"
                mr={ 2 }
              >{ shortAddress }</Box>
            ) }

            <Box
              sx={ { display: "flex", alignItems: "center", justifyContent: "center" } }
              mx={ -.5 }
              my={ -.6 }
              style={ { transform: anchorEl ? "rotate(180deg)" : undefined } }
            >
              <Icon
                name="menu-select"
                size="24"
              />
            </Box>
          </Box>
        ) : (
          <>
            Connect Wallet
          </>
        ) }
      </Button>

      { isWalletConnected && (
        <Menu
          anchorEl={ anchorEl }
          items={ menuItems }
          open={ !!anchorEl }
          handleClose={ handleClose }
        />
      ) }
    </>
  );
};
