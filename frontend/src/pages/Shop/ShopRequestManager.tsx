import { Check, Loader2, Store, X } from "lucide-react";
import React, { useState } from "react";
import { toast } from "react-hot-toast";
import {
  useGetMallShopsByStatusQuery,
  useUpdateShopStatusMutation,
} from "../../redux/Shop/shopApi";

interface Props {
  mallId: string;
}

const ShopRequestManager: React.FC<Props> = ({ mallId }) => {
  const [cursor, setCursor] = useState<string | undefined>(undefined);

  // 1. Fetch Pending Requests
  const { data, isLoading, isFetching } = useGetMallShopsByStatusQuery({
    mallId,
    status: "pending",
    cursor,
  });

  // 2. Mutation for Status Update
  const [updateStatus, { isLoading: isUpdating }] =
    useUpdateShopStatusMutation();

  const shops = data?.data || [];

  const handleAction = async (
    shopId: string,
    action: "confirmed" | "cancelled",
  ) => {
    try {
      await updateStatus({
        mallId,
        shopId,
        newStatus: action,
      }).unwrap();

      toast.success(
        action === "confirmed" ? "Shop Accepted!" : "Shop Rejected",
      );
    } catch (err) {
      toast.error("Failed to update shop status", err);
    }
  };

  if (isLoading)
    return <div className="p-10 animate-pulse bg-slate-50 rounded-3xl h-64" />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tight">
          Pending Requests
        </h2>
        <span className="bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-xs font-bold">
          {shops.length} total
        </span>
      </div>

      {shops.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-[2.5rem] p-12 text-center">
          <Store className="mx-auto text-slate-200 mb-4" size={48} />
          <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">
            No pending shop requests for this mall
          </p>
        </div>
      ) : (
        <div className="grid gap-4">
          {shops.map((shop) => (
            <div
              key={shop.shopId}
              className="bg-white p-6 rounded-[2rem] border border-slate-100 flex items-center gap-6 group hover:shadow-xl hover:shadow-slate-100 transition-all duration-500"
            >
              <img
                src={shop.shopImage}
                alt={shop.shopName}
                className="w-20 h-20 rounded-2xl object-cover shadow-sm"
              />

              <div className="flex-1">
                <h3 className="font-black text-slate-900 text-lg uppercase">
                  {shop.shopName}
                </h3>
                <p className="text-slate-500 text-sm line-clamp-1 mb-2">
                  {shop.shopAbout}
                </p>
                <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                  Requested: {new Date(shop.createdAt).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-2">
                {/* Reject Button */}
                <button
                  onClick={() => handleAction(shop.shopId, "cancelled")}
                  disabled={isUpdating}
                  className="p-4 bg-red-50 text-red-500 rounded-2xl hover:bg-red-500 hover:text-white transition-all active:scale-95"
                  title="Reject Shop"
                >
                  <X size={20} />
                </button>

                {/* Accept Button */}
                <button
                  onClick={() => handleAction(shop.shopId, "confirmed")}
                  disabled={isUpdating}
                  className="p-4 bg-green-50 text-green-500 rounded-2xl hover:bg-green-500 hover:text-white transition-all active:scale-95"
                  title="Accept Shop"
                >
                  {isUpdating ? (
                    <Loader2 className="animate-spin" size={20} />
                  ) : (
                    <Check size={20} />
                  )}
                </button>
              </div>
            </div>
          ))}

          {/* Load More for Infinite Scroll */}
          {data?.nextCursor && (
            <button
              onClick={() => setCursor(data.nextCursor)}
              disabled={isFetching}
              className="w-full py-4 text-xs font-black text-slate-400 uppercase tracking-[0.3em] hover:text-indigo-600 transition-colors"
            >
              {isFetching ? "Loading Logic..." : "Load More Requests"}
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ShopRequestManager;
