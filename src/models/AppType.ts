export type TThemne = "dark" | "light";
export type TWallet = "Metamask" | "WalletConnect";

export interface IAppState {
  theme: TThemne;
  isMenuOpen: boolean;
  isBunnerClosed: boolean;
  isWalletPopupOpen: IWaleltPopup;
}

export interface IWaleltPopup {
  status: boolean;
  chainId: number | null | undefined;
}

export interface IRestrictionForCreation {
  open: boolean;
  type: string;
  username: string;
}

export interface IRestrictionForWallet {
  open: boolean;
  type: string;
  address: string;
}

export interface IReferralPopupResult {
  open: boolean;
  type: "success" | "error";
}

export interface ISourceInfo {
  campaign_source: string;
  campaign_name: string;
  campaign_creative: string;
}
