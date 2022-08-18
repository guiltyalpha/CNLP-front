import { IAppState, TThemne } from "@models";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IAppState = {
  theme: "dark",
  isMenuOpen: false,
  isBunnerClosed: false,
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

export const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    updateTheme: updateThemeValue,
    updateIsMenuOpen: updateIsMenuOpenValue,
    updateIsBunnerClosed: updateIsBunnerClosedValue,
  },
});

export const {
  updateTheme,
  updateIsMenuOpen,
  updateIsBunnerClosed,
} = appSlice.actions;

export default appSlice.reducer;
