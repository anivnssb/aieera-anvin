import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { LoginResponse } from "../types";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    credentials: "include",
  }),

  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, { email: string; password: string }>(
      {
        query: (body) => ({
          url: "/Auth/login",
          method: "POST",
          body,
        }),
      }
    ),

    verify: builder.query<LoginResponse, void>({
      query: () => "/Auth/verify",
    }),

    logout: builder.mutation<{ message: string }, void>({
      query: () => ({
        url: "/Auth/logout",
        method: "POST",
      }),
    }),
  }),
});

export const { useLoginMutation, useVerifyQuery, useLogoutMutation } = authApi;
