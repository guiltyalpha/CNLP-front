import { useEffect, useState, useRef } from "react";
import { createContext, useContextSelector } from "use-context-selector";
import { useConnect, useAccount, useDisconnect } from "wagmi";
import Countdown from "react-countdown";
import { DateTime } from "luxon";

import {
  TThemne,
  TWallet,
  IWaleltPopup,
  IAccount,
  TSocialAuthType,
  TSocialDataType,
} from "@models";
import { LoggerService } from "@services";
import { ApiContext } from "@context";

export const AppContext = createContext<Partial<IAppContext>>({});

export interface IAppContext {
  theme: TThemne
  isBunnerClosed: boolean
  isMenuOpen: boolean
  isWalletPopupOpen: IWaleltPopup
  isWalletConnected: boolean
  isWalletConnectLoading: boolean
  prevLocation: React.MutableRefObject<string | null>
  accountInfo: IAccount | null
  isAccountLoaded: boolean
  isSocialAuthLoaded: boolean

  setIsBunnerClosed: React.Dispatch<React.SetStateAction<boolean>>
  setIsWalletPopupOpen: React.Dispatch<React.SetStateAction<IWaleltPopup>>
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
  setIsWalletConnected: React.Dispatch<React.SetStateAction<boolean>>
  setIsWalletConnectLoading: React.Dispatch<React.SetStateAction<boolean>>
  connectWallet: (chianId: string | number | null, connector: TWallet) => void
  disconnectAccount: () => void
  socialAuth: (data: TSocialDataType, type: TSocialAuthType) => Promise<void>
}

export const AppProvider = ({ children }: any) => {
  const prevLocation = useRef<string | null>(null);

  const [theme] = useState<TThemne>("dark");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isBunnerClosed, setIsBunnerClosed] = useState<boolean>(false);
  const [countDate, setCountDate] = useState<string>("");

  const [isSocialAuthLoaded, setIsSocialAuthLoaded] = useState<boolean>(true);
  const socialEntry = useContextSelector(ApiContext, state => state.socialEntry);
  const getAccountUserInfo = useContextSelector(ApiContext, state => state.getAccountUserInfo);

  const [accountInfo, setAccountInfo] = useState<IAccount>({});
  const [isAccountLoaded, setIsAccountLoaded] = useState<boolean>(false);

  const updateBearer = useContextSelector(ApiContext, state => state.updateBearer);
  const removeBearer = useContextSelector(ApiContext, state => state.removeBearer);

  const socialAuth = async (data: TSocialDataType, type: TSocialAuthType) => {
    if(!socialEntry) {
      return;
    }

    try {
      setIsSocialAuthLoaded(false);
      const { data: res } = await socialEntry(type, data);

      if(res.accessToken && updateBearer) {
        updateBearer(res.accessToken);
        localStorage.setItem("au", res.accessToken);

        const auD = DateTime.now().plus({ minutes: 1440 }).toUnixInteger();
        localStorage.setItem("auD", `${ auD }`);
        const date = `${ DateTime.fromSeconds(auD) }`;
        setCountDate(date);
        getUserInitialInfo();
      }
    } catch (error) {
      LoggerService.error(`Error during ${ type } auth`, error);
    } finally {
      setIsSocialAuthLoaded(true);
    }
  };

  // const getUserInitialInfo = async () => {
  const getUserInitialInfo = () => {
    console.log("getUserInfo");
    // const token = localStorage.getItem("au");

    // if(!updateBearer || !token || !getAccountUserInfo) {
    //   return;
    // }

    // updateBearer(token);
    // setupCountDate();

    // try {
    //   const { data } = await getAccountUserInfo();

    //   setAccountInfo({ username: data.twitterUsername || data.discordUsername, authType: data.authType });
    // } catch (error) {
    //   LoggerService.error("Error during get user info", error);
    // } finally {
    //   setIsAccountLoaded(true);
    // }
  };





  const { connect, connectors, isError } = useConnect();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  const [isWalletPopupOpen, setIsWalletPopupOpen] = useState<IWaleltPopup>({
    status: false,
    chainId: null
  });
  const [isWalletConnected, setIsWalletConnected] = useState<boolean>(false);
  const [isWalletConnectLoading, setIsWalletConnectLoading] = useState<boolean>(false);


  const connectWallet = (chainId: string | number | null, connector: TWallet) => {
    setIsWalletConnectLoading(true);

    if(connector === "Metamask" && chainId) {
      connect({ connector: connectors[0], chainId: +chainId });

      return;
    }

    if(connector === "Metamask" && !chainId) {
      connect({ connector: connectors[0] });

      return;
    }

    if(connector === "WalletConnect" && chainId) {
      connect({ connector: connectors[1], chainId: +chainId });

      return;
    }

    if(connector === "WalletConnect" && !chainId) {
      connect({ connector: connectors[1] });
    }
  };

  const disconnectAccount = () => {
    if(!updateBearer || !removeBearer) {
      return;
    }

    disconnect();
    localStorage.removeItem("aw");
    localStorage.removeItem("au");
    localStorage.removeItem("auD");

    setIsWalletConnected(false);
    setIsWalletConnectLoading(false);
    removeBearer();
    setCountDate("");
    setAccountInfo({});
  };

  const setupCountDate = () => {
    const auD = localStorage.getItem("auD");

    if(auD) {
      const date = `${ DateTime.fromSeconds(+auD) }`;
      setCountDate(date);
    }
  };

  useEffect(() => {
    const auD = localStorage.getItem("auD");
    const token = localStorage.getItem("au");

    if(auD && token) {
      const now = DateTime.now().toUnixInteger();

      if(+auD > now && updateBearer) {
        console.log("get");

        // getUserInitialInfo();
      } else {
        console.log("disc");

        // disconnect();
        // setIsAccountLoaded(true);
      }
    }
  }, []);

  // useEffect(() => {
  //   if(!isConnected) {
  //     disconnectAccount();

  //     return;
  //   }

  //   const wallet = localStorage.getItem("aw");
  //   const token = localStorage.getItem("au");

  //   if(((wallet !== null) && wallet !== address)
  //     || ((wallet === null) && address)) {
  //     clearSocialData();

  //     setIsWalletConnected(false);
  //     setIsWalletConnectLoading(false);

  //     return;
  //   }

  //   if(updateBearer && token && address) {
  //     updateBearer(token);
  //     setIsWalletConnected(true);
  //     setIsWalletConnectLoading(false);
  //   }
  // }, [isConnected, address]);

  useEffect(() => {
    if(isError) {
      setIsWalletConnectLoading(false);
    }
  }, [isError]);

  const value = {
    theme,
    isBunnerClosed,
    isMenuOpen,
    isWalletPopupOpen,
    isWalletConnected,
    isWalletConnectLoading,
    prevLocation,
    accountInfo,
    isAccountLoaded,
    isSocialAuthLoaded,

    setIsBunnerClosed,
    setIsWalletPopupOpen,
    setIsMenuOpen,
    setIsWalletConnected,
    setIsWalletConnectLoading,
    connectWallet,
    disconnectAccount,
    socialAuth,
  };

  return (
    <>
      <AppContext.Provider value={ value }>
        { children }
      </AppContext.Provider>

      { countDate !== "" && (
        <Countdown
          date={ countDate }
          renderer={ () => null }
          onComplete={ () => {
            disconnectAccount();
          } }
        />
      ) }
    </>
  );
};
