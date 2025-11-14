import { configureStore } from "@reduxjs/toolkit";
import { authApi } from "../Api/autheApi";
import authReducer from "./authSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    [authApi.reducerPath]: authApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(authApi.middleware),
});

export type AuthoStore = typeof store;
export type AuthState = ReturnType<AuthoStore["getState"]>;
