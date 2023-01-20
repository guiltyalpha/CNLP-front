import { useEffect, useState, useRef } from "react";
import { createContext } from "use-context-selector";
import { useConnect, useAccount, useDisconnect } from "wagmi";

import {
  TThemne,
  TWallet,
  TAccountTabs,
  IWaleltPopup,
  IAccount,
  TSocialAuthType,
  TSocialDataType,
  IRestrictionForCreation,
  IReferralPopupResult,
} from "@models";
import { LoggerService } from "@services";
import { accountService, authService } from "@api";

export const AppContext = createContext<Partial<IAppContext>>({});

export interface IAppContext {
  theme: TThemne;
  isBunnerClosed: boolean;
  isMenuOpen: boolean;
  isWalletPopupOpen: IWaleltPopup;
  isWalletConnected: boolean;
  isWalletConnectLoading: boolean;
  prevLocation: React.MutableRefObject<string | null>;
  accountInfo: IAccount;
  isAccountLoaded: boolean;
  isSocialAuthLoaded: boolean;
  isRestrictionForCreationPopupOpen: IRestrictionForCreation | null;
  isInviteReferralsPopupOpen: boolean;
  localReferralCode: string | null;
  isAccountMenuOpen: boolean;
  accountPageActiveTab: TAccountTabs;
  isReferralPopupResultOpen: IReferralPopupResult | null;
  isReferralCodeLoading: boolean;

  setIsBunnerClosed: React.Dispatch<React.SetStateAction<boolean>>;
  setIsWalletPopupOpen: React.Dispatch<React.SetStateAction<IWaleltPopup>>;
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsWalletConnected: React.Dispatch<React.SetStateAction<boolean>>;
  setIsWalletConnectLoading: React.Dispatch<React.SetStateAction<boolean>>;
  connectWallet: (chianId: string | number | null, connector: TWallet) => void;
  disconnectAccount: () => void;
  socialConnect: (
    data: TSocialDataType,
    type: TSocialAuthType,
  ) => Promise<void>;
  setIsSocialAuthLoaded: React.Dispatch<React.SetStateAction<boolean>>;
  setAccountInfo: React.Dispatch<React.SetStateAction<IAccount>>;
  setIsRestrictionForCreationPopupOpen: React.Dispatch<
    React.SetStateAction<IRestrictionForCreation | null>
  >;
  setIsInviteReferralsPopupOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setLocalReferralCode: React.Dispatch<React.SetStateAction<string | null>>;
  setIsAccountMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAccountPageActiveTab: React.Dispatch<
    React.SetStateAction<"Main Activity" | "Settings">
  >;
  setIsReferralPopupResultOpen: React.Dispatch<
    React.SetStateAction<IReferralPopupResult | null>
  >;
  setIsReferralCodeLoading: React.Dispatch<React.SetStateAction<boolean>>;
}

