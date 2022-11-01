import { useEffect, useState } from "react";
import { createContext, useContextSelector } from "use-context-selector";
import { useConnect, useAccount, useDisconnect, useSignMessage } from "wagmi";
import Countdown from "react-countdown";
import { DateTime } from "luxon";

import { TThemne, TWallet, IWaleltPopup } from "@models";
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
  isWalletHasSignMessage: boolean

  setIsBunnerClosed: React.Dispatch<React.SetStateAction<boolean>>
  setIsWalletPopupOpen: React.Dispatch<React.SetStateAction<IWaleltPopup>>
  setIsMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
  setIsWalletConnected: React.Dispatch<React.SetStateAction<boolean>>
  setIsWalletConnectLoading: React.Dispatch<React.SetStateAction<boolean>>
  connectWallet: (chianId: string | number | null, connector: TWallet) => void
  disconnectWallet: () => void
  auth: () => Promise<void>
}

export const AppProvider = ({ children }: any) => {
  const { connect, connectors, isError } = useConnect();
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { signMessageAsync } = useSignMessage();

  const getAuthNonceData = useContextSelector(ApiContext, state => state.getAuthNonceData);
  const postAuthSignatureData = useContextSelector(ApiContext, state => state.postAuthSignatureData);
  const updateBearer = useContextSelector(ApiContext, state => state.updateBearer);

  const [theme] = useState<TThemne>("dark");
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const [isBunnerClosed, setIsBunnerClosed] = useState<boolean>(false);
  const [isWalletPopupOpen, setIsWalletPopupOpen] = useState<IWaleltPopup>({
    status: false,
    chainId: null
  });
  const [isWalletConnected, setIsWalletConnected] = useState<boolean>(false);
  const [isWalletConnectLoading, setIsWalletConnectLoading] = useState<boolean>(false);
  const [isWalletHasSignMessage, setIsWalletHasSignMessage] = useState<boolean>(false);
  const [countDate, setCountDate] = useState<string>("");

  const auth = async () => {
    if(!address || !getAuthNonceData || !postAuthSignatureData || !updateBearer) {
      return;
    }

    try {
      const { data: nonceData } = await getAuthNonceData(address.toLocaleLowerCase());
      const message = `Welcome to AlphaGuilty! \n\nClick to sign in and accept the AlphaGuilty Terms of Service: \nhttps://alphaguilty.io/terms-and-condition \n\nThis request will not trigger a blockchain transaction or cost any gas fees. \n\nYour authentication status will reset after 24 hours. \n\nWallet address: \n${address.toLocaleLowerCase()} \n\nNonce: \n${nonceData.nonce}`;

      const signature = await signMessageAsync({ message: message });

      const { data: authData } = await postAuthSignatureData(address.toLocaleLowerCase(), { signature });

      updateBearer(authData.token);

      localStorage.setItem("aw", address);
      localStorage.setItem("au", authData.token);

      const auD = DateTime.now().plus({ minutes: 1440 }).toUnixInteger();
      localStorage.setItem("auD", `${ auD }`);
      const date = `${ DateTime.fromSeconds(auD) }`;
      setCountDate(date);

      setIsWalletHasSignMessage(false);
      setIsWalletConnected(true);
    } catch (error) {
      disconnectWallet();
      LoggerService.error("Error during authorization", error);
    } finally {
      setIsWalletConnectLoading(false);
    }
  };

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

  const disconnectWallet = () => {
    if(!updateBearer) {
      return;
    }

    disconnect();
    localStorage.removeItem("aw");
    localStorage.removeItem("au");
    localStorage.removeItem("auD");
    setIsWalletConnected(false);
    setIsWalletConnectLoading(false);
    setIsWalletHasSignMessage(false);
    updateBearer("");
    setCountDate("");
  };

  useEffect(() => {
    const auD = localStorage.getItem("auD");

    if(auD) {
      const now = DateTime.now().toUnixInteger();

      if(+auD <= now) {
        disconnectWallet();
      } else {
        const date = `${ DateTime.fromSeconds(+auD) }`;
        setCountDate(date);
      }
    }
  }, []);

  useEffect(() => {
    if(!isConnected) {
      disconnectWallet();

      return;
    }

    const wallet = localStorage.getItem("aw");
    const token = localStorage.getItem("au");

    if((wallet && address) && wallet !== address && updateBearer) {
      setIsWalletConnected(false);
      setIsWalletConnectLoading(true);
      updateBearer("");

      localStorage.removeItem("twitterCode");
      localStorage.removeItem("discordCode");

      const twitterEvent = new StorageEvent("storage", {
        key: "twitterCode",
        newValue: null
      });
      window.dispatchEvent( twitterEvent );

      const discordEvent = new StorageEvent("storage", {
        key: "discordCode",
        newValue: null
      });
      window.dispatchEvent( discordEvent );

      setIsWalletConnectLoading(false);
      setIsWalletHasSignMessage(true);

      return;
    }

    if((wallet === null) && address && updateBearer) {
      setIsWalletConnectLoading(false);
      setIsWalletHasSignMessage(true);
    }

    if(updateBearer && token && address) {
      updateBearer(token);
      setIsWalletConnected(true);
      setIsWalletConnectLoading(false);

      return;
    }
  }, [isConnected, address]);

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
    isWalletHasSignMessage,

    setIsBunnerClosed,
    setIsWalletPopupOpen,
    setIsMenuOpen,
    setIsWalletConnected,
    setIsWalletConnectLoading,
    connectWallet,
    disconnectWallet,
    auth,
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
            disconnectWallet();
          } }
        />
        // <Countdown
        //   date={ countDate }
        //   renderer={ ({ formatted }: any) => {
        //     return <span className="c-font-color" style={ { position: "fixed", bottom: "20px", right: "20px" } }>{ formatted.days }d : { formatted.hours }h : { formatted.minutes }m : { formatted.seconds }s</span>;
        //   } }
        //   onComplete={ () => {
        //     disconnectWallet();
        //   } }
        // />
      ) }
    </>
  );
};
