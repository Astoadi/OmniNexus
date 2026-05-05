import { configureStore } from "@reduxjs/toolkit";
import { appSlice } from "./apiSlice";

import authReducer from "./Auth/authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [appSlice.reducerPath]: appSlice.reducer,
  },
  middleware: (mid) => mid().concat(appSlice.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
