import { useEffect, useState, useRef } from "react";
import { createContext } from "use-context-selector";
import { useConnect, useAccount, useDisconnect } from "wagmi";
import Countdown from "react-countdown";
import { DateTime } from "luxon";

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
import { accountService } from "@api";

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
  localReferralCode: string;
  isAccountMenuOpen: boolean;
  accountPageActiveTab: TAccountTabs;
  isReferralPopupResultOpen: IReferralPopupResult | null;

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
  setCountDate: React.Dispatch<React.SetStateAction<string>>;
  setLocalReferralCode: React.Dispatch<React.SetStateAction<string>>;
  setIsAccountMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAccountPageActiveTab: React.Dispatch<
    React.SetStateAction<"Main Activity" | "Settings">
  >;
  setIsReferralPopupResultOpen: React.Dispatch<
    React.SetStateAction<IReferralPopupResult | null>
  >;
}

export const AppProvider = ({ children }: any) => {
  const prevLocation = useRef<string | null>(null);

  const [theme] = useState<TThemne>("dark");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isBunnerClosed, setIsBunnerClosed] = useState<boolean>(false);
  const [countDate, setCountDate] = useState<string>("");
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
  const [isReferralPopupResultOpen, setIsReferralPopupResultOpen] =
    useState<IReferralPopupResult | null>(null);
  const [localReferralCode, setLocalReferralCode] = useState<string>("");

  const [accountInfo, setAccountInfo] = useState<IAccount>({
    connected: false,
    wallet: null,
    username: "",
    newInvestor: false,
    connectedAccounts: {
      discord: null,
      telegram: null,
      twitter: null,
    },
  });
  const [isAccountLoaded, setIsAccountLoaded] = useState<boolean>(false);
  const { connect, connectors, isError } = useConnect();
  const { address } = useAccount();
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
    let fn = accountService.twitterToken;

    if (type == "discord") {
      fn = accountService.discordToken;
    }

    if (type === "telegram") {
      fn = accountService.telegramValidateUserData;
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

  const getUserInitialInfo = async () => {
    const token = localStorage.getItem("au-t");

    if (!token) {
      return;
    }

    const auD = localStorage.getItem("auD-t");

    if (auD) {
      const date = `${DateTime.fromSeconds(+auD)}`;
      setCountDate(date);
    }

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

  const connectWallet = (
    chainId: string | number | null,
    connector: TWallet,
  ) => {
    setIsWalletConnectLoading(true);

    if (connector === "Metamask" && chainId) {
      connect({ connector: connectors[0], chainId: +chainId });

      return;
    }

    if (connector === "Metamask" && !chainId) {
      connect({ connector: connectors[0] });

      return;
    }

    if (connector === "WalletConnect" && chainId) {
      connect({ connector: connectors[1], chainId: +chainId });

      return;
    }

    if (connector === "WalletConnect" && !chainId) {
      connect({ connector: connectors[1] });
    }
  };

  const disconnectAccount = () => {
    disconnect();
    localStorage.removeItem("au-t");
    localStorage.removeItem("auD-t");
    localStorage.removeItem("entryUN");
    localStorage.removeItem("entryType");

    setIsWalletConnected(false);
    setIsWalletConnectLoading(false);
    setCountDate("");
    setAccountInfo({
      connected: false,
      wallet: null,
      username: "",
      newInvestor: false,
      connectedAccounts: {
        discord: null,
        telegram: null,
        twitter: null,
      },
    });
  };

  useEffect(() => {
    const auD = localStorage.getItem("auD-t");
    const token = localStorage.getItem("au-t");

    if (auD && token) {
      const now = DateTime.now().toUnixInteger();

      if (+auD > now) {
        getUserInitialInfo();
      } else {
        disconnect();
        setIsAccountLoaded(true);
      }
    } else {
      setIsAccountLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (address) {
      setIsWalletConnected(true);
    } else {
      setIsWalletConnected(false);
    }

    setIsWalletConnectLoading(false);
  }, [address]);

  useEffect(() => {
    if (isError) {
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
    isInviteReferralsPopupOpen,
    localReferralCode,
    isAccountMenuOpen,
    accountPageActiveTab,
    isReferralPopupResultOpen,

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
    setCountDate,
    setLocalReferralCode,
    setIsAccountMenuOpen,
    setAccountPageActiveTab,
    setIsReferralPopupResultOpen,
  };

  return (
    <>
      <AppContext.Provider value={value}>{children}</AppContext.Provider>

      {countDate !== "" && (
        <Countdown
          date={countDate}
          renderer={() => null}
          onComplete={() => {
            disconnectAccount();
          }}
        />
      )}
    </>
  );
};
