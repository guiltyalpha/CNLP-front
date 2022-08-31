export type TThemne = "dark" | "light";

export interface IWaleltPopup {
  status: boolean
  chainId: number | null | undefined
}

export interface IAppState {
  theme: TThemne
  isMenuOpen: boolean
  isBunnerClosed: boolean
  isWalletPopupOpen: IWaleltPopup
}
