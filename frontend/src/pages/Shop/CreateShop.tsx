import { ArrowRight, Loader2, MapPin, Plus } from "lucide-react";
import { lazy, useState } from "react";
const ErrorComp = lazy(() => import("../../components/ErrorComp"));
import { useAllMallsQuery } from "../../redux/Mall/mallApi";
import { useCreateShopMutation } from "../../redux/Shop/shopApi";

const CreateShopPage = () => {
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const {
    data: mallsResponse,
    isLoading,
    isError,
    isFetching,
  } = useAllMallsQuery(cursor);
  const [createShop, { isLoading: isCreating }] = useCreateShopMutation();

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMall, setSelectedMall] = useState<{
    id: string;
    name: string;
  } | null>(null);
  const [formData, setFormData] = useState({ name: "", about: "" });

  if (isError) return <ErrorComp />;

  const malls = mallsResponse?.data || [];

  const handleOpenModal = (mallId: string, mallName: string) => {
    setSelectedMall({ id: mallId, name: mallName });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMall) return;

    try {
      await createShop({
        name: formData.name,
        about: formData.about,
        mallId: selectedMall.id,
      }).unwrap();

      setIsModalOpen(false);
      setFormData({ name: "", about: "" });
      alert("Shop request submitted successfully!");
    } catch (err) {
      console.error("Failed to join mall:", err);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">
          Expand Your <span className="text-indigo-600">Empire</span>
        </h1>
        <p className="text-gray-500 mt-2">
          Select a premium phygital destination to establish your shop.
        </p>
      </header>

      {/* Malls List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {isLoading
          ? [1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-64 bg-gray-100 animate-pulse rounded-[2rem]"
              />
            ))
          : malls.map((mall) => (
              <div
                key={mall.id}
                className="bg-white border border-gray-100 p-6 rounded-[2.5rem] shadow-sm hover:shadow-xl transition-all group"
              >
                <div className="h-40 bg-gray-50 rounded-2xl mb-4 overflow-hidden">
                  {mall.imageUrl && (
                    <img
                      src={mall.imageUrl}
                      alt={mall.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                </div>
                <h3 className="text-xl font-bold text-gray-900">{mall.name}</h3>
                <div className="flex items-center gap-2 text-gray-500 text-sm mt-1 mb-6">
                  <MapPin size={14} /> {mall.location}
                </div>
                <button
                  onClick={() => handleOpenModal(mall.id, mall.name)}
                  className="w-full py-4 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-600 transition-colors"
                >
                  <Plus size={18} /> Join Mall
                </button>
              </div>
            ))}
      </div>
      {mallsResponse?.nextCursor && (
        <div className="mt-24 flex flex-col items-center">
          <button
            className="group relative flex items-center gap-4 bg-gray-900 text-white px-12 py-5 rounded-2xl font-bold hover:bg-indigo-600 transition-all duration-300 shadow-2xl shadow-indigo-100 active:scale-95 disabled:bg-gray-400"
            disabled={isFetching}
            onClick={() => setCursor(mallsResponse.nextCursor)}
          >
            {isFetching ? (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Syncing Data...</span>
              </div>
            ) : (
              <>
                <span>Load More Destinations</span>
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </>
            )}
          </button>

          <p className="mt-6 text-sm font-bold text-gray-400 tracking-tighter uppercase">
            {isFetching
              ? "Establishing Secure Connection..."
              : "End of current listings"}
          </p>
        </div>
      )}

      {/* Join Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-[2.5rem] p-8 shadow-2xl animate-in fade-in zoom-in duration-300">
            <h2 className="text-2xl font-black text-gray-900 mb-2">
              Establish Shop
            </h2>
            <p className="text-gray-500 text-sm mb-6">
              You are joining{" "}
              <span className="font-bold text-indigo-600">
                {selectedMall?.name}
              </span>
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">
                  Shop Name
                </label>
                <input
                  required
                  className="w-full mt-1 px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="e.g. Nexus Electronics"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label className="text-xs font-black uppercase tracking-widest text-gray-400">
                  About Shop
                </label>
                <textarea
                  required
                  rows={3}
                  className="w-full mt-1 px-5 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-indigo-500 transition-all"
                  placeholder="Tell us about your phygital offerings..."
                  value={formData.about}
                  onChange={(e) =>
                    setFormData({ ...formData, about: e.target.value })
                  }
                />
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 py-4 font-bold text-gray-500 hover:bg-gray-100 rounded-2xl transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreating}
                  className="flex-[2] py-4 bg-indigo-600 text-white font-bold rounded-2xl flex items-center justify-center gap-2 hover:bg-indigo-700 transition-colors disabled:bg-indigo-300"
                >
                  {isCreating ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    "Request Join"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateShopPage;
