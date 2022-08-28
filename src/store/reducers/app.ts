import { IAppState, TThemne, IWaleltPopup } from "@models";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IAppState = {
  theme: "dark",
  isMenuOpen: false,
  isBunnerClosed: false,
  isWalletPopupOpen: {
    status: false,
    chainId: null
  }
};

const updateThemeValue = (state: IAppState, action: PayloadAction<TThemne>) => {
  state.theme = action.payload;
};

const updateIsMenuOpenValue = (state: IAppState, action: PayloadAction<boolean>) => {
  state.isMenuOpen = action.payload;
};

const updateIsBunnerClosedValue = (state: IAppState, action: PayloadAction<boolean>) => {
  state.isBunnerClosed = action.payload;
};

const updateWalletPopupOpenValue = (state: IAppState, action: PayloadAction<IWaleltPopup>) => {
  state.isWalletPopupOpen = action.payload;
};

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    updateTheme: updateThemeValue,
    updateIsMenuOpen: updateIsMenuOpenValue,
    updateIsBunnerClosed: updateIsBunnerClosedValue,
    updateWalletPopupOpen: updateWalletPopupOpenValue,
  },
});

export const {
  updateTheme,
  updateIsMenuOpen,
  updateIsBunnerClosed,
  updateWalletPopupOpen,
} = appSlice.actions;

export default appSlice.reducer;
