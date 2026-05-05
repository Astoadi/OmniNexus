import type { ApiResponse } from "../../types/ApiResponse";
import type { Mall } from "../../types/Mall";
import type { MallAnalyticsResponse } from "../../types/MallStats";
import { appSlice } from "../apiSlice";

export const mallApi = appSlice.injectEndpoints({
  endpoints: (builder) => ({
    //get all malls
    allMalls: builder.query<ApiResponse<Array<Mall>>, string | undefined>({
      query: (cursor) => ({
        url: "/mall/all_malls",
        params: cursor ? { cursor } : {},
      }),
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },
      forceRefetch: ({ currentArg, previousArg }) => {
        return currentArg !== previousArg;
      },
      merge: (currentCacheData, responseData) => {
        if (currentCacheData) {
          currentCacheData.data.push(...responseData.data);
          currentCacheData.nextCursor = responseData.nextCursor;
        }
        return currentCacheData;
      },
      providesTags: ["AllMalls"],
    }),
    //get mall by id
    getMallById: builder.query<ApiResponse<Mall>, string | undefined>({
      query: (mallId) => `/mall/m/${mallId}`,
      providesTags: (_, __, id) => [{ type: "AllMalls", id }],
    }),
    //update mall image
    updateMallImage: builder.mutation<
      ApiResponse<Mall>,
      { mallId: string; formData: FormData }
    >({
      query: ({ mallId, formData }) => ({
        url: `/mall/updateMallImage/${mallId}`,
        method: "PATCH",
        body: formData,
      }),
      invalidatesTags: ["Mall", "AllMalls"], // This refreshes your list automatically
    }),
    //getting all user malls
    allUserMalls: builder.query<ApiResponse<Mall[]>, string | undefined>({
      query: (cursor) => ({
        url: "/mall/my_malls",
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
          currentCacheData.data.map((mall) => mall.id),
        );

        const uniqueNewMalls = responseData.data.filter(
          (newMall) => !existingIds.has(newMall.id),
        );
        return {
          ...currentCacheData,
          data: [...currentCacheData.data, ...uniqueNewMalls],
          nextCursor: responseData.nextCursor,
        };
      },
      providesTags: ["Mall", "AllUserMalls"],
    }),
    // Inside your mallApi.ts endpoints
    createMall: builder.mutation<
      ApiResponse<Mall>,
      { name: string; location: string; about: string }
    >({
      query: (newMall) => ({
        url: "/mall/create_mall",
        method: "POST",
        body: newMall, // This sends as application/json automatically
      }),
      invalidatesTags: ["Mall", "AllMalls"],
    }),
    //search Mall
    searchMall: builder.query<ApiResponse<Mall[]>, string>({
      query: (name) => ({
        url: "/mall/searchMall",
        params: name ? { name } : {},
      }),
      keepUnusedDataFor: 0,
    }),
    getMallAnalytics: builder.query<ApiResponse<MallAnalyticsResponse>, void>({
      query: () => "/mall/analytics/dashboard",
      providesTags: ["Shop", "Cart", "Mall"],
    }),
    //accepting/rejecting all pending requests
  }),
});

export const {
  useGetMallAnalyticsQuery,
  useSearchMallQuery,
  useCreateMallMutation,
  useUpdateMallImageMutation,
  useAllMallsQuery,
  useGetMallByIdQuery,
  useAllUserMallsQuery,
} = mallApi;
