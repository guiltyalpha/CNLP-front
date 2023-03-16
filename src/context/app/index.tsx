import { useEffect, useState, useRef, useCallback } from "react";
import { createContext } from "use-context-selector";
import { useConnect, useAccount } from "wagmi";

import {
  TThemne,
  TWallet,
  IAccount,
  TAccountTabs,
  IWaleltPopup,
  TSocialAuthType,
  TSocialDataType,
  IReferralPopupResult,
  IRestrictionForWallet,
  IRestrictionForCreation,
  ISourceInfo,
} from "@models";
import { LoggerService } from "@services";
import { accountService, authService } from "@api";
import { useSearchParams } from "react-router-dom";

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
  isRestrictionForWalletPopupOpen: IRestrictionForWallet | null;
  isWalletMobileConnectInit: boolean;
  sourceInfo: ISourceInfo;
  isOnbordingPopupOpen: boolean;
  onbordingPopupFlow: "auth" | "task";
  isObrodringPopupDataLoaded: boolean;
  isObrodringTaskDone: boolean;
  loginPrevLocation: string;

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
  setIsRestrictionForWalletPopupOpen: React.Dispatch<
    React.SetStateAction<IRestrictionForWallet | null>
  >;
  setIsWalletMobileConnectInit: React.Dispatch<React.SetStateAction<boolean>>;
  setSourceInfoItem: (itemName: keyof ISourceInfo, value: string) => void;
  getUserInitialInfo: () => Promise<IAccount>;
  setIsOnbordingPopupOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setOnbordingPopupFlow: React.Dispatch<React.SetStateAction<"auth" | "task">>;
  setIsObrodringPopupDataLoaded: React.Dispatch<React.SetStateAction<boolean>>;
  setIsObrodringTaskDone: React.Dispatch<React.SetStateAction<boolean>>;
  setLoginPrevLocation: React.Dispatch<React.SetStateAction<string>>;
}

