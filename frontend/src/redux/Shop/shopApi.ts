import type { ApiResponse } from "../../types/ApiResponse";
import type { InventoryStat, PurchaseIntent } from "../../types/InventoryStat";
import type { Shop } from "../../types/Shop";
import { appSlice } from "../apiSlice";

export const shopApi = appSlice.injectEndpoints({
  endpoints: (builder) => ({
    allUserShops: builder.query<ApiResponse<Shop[]>, string | undefined>({
      query: (cursor) => ({
        url: "/shop/myShops",
        params: cursor ? { cursor } : {},
      }),
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      forceRefetch: ({ currentArg, previousArg }) => {
        return currentArg !== previousArg;
      },
      merge: (currentCacheData, responseData) => {
        if (!currentCacheData) {
          return responseData;
        }
        const existingIds = new Set(
          currentCacheData.data.map((shop) => shop.shopId),
        );

        const uniqueNewShops = responseData.data.filter(
          (newShop) => !existingIds.has(newShop.shopId),
        );
        return {
          ...currentCacheData,
          data: [...currentCacheData.data, ...uniqueNewShops],
          nextCursor: responseData.nextCursor,
        };
      },
      providesTags: ["AllUserShops", "Shop"],
    }),
    //getting all shops by mall id
    getMallShopsByMallId: builder.query<
      ApiResponse<Shop[]>,
      { mallId: string; cursor?: string }
    >({
      query: ({ mallId, cursor }) => ({
        url: `/shop/${mallId}/shops`,
        params: cursor ? { cursor } : {},
      }),
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        // We include mallId so different malls don't share the same cache list
        return `${endpointName}-${queryArgs.mallId}`;
      },
      merge: (currentCacheData, responseData) => {
        if (!currentCacheData) {
          return responseData;
        }
        const existingIds = new Set(
          currentCacheData.data.map((shop) => shop.shopId),
        );

        const uniqueNewShops = responseData.data.filter(
          (newShop) => !existingIds.has(newShop.shopId),
        );
        return {
          ...currentCacheData,
          data: [...currentCacheData.data, ...uniqueNewShops],
          nextCursor: responseData.nextCursor,
        };
      },
      forceRefetch: ({ currentArg, previousArg }) => currentArg !== previousArg,
      providesTags: ["Shop"],
    }),

    //updating the shop image
    updateShopImage: builder.mutation<
      ApiResponse<Shop>,
      { shopId: string; formData: FormData }
    >({
      query: ({ shopId, formData }) => ({
        url: `/shop/updateShopImage/${shopId}`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: ["AllUserShops", "Shop"], // This refreshes your list automatically
    }),

    // shopApi.ts
    createShop: builder.mutation<
      ApiResponse<Shop>,
      { name: string; about: string; mallId: string }
    >({
      query: (newShop) => ({
        url: "/shop/createShop",
        method: "POST",
        body: {
          ...newShop,
          status: "pending",
        },
      }),
      invalidatesTags: ["Shop"],
    }),
    getShopById: builder.query<ApiResponse<Shop>, string>({
      query: (shopId) => `/shop/${shopId}`,
      providesTags: ["Shop"],
    }),
    //getting all pending request of a mall
    gettingPendingRequestInMall: builder.query<
      ApiResponse<Shop[]>,
      { cursor: string | undefined; mallId: string }
    >({
      query: ({ cursor, mallId }) => ({
        url: `/shop/shops/${mallId}`,
        params: {
          status: "pending",
          ...(cursor ? { cursor } : {}),
        },
      }),
      serializeQueryArgs: ({ endpointName, queryArgs }) => {
        // We include mallId so different malls don't share the same cache list
        return `${endpointName}-${queryArgs.mallId}`;
      },
      merge: (currentCacheData, responseData) => {
        if (!currentCacheData) {
          return responseData;
        }
        const existingIds = new Set(
          currentCacheData.data.map((shop) => shop.shopId),
        );

        const uniqueNewShops = responseData.data.filter(
          (newShop) => !existingIds.has(newShop.shopId),
        );
        return {
          ...currentCacheData,
          data: [...currentCacheData.data, ...uniqueNewShops],
          nextCursor: responseData.nextCursor,
        };
      },
      forceRefetch: ({ currentArg, previousArg }) => currentArg !== previousArg,
      providesTags: (_, __, { mallId }) => [
        { type: "Shop", id: mallId }, // Provides a tag for this specific shop
      ],
    }),
    //Search shop
    searchShop: builder.query<ApiResponse<Shop[]>, string>({
      query: (name) => ({
        url: "/shop/searchShop",
        params: name ? { name } : {},
      }),
      keepUnusedDataFor: 0,
    }),
    getOwnerAnalytics: builder.query<ApiResponse<InventoryStat[]>, void>({
      query: () => "/shop/analytics/inventory",
      // Re-fetches data if any product or shop-level changes occur
      providesTags: ["ShopAnalytics", "Product"],
    }),
    getPurchaseIntent: builder.query<ApiResponse<PurchaseIntent[]>, void>({
      query: () => "/shop/analytics/intent",
      providesTags: ["Cart", "Product"],
    }),
    //accepting or rejecting the shop request
  }),
});

export const {
  useGetPurchaseIntentQuery,
  useGetOwnerAnalyticsQuery,
  useSearchShopQuery,
  useGetShopByIdQuery,
  useUpdateShopImageMutation,
  useAllUserShopsQuery,
  useGetMallShopsByMallIdQuery,
  useCreateShopMutation,
} = shopApi;
