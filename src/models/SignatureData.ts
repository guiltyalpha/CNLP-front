import { IWalletData, IWalletTokenData } from "./Provider";

export interface ISignatureData {
  gasLimit: number;
  gasPrice: number;
  transactionData: string;
  transactionToken: string;
}

export interface IMarkdown {
  md: string;
  bucket: string;
}

export interface ICheckButtonState {
  walletData: IWalletData;
  tokenData: IWalletTokenData;
}
