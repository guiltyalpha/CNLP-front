import { configureStore } from "@reduxjs/toolkit";

import app from "./reducers/app";
import provider from "./reducers/provider";

export const store = configureStore({
  reducer: {
    app,
    provider,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
