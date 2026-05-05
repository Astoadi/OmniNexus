import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import { logout, updateToken } from "./Auth/authSlice";

interface RefreshResponse {
  message: string;
  accessToken: string;
  user: {
    id: string;
    role: string;
  };
}

const BASE_URL = "http://localhost:8080";

//const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const baseQuery = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
  credentials: "include",
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);
  if (result.error && result.error.status === 401) {
    // Attempt to get a new token
    const refreshResult = await baseQuery(
      { url: "/auth/refresh", method: "POST" },
      api,
      extraOptions,
    );

    if (refreshResult.data) {
      // Cast the data to our interface safely
      const data = refreshResult.data as RefreshResponse;

      // Update the Redux store with the new token
      api.dispatch(updateToken({ accessToken: data.accessToken }));

      // Retry the original request
      result = await baseQuery(args, api, extraOptions);
    } else {
      // Refresh failed (e.g., refresh token expired)
      api.dispatch(logout());
    }
  }
  //await pause(1500);
  return result;
};

export const appSlice = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    "User",
    "Mall",
    "Shop",
    "Product",
    "Cart",
    "Auth",
    "User",
    "AllProducts",
    "AllMalls",
    "AllUserShops",
    "ProductByShop",
    "AllUserMalls",
    "ShopAnalytics",
    "Orders",
    "ManagedShops"
  ],
  endpoints: () => ({}),
});
