import { appSlice } from "../apiSlice";
import { setCredentials } from "./authSlice";

export const authApi = appSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
      async onQueryStarted(_, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          dispatch(
            setCredentials({ accessToken: data.accessToken, user: data.user }),
          );
          localStorage.setItem("token", data.accessToken);
          localStorage.setItem("user", JSON.stringify(data.user));
        } catch (err) {
          console.log("Login Failed", err);
        }
      },
    }),
    signup: builder.mutation({
      query: (credentials) => ({
        url: "/auth/reg",
        method: "POST",
        body: credentials,
      }),
    }),
  }),
});

export const { useLoginMutation, useSignupMutation } = authApi;
