import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { createContext } from "use-context-selector";
import { isDesktop } from "react-device-detect";

import { providers as etherProvider, utils, Contract } from "ethers";
// import WalletConnectProvider from "@walletconnect/web3-provider";
import { providers as web3providers } from "web3modal";
import Web3Modal from "web3modal";

import { LoggerService, NetworksService, HelperService } from "@services";
import { INetwork, INetworkData, INetworkChangeStatus, IWalletTokenData } from "@models";

export const WalletContext = createContext<Partial<IWeb3ModalContext>>({});

export interface IWeb3ModalContext {
  isInitialLoading: boolean
  networks: INetwork[]
  web3Modal: any
  isWalletLoading: boolean
  isWalletConnected: boolean
  web3ModalProvider: any
  address: string | undefined
  network: INetworkData | undefined
  isSwitchNetworkLoading: boolean
  setIsInitialLoading: Dispatch<SetStateAction<boolean>>
  setNetworks: Dispatch<SetStateAction<INetwork[]>>
  setWeb3Modal: Dispatch<any>
  setIsWalletLoading: Dispatch<SetStateAction<boolean>>
  setIsWalletConnected: Dispatch<SetStateAction<boolean>>
  setWeb3ModalProvider: Dispatch<any>
  setEthersProvider: Dispatch<any>
  setAddress: Dispatch<SetStateAction<string | undefined>>
  setNetwork: Dispatch<SetStateAction<INetworkData | undefined>>
  setIsSwitchNetworkLoading: Dispatch<SetStateAction<boolean>>

  connectWallet: () => void
  disconnectWallet: () => void
  checkNetwork: (chainId: number | null, providerChainId: number, web3ModalProvider: Web3Modal) => Promise<INetworkChangeStatus>
  approveToken: (provider: etherProvider.Web3Provider, projectCurrencyAbi: any, projectCurrencyAddress: string, projectAddress: string, amount: number) => Promise<string | null>
  checkAllowance: (allowanceContract: Contract, projectAddress: string, amount: number, userAddress: string) => Promise<IWalletTokenData | null>
}

