import { lazy, useRef, useState } from "react";
const ErrorComp = lazy(() => import("../../components/ErrorComp"));
const LoadingComp = lazy(() => import("../../components/LoadingComp"));
// Assuming you have a MallComp or you can reuse ShopComp if the props are similar
const MallComp = lazy(() => import("../../components/Mall"));

import {
  useAllUserMallsQuery,
  useUpdateMallImageMutation,
} from "../../redux/Mall/mallApi"; // Updated path
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MyMalls = () => {
  const navigate = useNavigate();
  const [cursor, setCursor] = useState<string | undefined>(undefined);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeMallId, setActiveMallId] = useState<string | null>(null);

  // Use the Mall mutation
  const [updateImage, { isLoading: isUpdatingImage }] =
    useUpdateMallImageMutation();

  const handleTriggerUpload = (id: string) => {
    setActiveMallId(id);
    fileInputRef.current?.click();
  };

  const onFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];

    if (file && activeMallId) {
      const formData = new FormData();
      formData.append("mallImage", file);

      try {
        await updateImage({
          mallId: activeMallId,
          formData,
        }).unwrap();
      } catch (err) {
        console.error("Failed to update mall image:", err);
      } finally {
        setActiveMallId(null);
        e.target.value = "";
      }
    }
  };

  // Use the AllUserMalls query
  const { data, isLoading, isFetching, isError } = useAllUserMallsQuery(cursor);

  if (isLoading && !cursor) {
    return <LoadingComp />;
  }

  if (isError) {
    return <ErrorComp />;
  }

  const allUserMalls = data?.data || [];

  return (
    <div>
      <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between border-b border-gray-200 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            My Malls
          </h1>
          <p className="text-gray-500 mt-2">
            Showing {allUserMalls.length} Malls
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
        {allUserMalls.map((mall) => (
          <div
            key={mall.id} // Mall API uses .id instead of .shopId
            className="relative group p-1 border border-gray-100 rounded-[2rem] hover:border-gray-300 transition-colors duration-300"
          >
            <button
              title="change image"
              onClick={() => handleTriggerUpload(mall.id)}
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

            {/* Pass mall data to your component */}
            <MallComp malls={mall} />

            <button
              onClick={() => navigate(`/malls/${mall.id}`)} // Updated route
              className="absolute bottom-4 right-4 flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 transition-all active:scale-95 bg-white/90 px-4 py-2 rounded-full shadow-md z-20"
            >
              Visit
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>

            <button
              onClick={() => navigate(`/mall/pendingRequest/${mall.id}`)} // Updated route
              className="absolute bottom-4 left-5 flex items-center gap-1.5 text-sm font-bold text-blue-600 hover:text-blue-700 transition-all active:scale-95 bg-white/90 px-4 py-2 rounded-full shadow-md z-20"
            >
              See Pending Requests
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>

            {isUpdatingImage && activeMallId === mall.id && (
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
                Updating List...
              </span>
            ) : (
              <>
                Show More Malls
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
        </div>
      )}
    </div>
  );
};

export default MyMalls;
