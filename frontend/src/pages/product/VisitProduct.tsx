import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useGetProductDetailsQuery } from "../../redux/Product/productApi";

import {
  ChevronLeft,
  Info,
  MapPin,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingCart,
  Store,
} from "lucide-react";
import { toast } from "react-hot-toast";
import { useAddToCartMutation } from "../../redux/Cart/cartApi";

const VisitProduct: React.FC = () => {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  // RTK Query hooks
  const { data, isLoading, isError } = useGetProductDetailsQuery(productId!);
  const [addToCart, { isLoading: isAdding }] = useAddToCartMutation();

  if (isLoading) return <ProductSkeleton />;
  if (isError || !data?.data) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-bold text-gray-800">Product not found</h2>
        <button
          onClick={() => navigate("/")}
          className="text-indigo-600 font-medium"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const product = data.data;
  const shop = product.shop;
  const mall = shop?.mall;

  // Quantity handlers
  const adjustQuantity = (type: "inc" | "dec") => {
    if (type === "inc" && quantity < product.qty)
      setQuantity((prev) => prev + 1);
    if (type === "dec" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleAddToCart = async () => {
    try {
      await addToCart({ productId: product.id, quantity }).unwrap();
      toast.success(`${product.name} added to cart successfully!`);
    } catch (err) {
      toast.error(err?.data?.message || "Could not add item to cart");
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Navigation Breadcrumbs */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-500 hover:text-indigo-600 transition-colors mb-8 group"
        >
          <ChevronLeft
            size={20}
            className="group-hover:-translate-x-1 transition-transform"
          />
          <span className="font-medium">Back to Shopping</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Image Container */}
          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden bg-gray-50 border border-gray-100 shadow-sm sticky top-24">
              <img
                src={product.imageUrl}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
              />
              {product.qty <= 5 && product.qty > 0 && (
                <div className="absolute top-6 left-6 bg-orange-500 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">
                  Low Stock
                </div>
              )}
            </div>
          </div>

          {/* Right: Product Content */}
          <div className="flex flex-col">
            <div className="mb-8">
              <div className="flex items-center gap-2 text-indigo-600 text-sm font-bold uppercase tracking-widest mb-4">
                <Store size={16} />
                <span>{shop?.name}</span>
                <span className="text-gray-300 px-1">•</span>
                <MapPin size={16} />
                <span>{mall?.name || "Independent"}</span>
              </div>

              <h1 className="text-4xl lg:text-5xl font-black text-gray-900 mb-4 capitalize leading-tight">
                {product.name}
              </h1>

              <div className="flex items-baseline gap-4">
                <p className="text-3xl font-black text-gray-900">
                  ${product.price.toFixed(2)}
                </p>
                <span className="text-gray-400 text-sm font-medium">
                  Inclusive of all taxes
                </span>
              </div>
            </div>

            {/* Description Box */}
            <div className="bg-indigo-50/50 rounded-3xl p-6 mb-8 border border-indigo-100/50">
              <div className="flex items-center gap-2 text-indigo-900 font-bold mb-2">
                <Info size={18} />
                <h3>Product Highlights</h3>
              </div>
              <p className="text-gray-700 leading-relaxed text-sm lg:text-base">
                {product.description}
              </p>
            </div>

            {/* Meta Information Cards */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              <div className="p-4 border border-gray-100 rounded-2xl flex flex-col items-center text-center">
                <ShieldCheck className="text-green-500 mb-2" size={24} />
                <span className="text-[10px] uppercase text-gray-400 font-black">
                  Category
                </span>
                <span className="font-bold text-gray-900 capitalize">
                  {product.category}
                </span>
              </div>
              <div className="p-4 border border-gray-100 rounded-2xl flex flex-col items-center text-center">
                <Package className="text-indigo-500 mb-2" size={24} />
                <span className="text-[10px] uppercase text-gray-400 font-black">
                  Stock Left
                </span>
                <span className="font-bold text-gray-900">
                  {product.qty} Units
                </span>
              </div>
            </div>

            {/* Selection & Add To Cart */}
            <div className="mt-auto pt-8 border-t border-gray-100">
              <div className="flex flex-col sm:flex-row items-center gap-6">
                {/* Quantity Toggle */}
                <div className="flex items-center bg-gray-100 rounded-full p-1 w-full sm:w-auto">
                  <button
                    title="descQty"
                    onClick={() => adjustQuantity("dec")}
                    className="p-3 hover:bg-white rounded-full transition-all text-gray-600 disabled:opacity-30 shadow-sm"
                    disabled={quantity <= 1}
                  >
                    <Minus size={20} />
                  </button>
                  <span className="w-14 text-center font-black text-lg text-gray-900">
                    {quantity}
                  </span>
                  <button
                    title="incQty"
                    onClick={() => adjustQuantity("inc")}
                    className="p-3 hover:bg-white rounded-full transition-all text-gray-600 disabled:opacity-30 shadow-sm"
                    disabled={quantity >= product.qty}
                  >
                    <Plus size={20} />
                  </button>
                </div>

                {/* Add to Cart Button */}
                <button
                  onClick={handleAddToCart}
                  disabled={product.qty <= 0 || isAdding}
                  className="w-full bg-gray-900 hover:bg-indigo-600 text-white py-5 rounded-3xl font-black text-lg flex items-center justify-center gap-3 shadow-xl transition-all active:scale-[0.98] disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed group"
                >
                  {isAdding ? (
                    <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <ShoppingCart
                        size={22}
                        className="group-hover:rotate-12 transition-transform"
                      />
                      {product.qty > 0 ? "ADD TO CART" : "OUT OF STOCK"}
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductSkeleton = () => (
  <div className="max-w-7xl mx-auto px-4 py-20 animate-pulse">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      <div className="aspect-square bg-gray-100 rounded-[3rem]" />
      <div className="space-y-6">
        <div className="h-4 bg-gray-100 w-1/4 rounded" />
        <div className="h-16 bg-gray-100 w-full rounded-2xl" />
        <div className="h-8 bg-gray-100 w-1/3 rounded" />
        <div className="h-40 bg-gray-50 rounded-3xl" />
        <div className="h-20 bg-gray-100 rounded-3xl" />
      </div>
    </div>
  </div>
);

export default VisitProduct;
