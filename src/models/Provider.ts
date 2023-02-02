import { LoadingStatus } from "@models";

export interface IProviderState {
  networks: INetwork[];
}

export interface INetworkData {
  chainId: number | null;
  ensAddress: string | null | undefined;
  name: string | null;
}

export interface INetwork {
  name: string;
  chainId: number;
  icon: string;
  rpcUrl: string;
  blockExplorerUrl: string;
  currencySymbol: string;
  blockExplorerName: string;
  currencyDecimals: number;
  currencyName: string;
  isTestNet: boolean;
}

export interface IWalletState {
  isConnected: boolean;
  isMetamaskInstalled: boolean;
  isMetamaskInstalledClicked: boolean;
  isWhitelisted: boolean;
  address: string;
  shortAddress: string;
  status: LoadingStatus;
  network: INetworkData;
}

export interface IWalletData {
  address: string;
  network: INetworkData;
}

// sdsdasdd

export interface IWalletTokenData {
  status?: LoadingStatus;
  balance: number;
  isTokenApproved: boolean;
  decimals: number | null;
}

export interface IWalletTokenParams {
  projectCurrencyAbi: any;
  projectCurrencyAddress: string;
  projectAddress: string;
  projectChainId: number;
  amount: number;
}

export interface ISaleData {
  isTheSameDate: boolean | null;
  startSale: string | null;
  endSale: string | null;
}

export type INetworkChangeStatus = "initial" | "changed" | "rejected";
