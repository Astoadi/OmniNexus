import { Calendar, MapPin, ShoppingBag } from "lucide-react"; // Optional: npm install lucide-react
import type { Shop } from "../types/Shop";

const ShopComp = ({ shop }: { shop: Shop }) => {
  //const navigate = useNavigate();
  // Enhanced status mapping
  const statusStyles =
    {
      approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
      pending: "bg-amber-50 text-amber-700 border-amber-200",
      rejected: "bg-rose-50 text-rose-700 border-rose-200",
    }[shop.shopStatus] || "bg-gray-50 text-gray-700 border-gray-200";

  return (
    <div className="group relative max-w-sm mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/50 overflow-hidden">
      {/* Image Section */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={
            shop.shopImage ||
            "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JleSUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D"
          }
          alt={shop.shopName}
          className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-110"
        />
        {/* Overlay Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Status Badge */}
        <div
          className={`absolute top-4 right-4 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border shadow-sm ${statusStyles}`}
        >
          {shop.shopStatus}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-extrabold text-slate-800 tracking-tight line-clamp-1 group-hover:text-blue-600 transition-colors">
            {shop.shopName}
          </h3>
        </div>

        <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed mb-6 italic">
          &ldquo;{shop.shopAbout}&rdquo;
        </p>

        {/* Info Grid */}
        <div className="space-y-3 mb-6">
          {shop.mallName && (
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="p-1.5 bg-slate-50 rounded-lg">
                <ShoppingBag size={16} className="text-slate-400" />
              </div>
              <span className="font-medium truncate">{shop.mallName}</span>
            </div>
          )}

          {shop.mallLocation && (
            <div className="flex items-center gap-3 text-sm text-slate-600">
              <div className="p-1.5 bg-slate-50 rounded-lg">
                <MapPin size={16} className="text-slate-400" />
              </div>
              <span className="truncate">{shop.mallLocation}</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <div className="flex items-center gap-2 text-slate-400">
            <Calendar size={14} />
            <span className="text-xs font-medium">
              {new Date(shop.createdAt).getFullYear()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopComp;