export const AppProvider = ({ children }: any) => {
  const prevLocation = useRef<string | null>(null);

  const [theme] = useState<TThemne>("dark");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isBunnerClosed, setIsBunnerClosed] = useState<boolean>(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState<boolean>(false);
  const [accountPageActiveTab, setAccountPageActiveTab] = useState<
    "Main Activity" | "Settings"
  >("Main Activity");

  const [isSocialAuthLoaded, setIsSocialAuthLoaded] = useState<boolean>(true);
  const [
    isRestrictionForCreationPopupOpen,
    setIsRestrictionForCreationPopupOpen,
  ] = useState<IRestrictionForCreation | null>(null);
  const [isInviteReferralsPopupOpen, setIsInviteReferralsPopupOpen] =
    useState<boolean>(false);
  const [isReferralCodeLoading, setIsReferralCodeLoading] =
    useState<boolean>(false);
  const [isReferralPopupResultOpen, setIsReferralPopupResultOpen] =
    useState<IReferralPopupResult | null>(null);
  const [localReferralCode, setLocalReferralCode] = useState<string | null>(
    null,
  );

  const [accountInfo, setAccountInfo] = useState<IAccount>({
    connected: false,
    wallet: null,
    username: "",
    connectedAccounts: {
      discord: null,
      telegram: null,
      twitter: null,
    },
  });
  const [isAccountLoaded, setIsAccountLoaded] = useState<boolean>(false);
  const { connectAsync, connectors } = useConnect();

  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();

  const [isWalletPopupOpen, setIsWalletPopupOpen] = useState<IWaleltPopup>({
    status: false,
    chainId: null,
  });
  const [isWalletConnected, setIsWalletConnected] = useState<boolean>(false);
  const [isWalletConnectLoading, setIsWalletConnectLoading] =
    useState<boolean>(false);

  const socialConnect = async (
    data: TSocialDataType,
    type: TSocialAuthType,
  ) => {
    let fn = authService.twitterToken;

    if (type == "discord") {
      fn = authService.discordToken;
    }

    if (type === "telegram") {
      fn = authService.telegramValidateUserData;
    }

    try {
      const { data: res } = await fn(data);

      setAccountInfo({
        ...accountInfo,
        connectedAccounts: {
          discord:
            type === "discord"
              ? res.username
              : accountInfo.connectedAccounts.discord,
          telegram:
            type === "telegram"
              ? res.username
              : accountInfo.connectedAccounts.telegram,
          twitter:
            type === "twitter"
              ? res.username
              : accountInfo.connectedAccounts.twitter,
        },
      });
    } catch (error) {
      LoggerService.error(`Error during ${type} auth`, error);
    } finally {
      setIsSocialAuthLoaded(true);
    }
  };

  const saveWallet = async (address: string) => {
    if (accountInfo.wallet === address.toLocaleLowerCase()) {
      setIsWalletConnected(true);
      setIsWalletConnectLoading(true);

      return;
    }

    try {
      await accountService.putInvestor({
        wallet: address,
      });

      setAccountInfo({
        ...accountInfo,
        wallet: address,
      });
    } catch (error) {
      LoggerService.error("Error during save wallet info", error);
    } finally {
      setIsWalletConnected(true);
      setIsWalletConnectLoading(true);
    }
  };

  const getUserInitialInfo = async () => {
    try {
      const { data } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...data,
      });
    } catch (error) {
      LoggerService.error("Error during get user info", error);
    } finally {
      setIsAccountLoaded(true);
    }
  };

  const connectWallet = async (
    chainId: string | number | null,
    connector: TWallet,
  ) => {
    if (isConnected) {
      disconnect();
    }

    setIsWalletConnectLoading(true);

    if (connector === "Metamask" && chainId) {
      try {
        const data = await connectAsync({
          connector: connectors[0],
          chainId: +chainId,
        });

        saveWallet(data.account);
      } catch (error) {
        console.log(error);

        setIsWalletConnectLoading(false);
      }

      return;
    }

    if (connector === "Metamask" && !chainId) {
      try {
        const data = await connectAsync({ connector: connectors[0] });

        saveWallet(data.account);
      } catch (error) {
        console.log(error);

        setIsWalletConnectLoading(false);
      }

      return;
    }

    if (connector === "WalletConnect" && chainId) {
      try {
        const data = await connectAsync({
          connector: connectors[1],
          chainId: +chainId,
        });

        saveWallet(data.account);
      } catch (error) {
        console.log(error);

        setIsWalletConnectLoading(false);
      }

      return;
    }

    if (connector === "WalletConnect" && !chainId) {
      try {
        const data = await connectAsync({ connector: connectors[1] });

        saveWallet(data.account);
      } catch (error) {
        console.log(error);

        setIsWalletConnectLoading(false);
      }
    }
  };

  const disconnectAccount = () => {
    disconnect();

    localStorage.removeItem("au-t");
    localStorage.removeItem("au-rt");
    localStorage.removeItem("auD-t");
    localStorage.removeItem("auRD-t");
    localStorage.removeItem("entryUN");
    localStorage.removeItem("entryType");

    setIsWalletConnected(false);
    setIsWalletConnectLoading(false);
    setAccountInfo({
      connected: false,
      wallet: null,
      username: "",
      connectedAccounts: {
        discord: null,
        telegram: null,
        twitter: null,
      },
    });
  };

  useEffect(() => {
    const token = localStorage.getItem("au-t");

    if (!token) {
      setIsAccountLoaded(true);

      return;
    }

    getUserInitialInfo();
  }, []);

  useEffect(() => {
    if (!accountInfo.connected || !address) {
      setIsWalletConnected(false);
      setIsWalletConnectLoading(false);

      return;
    }

    if (
      accountInfo.wallet &&
      address &&
      accountInfo.wallet === address.toLocaleLowerCase()
    ) {
      setIsWalletConnected(true);
      setIsWalletConnectLoading(false);
    }
  }, [accountInfo, address]);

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
    isInviteReferralsPopupOpen,
    localReferralCode,
    isAccountMenuOpen,
    accountPageActiveTab,
    isReferralPopupResultOpen,
    isReferralCodeLoading,

    setIsBunnerClosed,
    setIsWalletPopupOpen,
    setIsMenuOpen,
    setIsWalletConnected,
    setIsWalletConnectLoading,
    connectWallet,
    disconnectAccount,
    socialConnect,
    setIsSocialAuthLoaded,
    setAccountInfo,
    setIsRestrictionForCreationPopupOpen,
    setIsInviteReferralsPopupOpen,
    setLocalReferralCode,
    setIsAccountMenuOpen,
    setAccountPageActiveTab,
    setIsReferralPopupResultOpen,
    setIsReferralCodeLoading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
