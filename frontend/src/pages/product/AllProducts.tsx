import { Skeleton } from "boneyard-js/react";
import { lazy, useState } from "react";
const ErrorComp = lazy(() => import("../../components/ErrorComp"));
const ProductComp = lazy(() => import("../../components/Product"));
import { useAllProductsQuery } from "../../redux/Product/productApi";

const AllProducts = () => {
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  // 1. Destructure 'data' with a default empty array to prevent map errors
  const { data, isLoading, isFetching, isError } = useAllProductsQuery(cursor);

  // if (isLoading) {
  //   return <LoadingComp />;
  // }

  if (isError) {
    return <ErrorComp />;
  }

  const allProducts = data?.data || [];

  return (
    <div className="max-w-[1400px] mx-auto px-6 py-10 min-h-screen">
      {/* Header Section */}
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Our Products
          </h1>
          <p className="text-gray-500 mt-2">
            Showing {allProducts.length} items from global malls
          </p>
        </div>
      </div>

      {/* Grid Section - Increased Gap for "Good Space" */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-12">
        {isLoading
          ? // 1. If loading, show a static grid of 8 Skeletons
            Array.from({ length: 8 }).map((_, i) => (
              <div
                key={`skeleton-${i}`}
                className="p-1 border border-gray-100 rounded-[2rem]"
              >
                <Skeleton
                  name="prouductItemsComp"
                  loading={isLoading}
                  fixture={
                    <ProductComp
                      product={{
                        id: "fixture",
                        name: "Loading Product Name",
                        imageUrl: "",
                        imagePublicId: "",
                        description:
                          "This is a placeholder description for the skeleton.",
                        price: 0,
                        qty: 0,
                        category: "toys",
                        shopId: "",
                        createdAt: new Date(),
                      }}
                    />
                  }
                >
                  {/* A placeholder div to give the skeleton initial volume */}
                  <div className="h-[400px] w-full" />
                </Skeleton>
              </div>
            ))
          : // 2. Once loaded, map the real products
            allProducts.map((product) => (
              <div
                key={product.id}
                className="p-1 border border-gray-100 rounded-[2rem] hover:border-gray-300 transition-colors duration-300"
              >
                <ProductComp product={product} />
              </div>
            ))}
      </div>

      {/* Pagination Section */}
      {data?.nextCursor && (
        <div className="mt-20 flex flex-col items-center border-t border-gray-100 pt-10">
          <button
            className="group flex items-center gap-3 bg-white border-2 border-gray-900 text-gray-900 px-8 py-3 rounded-full font-bold hover:bg-gray-900 hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={isFetching}
            onClick={() => setCursor(data.nextCursor)}
          >
            {isFetching ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                Updating Catalog...
              </span>
            ) : (
              <>
                Show More Products
                <svg
                  className="w-4 h-4 transform group-hover:translate-y-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </>
            )}
          </button>
          <p className="text-xs text-gray-400 mt-4 font-medium uppercase tracking-widest">
            End of Current Page
          </p>
        </div>
      )}
    </div>
  );
};

export default AllProducts;
