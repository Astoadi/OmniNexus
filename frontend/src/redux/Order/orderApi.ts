import type { ApiResponse } from "../../types/ApiResponse";
import type { Order } from "../../types/Order";
import { appSlice } from "../apiSlice";

export const orderApi = appSlice.injectEndpoints({
  endpoints: (builder) => ({
    placeOrder: builder.mutation<
      ApiResponse<Order>,
      { type: "normal" | "prebook" }
    >({
      query: (body) => ({
        url: "/order/checkout",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Orders", "Cart"],
    }),
    getMyOrders: builder.query<ApiResponse<Order[]>, void>({
      query: () => "/order/my-orders",
      providesTags: ["Orders"],
    }),
  }),
});

export const { useGetMyOrdersQuery, usePlaceOrderMutation } = orderApi;
