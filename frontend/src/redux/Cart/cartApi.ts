import type { ApiResponse } from "../../types/ApiResponse";
import type { CartItem } from "../../types/cartItems";
import { appSlice } from "../apiSlice";

export const cartApi = appSlice.injectEndpoints({
  endpoints: (builder) => ({
    // GET: Fetch user cart
    getCart: builder.query<ApiResponse<CartItem[]>, void>({
      query: () => "/cart/myCart", // Matches getMyCartController route
      providesTags: ["Cart"],
    }),
    // POST: Add item to cart
    addToCart: builder.mutation<
      ApiResponse<null>,
      { productId: string; quantity: number }
    >({
      query: (body) => ({
        url: "/cart/addCart",
        method: "POST",
        body,
      }),
      invalidatesTags: ["Cart"],
    }),
    // DELETE: Remove item from cart
    // 1. Remove Item: Matches cartRouter.delete("/delCartItem/:cartItemId", ...)
    removeCartItem: builder.mutation<ApiResponse<null>, string>({
      query: (cartItemId) => ({
        url: `/cart/delCartItem/${cartItemId}`, // cartItemId moved to URL params
        method: "DELETE",
      }),
      invalidatesTags: ["Cart"],
    }),

    // 2. Change Qty: Matches cartRouter.patch("/changeQty/:cartItemId", ...)
    updateCartQty: builder.mutation<
      ApiResponse<null>,
      { cartItemId: string; newQty: number }
    >({
      query: ({ cartItemId, newQty }) => ({
        url: `/cart/changeQty/${cartItemId}`, // URL updated to match backend route
        method: "PATCH",
        body: { newQty }, // keep newQty in body as per your controller
      }),
      invalidatesTags: ["Cart"],
    }),
  }),
});

export const {
  useGetCartQuery,
  useAddToCartMutation,
  useRemoveCartItemMutation,
  useUpdateCartQtyMutation,
} = cartApi;
