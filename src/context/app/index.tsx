import { useEffect, useState } from "react";
import { createContext, useContextSelector } from "use-context-selector";
import { useConnect, useAccount, useDisconnect, useSignMessage } from "wagmi";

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

  // eslint-disable-next-line @typescript-eslint/require-await
  const auth = async() => {
    if(!address || !getAuthNonceData || !postAuthSignatureData || !updateBearer) {
      return;
    }

    try {
      // const { data: nonceData } = await getAuthNonceData(address.toLocaleLowerCase());
      // const message = `Welcome to AlphaGuilty! \n\nClick to sign in and accept the AlphaGuilty Terms of Service: \nhttps://alphaguilty.io/terms-and-condition \n\nThis request will not trigger a blockchain transaction or cost any gas fees. \n\nYour authentication status will reset after 24 hours. \n\nWallet address: \n${address.toLocaleLowerCase()} \n\nNonce: \n${nonceData.nonce}`;

      // const signature = await signMessageAsync({ message: message });
      // const { data: authData } = await postAuthSignatureData(address.toLocaleLowerCase(), { signature });

      // updateBearer(authData.token);

      // localStorage.setItem("aw", address);
      // localStorage.setItem("au", authData.token);

      setIsWalletConnected(true);
    } catch (error) {
      LoggerService.error("Error during authorization", error);
      disconnectWallet();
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
    disconnect();
    setIsWalletConnected(false);
  };

  useEffect(() => {
    // const wallet = localStorage.getItem("aw");
    // const token = localStorage.getItem("au");

    // if(isConnected && wallet !== address || !token) {
    //   auth();

    //   return;
    // }

    // if(isConnected && updateBearer && token) {
    //   updateBearer(token);
    //   setIsWalletConnected(true);
    //   setIsWalletConnectLoading(false);

    //   return;
    // }

    if(isConnected) {
      auth();
    }
  }, [isConnected]);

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
    <AppContext.Provider value={ value }>
      { children }
    </AppContext.Provider>
  );
};