export const AppProvider = ({ children }: any) => {
  const prevLocation = useRef<string | null>(null);

  const [searchParams] = useSearchParams();

  const [theme] = useState<TThemne>("dark");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isBunnerClosed, setIsBunnerClosed] = useState<boolean>(false);
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState<boolean>(false);
  const [accountPageActiveTab, setAccountPageActiveTab] = useState<
    "Main Activity" | "Settings"
  >("Main Activity");

  const [sourceInfo, setSourceInfo] = useState<ISourceInfo>({
    utm_source: "unknown",
    utm_medium: "unknown",
    utm_campaign: "unknown",
  });

  const [isSocialAuthLoaded, setIsSocialAuthLoaded] = useState<boolean>(true);
  const [loginPrevLocation, setLoginPrevLocation] = useState<string>("");
  const [
    isRestrictionForCreationPopupOpen,
    setIsRestrictionForCreationPopupOpen,
  ] = useState<IRestrictionForCreation | null>(null);
  const [isOnbordingPopupOpen, setIsOnbordingPopupOpen] =
    useState<boolean>(false);
  const [onbordingPopupFlow, setOnbordingPopupFlow] = useState<"auth" | "task">(
    "auth",
  );
  const [isObrodringPopupDataLoaded, setIsObrodringPopupDataLoaded] =
    useState<boolean>(true);
  const [isObrodringTaskDone, setIsObrodringTaskDone] =
    useState<boolean>(false);
  const [isRestrictionForWalletPopupOpen, setIsRestrictionForWalletPopupOpen] =
    useState<IRestrictionForWallet | null>(null);
  const [isInviteReferralsPopupOpen, setIsInviteReferralsPopupOpen] =
    useState<boolean>(false);
  const [isReferralCodeLoading, setIsReferralCodeLoading] =
    useState<boolean>(false);
  const [isReferralPopupResultOpen, setIsReferralPopupResultOpen] =
    useState<IReferralPopupResult | null>(null);
  const [localReferralCode, setLocalReferralCode] = useState<string | null>(
    null,
  );
  const [isWalletMobileConnectInit, setIsWalletMobileConnectInit] =
    useState<boolean>(false);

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

  const { address } = useAccount();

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

  const setSourceInfoItem = (
    itemName: keyof ISourceInfo,
    value: string | null,
  ) => {
    if (!value || value === "null") {
      localStorage.removeItem(itemName);

      return;
    }

    localStorage.setItem(itemName, value);
    setSourceInfo(prev => ({ ...prev, [itemName]: value }));
  };

  const getSourceInfoItem = useCallback(
    (itemName: keyof ISourceInfo) =>
      localStorage.getItem(itemName) || searchParams.get(itemName) || null,
    [searchParams],
  );

  const saveWallet = async (
    address: string,
    type: "MetaMask" | "WalletConnect",
  ) => {
    if (accountInfo.wallet === address.toLocaleLowerCase()) {
      setIsWalletConnected(true);
      setIsWalletConnectLoading(false);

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

      setIsWalletConnected(true);
      setIsWalletConnectLoading(false);
    } catch (error: any) {
      const { response } = error;

      setIsWalletConnected(false);
      setIsWalletConnectLoading(false);

      if (response.status === 400 && response.data.errorCode === 1014) {
        setIsRestrictionForWalletPopupOpen({
          open: true,
          type,
          address,
        });

        return;
      }

      LoggerService.error("Error during save wallet info", error);
    }
  };

  const getUserInitialInfo = async () => {
    try {
      const { data } = await accountService.getAccountUserInfo();

      setAccountInfo({
        connected: true,
        ...data,
      });

      return {
        connected: true,
        ...data,
      };
    } catch (error) {
      LoggerService.error("Error during get user info", error);

      return null;
    } finally {
      setIsAccountLoaded(true);
    }
  };

  const connectWallet = async (
    chainId: string | number | null,
    connector: TWallet,
  ) => {
    setIsWalletMobileConnectInit(false);
    setIsWalletConnectLoading(true);

    if (connector === "Metamask" && chainId) {
      try {
        const data = await connectAsync({
          connector: connectors[0],
          chainId: +chainId,
        });

        saveWallet(data.account, "MetaMask");
      } catch (error) {
        setIsWalletConnectLoading(false);
      }

      return;
    }

    if (connector === "Metamask" && !chainId) {
      try {
        const data = await connectAsync({ connector: connectors[0] });

        saveWallet(data.account, "MetaMask");
      } catch (error) {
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

        saveWallet(data.account, "WalletConnect");
      } catch (error) {
        setIsWalletConnectLoading(false);
      }

      return;
    }

    if (connector === "WalletConnect" && !chainId) {
      try {
        const data = await connectAsync({ connector: connectors[1] });

        saveWallet(data.account, "WalletConnect");
      } catch (error) {
        setIsWalletConnectLoading(false);
      }
    }
  };

  const disconnectAccount = () => {
    localStorage.removeItem("au-t");
    localStorage.removeItem("au-rt");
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

  useEffect(() => {
    const utmSource = getSourceInfoItem("utm_source");
    const utmMedium = getSourceInfoItem("utm_medium");
    const utmCampaign = getSourceInfoItem("utm_campaign");

    setSourceInfoItem("utm_source", utmSource);
    setSourceInfoItem("utm_medium", utmMedium);
    setSourceInfoItem("utm_campaign", utmCampaign);
  }, [searchParams]);

  const value = {
    isRestrictionForCreationPopupOpen,
    isRestrictionForWalletPopupOpen,
    isInviteReferralsPopupOpen,
    isWalletMobileConnectInit,
    isReferralPopupResultOpen,
    isWalletConnectLoading,
    isReferralCodeLoading,
    accountPageActiveTab,
    isSocialAuthLoaded,
    isWalletPopupOpen,
    isWalletConnected,
    localReferralCode,
    isAccountMenuOpen,
    isAccountLoaded,
    isBunnerClosed,
    prevLocation,
    accountInfo,
    isMenuOpen,
    theme,
    sourceInfo,
    isOnbordingPopupOpen,
    onbordingPopupFlow,
    isObrodringPopupDataLoaded,
    isObrodringTaskDone,
    loginPrevLocation,

    setIsMenuOpen,
    connectWallet,
    socialConnect,
    setAccountInfo,
    setIsBunnerClosed,
    disconnectAccount,
    setIsWalletPopupOpen,
    setIsWalletConnected,
    setIsAccountMenuOpen,
    setLocalReferralCode,
    setIsSocialAuthLoaded,
    setAccountPageActiveTab,
    setIsReferralCodeLoading,
    setIsWalletConnectLoading,
    setIsReferralPopupResultOpen,
    setIsWalletMobileConnectInit,
    setIsInviteReferralsPopupOpen,
    setIsRestrictionForWalletPopupOpen,
    setIsRestrictionForCreationPopupOpen,
    setSourceInfoItem,
    getUserInitialInfo,
    setIsOnbordingPopupOpen,
    setOnbordingPopupFlow,
    setIsObrodringPopupDataLoaded,
    setIsObrodringTaskDone,
    setLoginPrevLocation,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
