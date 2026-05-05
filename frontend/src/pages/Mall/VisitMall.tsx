import { Skeleton } from "boneyard-js/react";
import { ArrowRight, ShoppingBag, Store } from "lucide-react";
import { lazy, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useGetMallByIdQuery } from "../../redux/Mall/mallApi";
import { useGetMallShopsByMallIdQuery } from "../../redux/Shop/shopApi";
const ErrorComp = lazy(() => import("../../components/ErrorComp"));
const MallComp = lazy(() => import("../../components/Mall"));
const ShopComp = lazy(() => import("../../components/Shop"));

const VisitMall = () => {
  const { mallId } = useParams();
  const navigate = useNavigate();
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  //const { showSnackbar } = useSnackbar();
  const {
    data: mallResponse,
    isError: isMallError,
    isLoading: isMallLoading,
  } = useGetMallByIdQuery(mallId as string);
  const {
    data: shopResponse,
    isError: isShopError,
    isLoading: isShopLoading,
    isFetching: isShopFetching,
  } = useGetMallShopsByMallIdQuery({ mallId, cursor });
  if (isMallError || isShopError) {
    return <ErrorComp />;
  }

  const mall = mallResponse?.data;
  const shops = shopResponse?.data || [];
  //showSnackbar(mallResponse?.message, "success");
  return (
    <div className="max-w-[1440px] mx-auto px-6 py-10 min-h-screen bg-[#fafafa]">
      {/* Mall Brand Header Section */}
      <section className="mb-12">
        <Skeleton
          fixture={
            <MallComp
              malls={{
                id: "mall_77_nexus",
                name: "Omni Nexus Prime",
                location: "Sector 62, Digital Enclave, Cyber City",
                about:
                  "A premier phygital destination blending ultra-luxury physical retail with seamless digital integration. Features automated concierge services and immersive AR storefronts.",
                imageUrl:
                  "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&q=80&w=1000",
                imagePublicId: "malls/omni_nexus_prime_01",
                ownerId: "user_dev_aditya_01",
                createdAt: new Date("2026-05-04T10:00:00Z"),
              }}
            />
          }
          name="mall-header"
          loading={isMallLoading}
        >
          <div className="bg-white rounded-[3rem] p-2 shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 min-h-[400px]">
            {mall && <MallComp malls={mall} />}
          </div>
        </Skeleton>
      </section>

      {/* Section Divider & Title */}
      <div className="flex items-center justify-between mb-10 px-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Store className="w-4 h-4 text-indigo-600" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-600">
              Available
            </span>
          </div>
          <h2 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">
            Featured <span className="text-indigo-600">Shops</span>
          </h2>
        </div>
        <div className="h-[2px] flex-1 bg-gray-100 mx-8 hidden md:block" />
        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest">
          {shops.length} Destinations
        </span>
      </div>

      {/* Shops Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {isShopLoading ? (
          // Shop Loading Skeletons
          Array.from({ length: 6 }).map((_, i) => (
            <div
              key={`shop-skel-${i}`}
              className="h-[300px] rounded-[2.5rem] bg-white animate-pulse border border-gray-50 shadow-sm"
            />
          ))
        ) : shops.length > 0 ? (
          shops.map((shop) => (
            <div
              key={shop.shopId}
              className="relative group min-h-[400px] bg-white p-4 rounded-[2.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.02)] border border-gray-100 hover:border-indigo-100 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] transition-all duration-500"
            >
              <ShopComp shop={shop} />
              <button
                title=""
                onClick={() => navigate(`/customer/${shop.shopId}`)}
                className="absolute bottom-4 right-4 flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 transition-all active:scale-95 bg-white/90 px-4 py-2 rounded-full shadow-md z-20"
              >
                Visit
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
          ))
        ) : (
          // Empty State
          <div className="col-span-full py-20 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-4 text-gray-300">
              <ShoppingBag size={40} />
            </div>
            <h3 className="text-xl font-bold text-gray-900">
              No shops found here yet
            </h3>
            <p className="text-gray-500 max-w-xs mt-2">
              We're still populating this phygital destination with premium
              brands.
            </p>
          </div>
        )}
      </div>

      {/* Pagination Section */}
      {shopResponse?.nextCursor && (
        <div className="mt-20 flex flex-col items-center">
          <button
            className="group relative flex items-center gap-4 bg-gray-900 text-white px-12 py-5 rounded-2xl font-bold hover:bg-indigo-600 transition-all duration-300 shadow-2xl shadow-indigo-100 active:scale-95 disabled:bg-gray-400"
            disabled={isShopFetching}
            onClick={() => setCursor(shopResponse.nextCursor)}
          >
            {isShopFetching ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Syncing Storefronts...</span>
              </div>
            ) : (
              <>
                <span>Load More Shops</span>
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </>
            )}
          </button>
          <p className="mt-6 text-[10px] font-black text-gray-400 tracking-[0.3em] uppercase">
            Secure phygital handshake active
          </p>
        </div>
      )}
    </div>
  );
};

export default VisitMall;
