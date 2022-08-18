import { IProviderState, INetwork } from "@models";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState: IProviderState = {
  networks: [] as INetwork[],
};

const updateNetworksF = (state: IProviderState, action: PayloadAction<INetwork[]>) => {
  state.networks = action.payload;
};

export const providerSlice = createSlice({
  name: "provider",
  initialState,
  reducers: {
    updateNetworks: updateNetworksF,
  },
});

export const {
  updateNetworks,
} = providerSlice.actions;

export default providerSlice.reducer;
