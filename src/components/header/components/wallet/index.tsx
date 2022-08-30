import { useState, useMemo } from "react";
import { Box } from "@mui/material";
import { useDispatch } from "react-redux";
// import { isMobile } from "react-device-detect";
import { useConnect, useAccount, useDisconnect } from "wagmi";

// import { updateWalletPopupOpen } from "@store/reducers";
import { HelperService } from "@services";
import { Button, Icon, Menu } from "@components";
import { isMobile } from "react-device-detect";

export const Wallet = () => {
  const dispatch = useDispatch();

  const { address, isConnected } = useAccount();
  const { connect, connectors, isLoading: connectIsLoading } = useConnect();
  const { disconnect } = useDisconnect();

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
    if(isMobile) {
      return;
    }

    if(window && !window.ethereum) {
      //@ts-ignore
      if(!window.r) {
        window.open("https://metamask.io/download/", "_blank")?.focus();

        //@ts-ignore
        window.r = true;

        return;
      } else {
        location.reload();

        return;
      }
    }

    connect({ connector: connectors[0] });
    // if(isMobile) {
    //   connect({ connector: connectors[1] });
    // } else {
    //   dispatch(updateWalletPopupOpen({ status: true, chainId: null }));
    // }
  };

  const handleDisconnect = () => {
    disconnect();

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
        style={ isConnected ? "outlined" : "primary" }
        size="small"
        loading={ connectIsLoading }
        disabled={ connectIsLoading }
        onClick={ isConnected ? handleClick : handleConnect }
      >
        { isConnected ? (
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

      { isConnected && (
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
