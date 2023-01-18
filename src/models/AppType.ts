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

export interface IReferralPopupResult {
  open: boolean;
  type: "success" | "error";
}
