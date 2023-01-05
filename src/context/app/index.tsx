import { useEffect, useState, useRef } from "react";
import { createContext } from "use-context-selector";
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
  IRestrictionForCreation,
} from "@models";
import { LoggerService } from "@services";
import { accountService } from "@api";

export const AppContext = createContext<Partial<IAppContext>>({});

export interface IAppContext {
  theme: TThemne
  isBunnerClosed: boolean
  isMenuOpen: boolean
  isWalletPopupOpen: IWaleltPopup
  isWalletConnected: boolean
  isWalletConnectLoading: boolean
  prevLocation: React.MutableRefObject<string | null>
  accountInfo: IAccount
  isAccountLoaded: boolean
  isSocialAuthLoaded: boolean
  isRestrictionForCreationPopupOpen: IRestrictionForCreation | null

  setIsBunnerClosed: React.Dispatch<React.SetStateAction<boolean>>
  setIsWalletPopupOpen: React.Dispatch<React.SetStateAction<IWaleltPopup>>
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
  setIsWalletConnected: React.Dispatch<React.SetStateAction<boolean>>
  setIsWalletConnectLoading: React.Dispatch<React.SetStateAction<boolean>>
  connectWallet: (chianId: string | number | null, connector: TWallet) => void
  disconnectAccount: () => void
  socialAuth: (data: TSocialDataType, type: TSocialAuthType) => Promise<void>
  socialConnect: (data: TSocialDataType, type: TSocialAuthType) => Promise<void>
  setIsSocialAuthLoaded: React.Dispatch<React.SetStateAction<boolean>>
  setAccountInfo: React.Dispatch<React.SetStateAction<IAccount>>
  setIsRestrictionForCreationPopupOpen: React.Dispatch<React.SetStateAction<IRestrictionForCreation | null>>
}

export const AppProvider = ({ children }: any) => {
  const prevLocation = useRef<string | null>(null);

  const [theme] = useState<TThemne>("dark");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isBunnerClosed, setIsBunnerClosed] = useState<boolean>(false);
  const [countDate, setCountDate] = useState<string>("");

  const [isSocialAuthLoaded, setIsSocialAuthLoaded] = useState<boolean>(true);
  const [isRestrictionForCreationPopupOpen, setIsRestrictionForCreationPopupOpen] = useState<IRestrictionForCreation | null>(null);

  const [accountInfo, setAccountInfo] = useState<IAccount>({
    connected: false,
    referralCode: null,
    wallet: null,
    connectedAccounts: {
      discord: null,
      telegram: null,
      twitter: null,
    }
  });
  const [isAccountLoaded, setIsAccountLoaded] = useState<boolean>(false);

  const socialAuth = async (data: TSocialDataType, type: TSocialAuthType) => {
    try {
      const { data: res } = await accountService.socialEntry(type, data);

      localStorage.setItem("au-t", res.accessToken);
      const auD = DateTime.now().plus({ minutes: 1440 }).toUnixInteger();
      localStorage.setItem("auD-t", `${ auD }`);

      const { data: userInfo } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        entryUsername: res.entryUsername,
        referralCode: res.referralCode,
        authType: type,
        ...userInfo,
      } );

      const date = `${ DateTime.fromSeconds(auD) }`;
      setCountDate(date);
    } catch (error) {
      LoggerService.error(`Error during ${ type } auth`, error);
    } finally {
      setIsSocialAuthLoaded(true);
    }
  };

  const socialConnect = async (data: TSocialDataType, type: TSocialAuthType) => {
    let fn = accountService.twitterToken;

    if(type == "discord") {
      fn = accountService.discordToken;
    }

    if(type === "telegram") {
      fn = accountService.telegramValidateUserData;
    }

    try {
      const { data: res } = await fn(data);

      setAccountInfo({
        ...accountInfo,
        connectedAccounts: {
          discord: type === "discord" ? res.username : accountInfo.connectedAccounts.discord,
          telegram: type === "telegram" ? res.username : accountInfo.connectedAccounts.telegram,
          twitter: type === "twitter" ? res.username : accountInfo.connectedAccounts.twitter,
        }
      } );
    } catch (error) {
      LoggerService.error(`Error during ${ type } auth`, error);
    } finally {
      setIsSocialAuthLoaded(true);
    }
  };

  const getUserInitialInfo = async () => {
    const token = localStorage.getItem("au-t");

    if(!token) {
      return;
    }

    localStorage.setItem("au-t", token);
    setupCountDate();

    try {
      const { data } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...data,
      } );
    } catch (error) {
      LoggerService.error("Error during get user info", error);
    } finally {
      setIsAccountLoaded(true);
    }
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
    disconnect();
    localStorage.removeItem("aw");
    localStorage.removeItem("au-t");
    localStorage.removeItem("auD-t");

    setIsWalletConnected(false);
    setIsWalletConnectLoading(false);
    setCountDate("");
    setAccountInfo({
      connected: false,
      referralCode: null,
      wallet: null,
      connectedAccounts: {
        discord: null,
        telegram: null,
        twitter: null,
      }
    });
  };

  const setupCountDate = () => {
    const auD = localStorage.getItem("auD-t");

    if(auD) {
      const date = `${ DateTime.fromSeconds(+auD) }`;
      setCountDate(date);
    }
  };

  useEffect(() => {
    const auD = localStorage.getItem("auD-t");
    const token = localStorage.getItem("au-t");

    if(auD && token) {
      const now = DateTime.now().toUnixInteger();

      if(+auD > now) {
        getUserInitialInfo();
      } else {
        disconnect();
        setIsAccountLoaded(true);
      }
    } else {
      setIsAccountLoaded(true);
    }
  }, []);

  // useEffect(() => {
  //   if(!isConnected) {
  //     disconnectAccount();

  //     return;
  //   }

  //   const wallet = localStorage.getItem("aw");
  //   const token = localStorage.getItem("au-t");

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
    isRestrictionForCreationPopupOpen,

    setIsBunnerClosed,
    setIsWalletPopupOpen,
    setIsMenuOpen,
    setIsWalletConnected,
    setIsWalletConnectLoading,
    connectWallet,
    disconnectAccount,
    socialAuth,
    socialConnect,
    setIsSocialAuthLoaded,
    setAccountInfo,
    setIsRestrictionForCreationPopupOpen,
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
