import { ShoppingCart, Tag } from "lucide-react";
import type { Product } from "../types/Product";
import { useNavigate } from "react-router-dom";

function ProductComp({ product }: { product: Product }) {
  const navigate = useNavigate();
  return (
    <div
      onClick={() => navigate(`/product/${product.id}`)}
      className="group outline-[#606060] bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-2xl hover:shadow-indigo-100 transition-all duration-300 flex flex-col h-full"
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <img
          src={
            product.imageUrl ||
            "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JleSUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D"
          }
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src =
              "https://via.placeholder.com/400?text=No+Image";
          }}
        />
        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm border border-gray-100 flex items-center gap-1">
          <Tag size={10} />
          {product.category}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-900 text-lg line-clamp-1">
            {product.name}
          </h3>
          <span className="text-indigo-600 font-black text-lg">
            ₹{product.price}
          </span>
        </div>

        <p className="text-gray-500 text-sm line-clamp-2 mb-4 flex-grow">
          {product.description}
        </p>

        {/* Footer Info */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold text-gray-400 uppercase">
              Availability
            </span>
            <span
              className={`text-sm font-semibold ${product.qty > 0 ? "text-green-600" : "text-red-500"}`}
            >
              {product.qty > 0 ? `${product.qty} in stock` : "Out of Stock"}
            </span>
          </div>

          <button
            title="AddCart"
            disabled={product.qty === 0}
            className="bg-indigo-600 text-white p-3 rounded-xl hover:bg-gray-900 disabled:bg-gray-200 disabled:cursor-not-allowed transition-colors shadow-lg shadow-indigo-100"
          >
            <ShoppingCart size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductComp;
