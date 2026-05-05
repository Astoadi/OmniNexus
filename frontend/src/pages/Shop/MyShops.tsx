import { lazy, useRef, useState } from "react";
const ErrorComp = lazy(() => import("../../components/ErrorComp"));
const LoadingComp = lazy(() => import("../../components/LoadingComp"));
const ShopComp = lazy(() => import("../../components/Shop"));
import {
  useAllUserShopsQuery,
  useUpdateShopImageMutation,
} from "../../redux/Shop/shopApi";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MyShops = () => {
  const navigate = useNavigate();
  const [cursor, setCursor] = useState<string | undefined>(undefined);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeShopId, setActiveShopId] = useState<string | null>(null);

  const [updateImage, { isLoading: isUpdatingImage }] =
    useUpdateShopImageMutation();

  const handleTriggerUpload = (id: string) => {
    setActiveShopId(id);
    fileInputRef.current?.click();
  };

  const onFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file && activeShopId) {
      const formData = new FormData();
      formData.append("shopImage", file);

      try {
        await updateImage({
          shopId: activeShopId,
          formData,
        }).unwrap();
      } catch (err) {
        console.error("Failed to update phygital assets:", err);
      } finally {
        setActiveShopId(null);
        e.target.value = "";
      }
    }
  };
  const { data, isLoading, isFetching, isError } = useAllUserShopsQuery(cursor);

  if (isLoading) {
    return <LoadingComp />;
  }

  if (isError) {
    return <ErrorComp />;
  }

  const allUserShops = data?.data || [];
  return (
    <div>
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            My Shops
          </h1>
          <p className="text-gray-500 mt-2">
            Showing {allUserShops.length} Shop
          </p>
        </div>
      </div>
      <input
        type="file"
        className="hidden"
        ref={fileInputRef}
        onChange={onFileSelect}
        accept="image/*"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {allUserShops.map((shop) => (
          <div
            key={shop.shopId}
            className="relative group p-1 border border-gray-100 rounded-[2rem] hover:border-gray-300 transition-colors duration-300"
          >
            <button
              title="change image"
              onClick={() => handleTriggerUpload(shop.shopId)}
              className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-indigo-600 hover:text-white"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            </button>
            <ShopComp shop={shop} />
            <button
              title=""
              onClick={() => navigate(`/shop/myShops/${shop.shopId}`)}
              className="absolute bottom-4 right-4 flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 transition-all active:scale-95 bg-white/90 px-4 py-2 rounded-full shadow-md z-20"
            >
              Visit
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
            {isUpdatingImage && activeShopId === shop.shopId && (
              <div className="absolute inset-0 bg-white/60 flex items-center justify-center rounded-[2rem] z-30">
                <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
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
                Show More Shops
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

export default MyShops;
