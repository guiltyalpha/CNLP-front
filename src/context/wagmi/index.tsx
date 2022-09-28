import { useEffect, useState } from "react";
import { createContext, useContextSelector } from "use-context-selector";
import { utils, Contract } from "ethers";

import { WagmiConfig, createClient, configureChains } from "wagmi";
import { infuraProvider } from "wagmi/providers/infura";
import { jsonRpcProvider } from "wagmi/providers/jsonRpc";

import { MetaMaskConnector } from "wagmi/connectors/metaMask";
import { WalletConnectConnector } from "wagmi/connectors/walletConnect";

import { INetwork, IWalletTokenData } from "@models";
import { LoggerService, HelperService } from "@services";
import { ApiContext } from "@context";

export const WagmiContext = createContext<Partial<IWagmiContext>>({});

export interface IWagmiContext {
  isInitialLoading: boolean
  networks: INetwork[]

  approveToken: (provider: any, projectCurrencyAbi: any, projectCurrencyAddress: string, projectAddress: string, amount: number) => Promise<string | null>
  checkAllowance: (allowanceContract: Contract, projectAddress: string, amount: number, userAddress: string) => Promise<IWalletTokenData | null>
}

// // Example:
// const avalancheChain: Chain = {
//   id: 43_114,
//   name: "Avalanche",
//   network: "avalanche",
//   nativeCurrency: {
//     decimals: 18,
//     name: "Avalanche",
//     symbol: "AVAX",
//   },
//   rpcUrls: {
//     default: "https://api.avax.network/ext/bc/C/rpc",
//   },
//   blockExplorers: {
//     default: { name: "SnowTrace", url: "https://snowtrace.io" },
//   },
//   testnet: false,
// };

// const bscTestChain: Chain = {
//   id: 97,
//   name: "Binance Smart Chain",
//   network: "BSC_TEST",
//   rpcUrls: {
//     default: "https://data-seed-prebsc-1-s3.binance.org:8545/",
//   },
//   blockExplorers: {
//     default: { name: "etherscan", url: "https://testnet.bscscan.com" },
//   },
//   testnet: true,
// };

export const WagmiProvider = ({ children }: any) => {
  const [isInitialLoading, setIsInitialLoading] = useState<boolean>(false);
  const [networks, setNetworks] = useState<INetwork[]>([]);
  const [client, setClient] = useState<any>();

  const getNetworksData = useContextSelector(ApiContext, state => state.getNetworksData);

  const getNetworks = async() => {
    if(!getNetworksData) {
      return;
    }

    try {
      const { data: networks } = await getNetworksData();
      const chainsList: any[] = networks.map(chain => {
        return {
          id: chain.chainId,
          name: chain.name,
          network: chain.name,
          nativeCurrency: {
            decimals: chain.currencyDecimals,
            name: chain.currencyName,
            symbol: chain.currencySymbol,
          },
          rpcUrls: {
            default: chain.rpcUrl,
          },
          blockExplorers: {
            default: { name: chain.blockExplorerName, url: chain.blockExplorerUrl },
          },
          testnet: chain.isTestNet,
        };
      });

      const { chains, provider, webSocketProvider } = configureChains(
        [...chainsList],
        [
          infuraProvider({ priority: 0, apiKey: process.env.REACT_APP_INFURA_ID }),
          jsonRpcProvider({
            priority: 1,
            rpc: (chain) => {
              const chainI = chainsList.find(chaini => chaini.id === chain.id);
              if(chainI) {
                return { http: chainI.rpcUrls.default };
              }

              return null;
            },
          }),
        ]
      );

      const client = createClient({
        // autoConnect: true,
        autoConnect: false,
        connectors: [
          new MetaMaskConnector({ chains }),
          new WalletConnectConnector({
            chains,
            options: {
              qrcode: true,
            },
          }),
        ],
        provider,
        webSocketProvider,
      });

      setClient(client);
      setNetworks(networks);
    } catch (error) {
      LoggerService.error("Networks error", error);
    } finally {
      setIsInitialLoading(true);
    }
  };

  const approveToken = async (provider: any, projectCurrencyAbi: any, projectCurrencyAddress: string, projectAddress: string, amount: number): Promise<string | null> => {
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

  useEffect(() => {
    getNetworks();
  }, []);

  const value = {
    isInitialLoading,
    networks,

    approveToken,
    checkAllowance,
  };

  return (
    <>
      { client && (
        <WagmiConfig client={ client }>
          <WagmiContext.Provider value={ value }>
            { children }
          </WagmiContext.Provider>
        </WagmiConfig>
      ) }
    </>
  );
};
