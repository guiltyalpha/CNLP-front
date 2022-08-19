import { Dispatch, SetStateAction, useState } from "react";
import { createContext } from "use-context-selector";
import { isDesktop } from "react-device-detect";
import WalletConnectProvider from "@walletconnect/web3-provider";
import { providers as web3providers } from "web3modal";
import { providers as eatherProviders, utils, Contract } from "ethers";
import { store } from "@store";
import Web3Modal from "web3modal";

import { LoggerService, HelperService } from "@services";
import { INetwork, INetworkData, INetworkChangeStatus, IWalletTokenData } from "@models";

export const Web3ModalContext = createContext<Partial<IWeb3ModalContext>>({});

export interface IWeb3ModalContext {
  isWeb3Loading: boolean
  isWeb3Connected: boolean
  address: string | undefined
  shortAddress: string | undefined
  network: INetworkData | undefined
  web3Modal: any
  web3ModalProvider: any
  ethersProvider: any
  setIsWeb3Loading: Dispatch<SetStateAction<boolean>>
  setIsWeb3Connected: Dispatch<SetStateAction<boolean>>
  setNetworks: Dispatch<SetStateAction<INetwork[]>>
  setAddress: Dispatch<SetStateAction<string | undefined>>
  setShortAddress: Dispatch<SetStateAction<string | undefined>>
  setNetwork: Dispatch<SetStateAction<INetworkData | undefined>>
  setWeb3Modal: Dispatch<any>
  setWeb3ModalProvider: Dispatch<any>
  setEthersProvider: Dispatch<any>
  connectWallet: () => void
  disconnectWallet: () => void
  checkNetwork: (chainId: number | null, providerChainId: number, web3ModalProvider: Web3Modal) => Promise<INetworkChangeStatus>
  approveToken: (networkProvider: eatherProviders.Web3Provider, projectCurrencyAbi: any, projectCurrencyAddress: string, projectAddress: string, amount: number) => Promise<string | null>
  checkAllowance: (allowanceContract: Contract, projectAddress: string, amount: number, userAddress: string) => Promise<IWalletTokenData | null>
}

export const Web3ModalProvider = ({ children }: any) => {
  const [isWeb3Loading, setIsWeb3Loading] = useState<boolean>(false);
  const [isWeb3Connected, setIsWeb3Connected] = useState<boolean>(false);
  const [web3Modal, setWeb3Modal] = useState<any>();
  const [web3ModalProvider, setWeb3ModalProvider] = useState<any>();
  const [ethersProvider, setEthersProvider] = useState<any>();
  const [address, setAddress] = useState<string>();
  const [shortAddress, setShortAddress] = useState<string>();
  const [network, setNetwork] = useState<INetworkData>();

  const connectWallet = async () => {
    setIsWeb3Loading(true);

    const providerOptions = {
      walletconnect: {
        package: WalletConnectProvider,
        options: {
          infuraId: process.env.REACT_APP_INFURA_ID
        }
      }
    };

    if (isDesktop && !window.ethereum) {
      const isMetamaskInstall = sessionStorage.getItem("isMetamaskInstall");
      const message = isMetamaskInstall === null ? "Connect using browser wallet" : "Reload page!";

      // @ts-ignore
      providerOptions["custom-metamask"] = {
        display: {
          logo: web3providers.METAMASK.logo,
          name: "Install MetaMask",
          description: message
        },
        package: {},
        connector: () => {
          if(isMetamaskInstall === null) {
            sessionStorage.setItem("isMetamaskInstall", "true");
            window.open("https://metamask.io/download/");

            return;
          } else {
            sessionStorage.removeItem("isMetamaskInstall");
            location.reload();
          }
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

    try {
      const provider = await web3Modal.connect();
      setWeb3ModalProvider(provider);

      const ethersProvider = new eatherProviders.Web3Provider(provider, "any");
      addListeners(ethersProvider);
      setEthersProvider(ethersProvider);

      const userAddress = await ethersProvider.getSigner().getAddress();
      const { chainId, ensAddress, name } = await ethersProvider.getNetwork();
      const network: INetworkData = { chainId, ensAddress, name };

      setAddress(userAddress);
      setShortAddress(HelperService.getShortAddress(userAddress));
      setNetwork(network);
      setIsWeb3Connected(true);
    } catch (error) {
      LoggerService.error("Error during handleConnectWallet", error);
    } finally {
      setIsWeb3Loading(false);
    }
  };

  // useEffect(() => {
  //   web3ModalProvider.off("disconnect");
  // }, [web3ModalProvider]);

  // provider.on("disconnect", (error: { code: number; message: string }) => {
  //   removeListeners();
  //   setAddress(undefined);
  //   setShortAddress(undefined);
  //   setNetwork(undefined);
  //   setWeb3Modal(null);
  //   setWeb3ModalProvider(null);
  //   setIsWeb3Connected(false);
  //   provider.off("disconnect");
  // });

  const disconnectWallet = async () => {
    window.localStorage.removeItem("walletconnect");

    try {
      removeListeners();
      setAddress(undefined);
      setShortAddress(undefined);
      setNetwork(undefined);
      // await web3ModalProvider.killSession();
      if(web3ModalProvider && web3ModalProvider.disconnect) {
        await web3ModalProvider.disconnect();
      }
      // await web3ModalProvider.close();
      setWeb3Modal(null);
      setWeb3ModalProvider(null);
      setIsWeb3Connected(false);
    } catch (error) {
      LoggerService.error("Error during disconnectWallet", error);
    }
  };

  const addListeners = (provider: any) => {
    provider.on("network", async (newNetwork: INetworkData, oldNetwork: INetworkData | null) => {
      if(newNetwork && oldNetwork && (newNetwork.chainId !== oldNetwork.chainId)) {
        // console.log("times:");

        const { chainId, ensAddress, name } = await provider.getNetwork();
        const network: INetworkData = { chainId, ensAddress, name };

        setNetwork(network);
      }
    });
  };

  const removeListeners = () => {
    ethersProvider.off("network");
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

  const approveToken = async (networkProvider: eatherProviders.Web3Provider, projectCurrencyAbi: any, projectCurrencyAddress: string, projectAddress: string, amount: number): Promise<string | null> => {
    const signer = networkProvider.getSigner();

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
        await switchNetwork(id, web3ModalProvider);

        return Promise.resolve("changed");
      } catch (error: any) {
        const { code } = error;

        if (code === 4902) {
          await addNewNetwork(id, chainId);

          return Promise.resolve("initial");
        }

        LoggerService.error("Network changing was declined by user: ", error);

        return Promise.resolve("rejected");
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
      const networks = store.getState().provider.networks;

      if (!networks.length) {
        return Promise.reject("Network list is empty");
      }

      const networkData = networks.find((el: any) => el.chainId === chainId);

      if (!networkData) {
        return Promise.reject("Network does not found");
      }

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
    isWeb3Loading,
    isWeb3Connected,
    address,
    shortAddress,
    network,
    web3Modal,
    web3ModalProvider,
    ethersProvider,
    setIsWeb3Loading,
    setIsWeb3Connected,
    setAddress,
    setShortAddress,
    setNetwork,
    setWeb3Modal,
    setWeb3ModalProvider,
    setEthersProvider,
    connectWallet,
    disconnectWallet,
    checkNetwork,
    approveToken,
    checkAllowance,
  };

  return (
    <Web3ModalContext.Provider value={ value }>
      { children }
    </Web3ModalContext.Provider>
  );
};
