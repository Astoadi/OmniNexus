import type { ApiResponse } from "../../types/ApiResponse";
import type { User } from "../../types/User";
import { appSlice } from "../apiSlice";

export const userApi = appSlice.injectEndpoints({
  endpoints: (builder) => ({
    // Fetch current authenticated user profile
    getProfile: builder.query<ApiResponse<User>, void>({
      query: () => "/user/profile",
      providesTags: ["User"],
    }),
    // Update user profile details
    updateProfile: builder.mutation<ApiResponse<User>, { name?: string; email?: string }>({
      query: (body) => ({
        url: "/user/profile",
        method: "PATCH",
        body,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const { useGetProfileQuery, useUpdateProfileMutation } = userApi;
