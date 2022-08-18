import { useState } from "react";
import { useContextSelector } from "use-context-selector";
import { Box } from "@mui/material";

import { Web3ModalContext } from "@context";

import { Button, Icon, Menu } from "@components";

export const Wallet = () => {
  const isWeb3Loading = useContextSelector(Web3ModalContext, state => state.isWeb3Loading);
  const isWeb3Connected = useContextSelector(Web3ModalContext, state => state.isWeb3Connected);
  const shortAddress = useContextSelector(Web3ModalContext, state => state.shortAddress);

  const connectWallet = useContextSelector(Web3ModalContext, state => state.connectWallet);
  const disconnectWallet = useContextSelector(Web3ModalContext, state => state.disconnectWallet);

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
        style={ isWeb3Connected ? "outlined" : "primary" }
        size="small"
        loading={ isWeb3Loading }
        disabled={ isWeb3Loading }
        onClick={ isWeb3Connected ? handleClick : handleConnect }
      >
        { isWeb3Connected ? (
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

      { isWeb3Connected && (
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
