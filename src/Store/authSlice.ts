// src/store/authSlice.ts
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { UserInfo } from "../types";

interface AuthState {
  user?: UserInfo;
  status: "idle" | "loading" | "authenticated" | "unauthenticated";
}

const initialState: AuthState = {
  user: undefined,
  status: "idle",
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<UserInfo | undefined>) => {
      state.user = action.payload;
      state.status = action.payload?.role ? "authenticated" : "unauthenticated";
    },
    setLoading: (state) => {
      state.status = "loading";
    },
  },
});

export const { setUser, setLoading } = authSlice.actions;
export default authSlice.reducer;
