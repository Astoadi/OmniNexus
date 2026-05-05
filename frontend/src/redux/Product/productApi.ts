import type { ApiResponse } from "../../types/ApiResponse";
import type { Product } from "../../types/Product";
import type { ProductDetails } from "../../types/ProductDetails";
import { appSlice } from "../apiSlice";

export const productApi = appSlice.injectEndpoints({
  endpoints: (builder) => ({
    allProducts: builder.query<ApiResponse<Array<Product>>, string | undefined>(
      {
        query: (cursor) => ({
          url: "/product/all",
          params: cursor ? { cursor } : {},
        }),
        keepUnusedDataFor: 0,
        serializeQueryArgs: ({ endpointName }) => {
          return endpointName;
        },
        forceRefetch: ({ currentArg, previousArg }) => {
          return currentArg !== previousArg;
        },
        merge: (currentCacheData, responseData, { arg }) => {
          if (!arg) return responseData;
          if (!currentCacheData || !currentCacheData.data) {
            return responseData;
          }
          const existingIds = new Set(
            currentCacheData.data.map((product) => product.id),
          );

          const uniqueNewProducts = responseData.data.filter(
            (newProduct) => !existingIds.has(newProduct.id),
          );
          return {
            ...responseData,
            data: [...currentCacheData.data, ...uniqueNewProducts],
            //nextCursor: responseData.nextCursor,
          };
        },
        providesTags: ["AllProducts"],
      },
    ),

    getProductByShop: builder.query<
      ApiResponse<Product[]>,
      { cursor: string | undefined; shopId: string }
    >({
      query: ({ cursor, shopId }) => ({
        url: `/product/${shopId}`,
        params: cursor ? { cursor } : {},
      }),
      serializeQueryArgs: ({ queryArgs }) => {
        return `getProductByShop-${queryArgs.shopId}`;
      },
      forceRefetch: ({ currentArg, previousArg }) => {
        return currentArg !== previousArg;
      },
      merge: (currentCacheData, responseData, { arg }) => {
        if (!arg.cursor) return responseData;
        if (!currentCacheData) {
          return responseData;
        }
        const existingIds = new Set(
          currentCacheData.data.map((product) => product.id),
        );

        const uniqueNewShops = responseData.data.filter(
          (newProduct) => !existingIds.has(newProduct.id),
        );
        return {
          ...currentCacheData,
          data: [...currentCacheData.data, ...uniqueNewShops],
          nextCursor: responseData.nextCursor,
        };
      },
      providesTags: (_, __, { shopId }) => [
        { type: "Product", id: shopId }, // Provides a tag for this specific shop
      ],
    }),
    //update product qty
    updateProductQty: builder.mutation<
      ApiResponse<Product>,
      { shopId: string; productId: string; newQty: number }
    >({
      query: ({ shopId, productId, newQty }) => ({
        url: `/product/updateQty/${shopId}/${productId}`,
        method: "PATCH",
        body: { newQty },
      }),
      invalidatesTags: (_, __, { shopId }) => [{ type: "Product", id: shopId }],
    }),
    //create product
    createProduct: builder.mutation<
      ApiResponse<Product>,
      { shopId: string; data: FormData }
    >({
      query: ({ shopId, data }) => ({
        url: `/product/addProduct/${shopId}`,
        method: "POST",
        body: data,
      }),
      invalidatesTags: (_, __, { shopId }) => [{ type: "Product", id: shopId }],
    }),
    searchProduct: builder.query<ApiResponse<Product[]>, string>({
      query: (name) => ({
        url: "/product/searchProduct",
        params: name ? { name } : {},
      }),
      keepUnusedDataFor: 0,
    }),
    getProductDetails: builder.query<ApiResponse<ProductDetails>, string>({
      query: (productId) => `/product/${productId}/details`,
      // Provides a specific tag so we can invalidate this product specifically if needed
      providesTags: (_, __, productId) => [{ type: "Product", id: productId }],
    }),
  }),
});

export const {
  useGetProductDetailsQuery,
  useSearchProductQuery,
  useCreateProductMutation,
  useGetProductByShopQuery,
  useUpdateProductQtyMutation,
  useAllProductsQuery,
} = productApi;