export const Web3ModalProvider = ({ children }: any) => {
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(false);
  const [networks, setNetworks] = useState<INetwork[]>([]);
  const [isMetamaskClicked, setIsMetamaskClicked] = useState<boolean>(false);
  const [web3Modal, setWeb3Modal] = useState<any>();

  const [isWalletLoading, setIsWalletLoading] = useState<boolean>(false);
  const [isWalletConnected, setIsWalletConnected] = useState<boolean>(false);

  const [web3ModalProvider, setWeb3ModalProvider] = useState<any>();

  const [address, setAddress] = useState<string>();
  const [network, setNetwork] = useState<INetworkData>();

  const [isSwitchNetworkLoading, setIsSwitchNetworkLoading] = useState<boolean>(false);

  const getNetworks = async() => {
    try {
      const networks = await NetworksService.getNetworks();

      setNetworks(networks);
    } catch (error) {
      LoggerService.log("Networks error");
    } finally {
      setIsInitialLoading(true);
    }
  };

  useEffect(() => {
    if(!networks) {
      return;
    }

    const isMetamaskInstalled = window && window.ethereum;
    const networksOptions: { [key: number]: string } = {};
    networks.forEach((network: INetwork) => {
      networksOptions[+network.chainId] = network.rpcUrl;
    });

    const providerOptions = {
      // walletconnect: {
      //   package: WalletConnectProvider,
      //   // rpc: {
      //   //   // 1: "https://mainnet.infura.io/v3/2c328961e12344ac8ac38aa2dbe5a75a",
      //   //   // 4: "https://rinkeby.infura.io/v3/2c328961e12344ac8ac38aa2dbe5a75a",
      //   //   // 97: "https://data-seed-prebsc-1-s3.binance.org:8545",
      //   // },

      //   options: {
      //     // rpc: { 1: "https://mainnet.infura.io/v3/2c328961e12344ac8ac38aa2dbe5a75a", ...networksOptions },
      //     // chainId: 97,
      //     infuraId: process.env.REACT_APP_INFURA_ID,
      //     // qrcodeModalOptions: {
      //     //   desktopLinks: [
      //     //     "ledger",
      //     //     "tokenary",
      //     //     "wallet",
      //     //     "wallet 3",
      //     //     "secuX",
      //     //     "ambire",
      //     //   ],
      //     //   mobileLinks: [
      //     //     "metamask",
      //     //   ],
      //     // }
      //   }
      // }
    };

    if (isDesktop && !isMetamaskInstalled) {
      const message = isMetamaskClicked ? "Reload the page to get the result!" : "Connect using browser wallet";

      // @ts-ignore
      providerOptions["custom-metamask"] = {
        display: {
          logo: web3providers.METAMASK.logo,
          name: "Install MetaMask",
          description: message
        },
        package: {},
        connector: () => {
          if(isMetamaskClicked) {
            location.reload();

            return;
          }

          setIsMetamaskClicked(true);
          window.open("https://metamask.io/download/");
        }
      };
    }

    const web3Modal = new Web3Modal({
      cacheProvider: false,
      providerOptions,
      theme: {
        background: "var(--header-background-color)",
        main: "rgb(199, 199, 199)",
        secondary: "rgb(136, 136, 136)",
        border: "none",
        hover: "rgb(16, 26, 32)"
      }
    });

    setWeb3Modal(web3Modal);
  }, [networks, isMetamaskClicked]);

  useEffect(() => {
    if(!web3ModalProvider) {
      return;
    }

    web3ModalProvider.removeAllListeners("chainChanged");
    web3ModalProvider.removeAllListeners("disconnect");

    const eatherProvider = new etherProvider.Web3Provider(web3ModalProvider);

    ( async () => {
      try {
        const userAddress = await eatherProvider.getSigner().getAddress();
        const { chainId, ensAddress, name } = await eatherProvider.getNetwork();
        const network: INetworkData = { chainId, ensAddress, name };

        setAddress(userAddress);
        setNetwork(network);
        setIsWalletConnected(true);

        web3ModalProvider.on("chainChanged", async () => {
          const eatherProvider = new etherProvider.Web3Provider(web3ModalProvider);
          const { chainId, ensAddress, name } = await eatherProvider.getNetwork();
          const network: INetworkData = { chainId, ensAddress, name };

          setNetwork(network);
        });

        web3ModalProvider.on("disconnect", (error: { code: number; message: string }) => {
          const { code } = error;

          if(code === 4001) {
            console.log("4001: The user rejected the request..");
          }
          if(code === 4100) {
            console.log("4100: Unauthorized. The requested method and/or account has not been authorized by the user.");
          }

          if(code === 4200) {
            console.log("4200: Unsupported Method. The Provider does not support the requested method.");
          }

          if(code === 4900) {
            window.localStorage.removeItem("walletconnect");
            window.localStorage.removeItem("WALLETCONNECT_DEEPLINK_CHOICE");
            web3Modal.clearCachedProvider();
            resetState();
          }

          if(code === 4901) {
            window.localStorage.removeItem("walletconnect");
            window.localStorage.removeItem("WALLETCONNECT_DEEPLINK_CHOICE");
            web3Modal.clearCachedProvider();
            resetState();
            console.log("4901: Chain Disconnected. The Provider is not connected to the requested chain.");
          }

          if(!code) {
            window.localStorage.removeItem("walletconnect");
            window.localStorage.removeItem("WALLETCONNECT_DEEPLINK_CHOICE");
            web3Modal.clearCachedProvider();
            resetState();
          }
        });
      } catch (error) {
        LoggerService.error("Error during fetch use data", error);
      } finally {
        setIsWalletLoading(false);
      }
    })();
  }, [web3ModalProvider]);

  useEffect(() => {
    getNetworks();
  }, []);

  const connectWallet = async () => {
    window.localStorage.removeItem("walletconnect");
    window.localStorage.removeItem("WALLETCONNECT_DEEPLINK_CHOICE");
    setIsWalletLoading(true);

    try {
      const web3provider = await web3Modal.connect();
      setWeb3ModalProvider(web3provider);
    } catch (error) {
      LoggerService.error("Error during connectWallet", error);
    } finally {
      setIsWalletLoading(false);
    }
  };

  const disconnectWallet = () => {
    window.localStorage.removeItem("walletconnect");
    window.localStorage.removeItem("WALLETCONNECT_DEEPLINK_CHOICE");

    web3ModalProvider.removeAllListeners("chainChanged");
    web3ModalProvider.removeAllListeners("disconnect");
    if(web3ModalProvider && web3ModalProvider.disconnect) {
      web3ModalProvider.disconnect();
    }
    web3Modal.clearCachedProvider();
    resetState();
  };

  const resetState = () => {
    setAddress(undefined);
    setNetwork(undefined);
    setIsWalletConnected(false);
    setWeb3ModalProvider(null);
  };

  const checkAllowance = async (allowanceContract: Contract, projectAddress: string, amount: number, userAddress: string): Promise<IWalletTokenData | null> => {
    // console.log("allowanceContract: ", allowanceContract);
    // console.log("projectData.project.projectAddress: ", projectAddress);
    // console.log("projectData.allowance: ", amount);
    // console.log("address: ", userAddress);

    try {
      // token address
      const balance = await allowanceContract.balanceOf(userAddress);
      // console.log("balance: ", balance);

      const decimals = await allowanceContract.decimals();
      // console.log("decimals: ", decimals);

      const value = utils.formatUnits(balance, decimals);
      // console.log("value: ", value);

      // client address, smart contract
      const allowance = await allowanceContract.allowance(userAddress, projectAddress);
      // console.log("allowance: ", allowance);

      const allowanceValue = utils.formatUnits(allowance, decimals);
      // console.log("allowanceValue: ", allowanceValue);

      const allowanceNumber = HelperService.toNumber(allowanceValue);
      // console.log("allowanceNumber: ", allowanceNumber);

      const isTokenApproved = !!(allowanceNumber && allowanceNumber >= amount);
      // console.log("isTokenApproved: ", isTokenApproved);

      return {
        balance: HelperService.toNumber(value),
        isTokenApproved,
        decimals,
      };
    } catch (error) {
      LoggerService.error("Failed during checkAllowance:", error);

      return null;
    }
  };

  const approveToken = async (provider: etherProvider.Web3Provider, projectCurrencyAbi: any, projectCurrencyAddress: string, projectAddress: string, amount: number): Promise<string | null> => {
    const signer = provider.getSigner();

    const contract = new Contract(projectCurrencyAddress, projectCurrencyAbi, signer);
    const decimals = await contract.decimals();

    const bigNum = utils.parseUnits(amount.toString(), decimals);
    const value = utils.hexlify(bigNum);

    let transaction;

    try {
      transaction = await contract.approve(projectAddress, value);
    } catch (error) {
      LoggerService.error("Error during approving tokens", error);

      return null;
    }

    return transaction.hash;
  };

  const checkNetwork = async(chainId: number | null, providerChainId: number, web3ModalProvider: Web3Modal): Promise<INetworkChangeStatus> => {
    if (chainId && chainId !== providerChainId) {
      const id = chainId.toString(16);

      try {
        setIsSwitchNetworkLoading(true);
        await switchNetwork(id, web3ModalProvider);

        return Promise.resolve("changed");
      } catch (error: any) {
        // console.log("error: ", error);

        const { code } = error;

        if (code === 4902 || !code) {
          await addNewNetwork(id, chainId);

          return Promise.resolve("initial");
        }

        LoggerService.error("Network changing was declined by user: ", error);

        return Promise.resolve("rejected");
      } finally {
        setIsSwitchNetworkLoading(false);
      }
    } else {
      return Promise.resolve("initial");
    }
  };

  const switchNetwork = async (id: string, web3ModalProvider: Web3Modal) => {
    // @ts-ignore
    return await web3ModalProvider.request(
      {
        method: "wallet_switchEthereumChain",
        params: [{ chainId: `0x${id}` }],
      }
    );
  };

  const addNewNetwork = async (id: string, chainId: number) => {
    try {
      if (!networks.length) {
        return Promise.reject("Network list is empty");
      }

      const networkData = networks.find((el: any) => el.chainId === chainId);

      if (!networkData) {
        return Promise.reject("Network does not found");
      }

      // web3ModalProvider.request({
      //   method: "wallet_addEthereumChain",
      //   params: [{
      //     chainId: "0x89",
      //     rpcUrls: ["https://rpc-mainnet.matic.network/"],
      //     chainName: "Matic Mainnet",
      //     nativeCurrency: {
      //       name: "MATIC",
      //       symbol: "MATIC",
      //       decimals: 18
      //     },
      //     blockExplorerUrls: ["https://polygonscan.com/"]
      //   }]
      // });

      return await web3ModalProvider.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: `0x${id}`,
            chainName: networkData.networkName,
            rpcUrls: [networkData.rpcUrl],
          },
        ],
      });
    } catch (addError) {
      return Promise.reject("Rejected by user");
    }
  };

  const value = {
    isInitialLoading,
    networks,
    web3Modal,
    isWalletLoading,
    isWalletConnected,
    web3ModalProvider,
    address,
    network,
    isSwitchNetworkLoading,
    setIsInitialLoading,
    setNetworks,
    setWeb3Modal,
    setIsWalletLoading,
    setIsWalletConnected,
    setWeb3ModalProvider,
    setAddress,
    setNetwork,
    setIsSwitchNetworkLoading,

    connectWallet,
    disconnectWallet,
    checkNetwork,
    approveToken,
    checkAllowance,
  };

  return (
    <WalletContext.Provider value={ value }>
      { children }
    </WalletContext.Provider>
  );
};
