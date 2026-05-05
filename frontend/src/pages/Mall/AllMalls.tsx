import { Skeleton } from "boneyard-js/react";
import { lazy, useState } from "react";
const ErrorComp = lazy(() => import("../../components/ErrorComp"));
const MallComp = lazy(() => import("../../components/Mall"));
import { useAllMallsQuery } from "../../redux/Mall/mallApi";
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

const AllMalls = () => {
  const [cursor, setCursor] = useState<string | undefined>(undefined);
  const { data, isLoading, isFetching, isError } = useAllMallsQuery(cursor);

  if (isError) return <ErrorComp />;

  const allMalls = data?.data || [];

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-16 min-h-screen bg-[#fafafa]">
      {/* Page Header */}
      <header className="mb-16 relative">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="text-indigo-600 w-5 h-5" />
          <span className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">
            Premium Destinations
          </span>
        </div>
        <h1 className="text-5xl md:text-6xl font-black text-gray-900 tracking-tighter uppercase leading-none">
          Explore{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
            Malls
          </span>
        </h1>
        <p className="text-gray-500 mt-4 text-xl max-w-2xl font-medium">
          Discover the future of retail through our curated phygital shopping
          centers.
        </p>
      </header>

      {/* Mall Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {isLoading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div
                key={`skeleton-${i}`}
                className="bg-white rounded-[2.5rem] p-4 shadow-sm"
              >
                <Skeleton
                  name="mallItemComp"
                  loading={true}
                  className="rounded-[2rem] overflow-hidden"
                >
                  <div className="h-[450px] w-full bg-gray-50" />
                </Skeleton>
              </div>
            ))
          : allMalls.map((mall) => (
              <div
                key={mall.id}
                className="group relative bg-white p-4 rounded-[2.5rem] shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] transition-all duration-500 transform hover:-translate-y-2 border border-gray-50"
              >
                <div className="relative overflow-hidden rounded-[2rem]">
                  <MallComp malls={mall} />

                  {/* Subtle Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                </div>

                {/* Action Section */}
                <div className="mt-6 px-2 pb-2">
                  <Link
                    to={`${mall.id}`}
                    className="flex items-center justify-between w-full group/link py-2"
                  >
                    <div>
                      <span className="block text-xs font-bold uppercase tracking-widest text-indigo-600 mb-1">
                        Visit Now
                      </span>
                      <span className="text-lg font-black uppercase tracking-tight text-gray-900 group-hover/link:text-indigo-600 transition-colors">
                        Explore Space
                      </span>
                    </div>
                    <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center group-hover/link:bg-indigo-600 group-hover/link:text-white transition-all duration-300 rotate-[-10deg] group-hover/link:rotate-0 shadow-sm group-hover/link:shadow-indigo-200">
                      <ArrowRight size={22} />
                    </div>
                  </Link>
                </div>
              </div>
            ))}
      </div>

      {/* Pagination Section */}
      {data?.nextCursor && (
        <div className="mt-24 flex flex-col items-center">
          <button
            className="group relative flex items-center gap-4 bg-gray-900 text-white px-12 py-5 rounded-2xl font-bold hover:bg-indigo-600 transition-all duration-300 shadow-2xl shadow-indigo-100 active:scale-95 disabled:bg-gray-400"
            disabled={isFetching}
            onClick={() => setCursor(data.nextCursor)}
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
    </div>
  );
};

export default AllMalls;
