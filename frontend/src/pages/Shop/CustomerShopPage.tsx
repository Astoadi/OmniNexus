import {
    ArrowLeft,
    MapPin,
    RefreshCcw,
    ShoppingBag,
    ShoppingCart
} from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

import { useSnackbar } from "../../context/useSnackBar";
import { useGetProductByShopQuery } from '../../redux/Product/productApi';
import { useGetShopByIdQuery } from '../../redux/Shop/shopApi';

// Lazy load the existing product component
const ProductComp = lazy(() => import("../../components/Product"));

const CustomerShopPage = () => {
  const { shopId } = useParams<{ shopId: string }>();
  const navigate = useNavigate();
  const { showSnackbar } = useSnackbar();
  const [cursor, setCursor] = useState<string | undefined>(undefined);

  // --- SIGNATURE DELAYED CURSOR PROTOCOL ---
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (cursorRef.current && ringRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
        setTimeout(() => {
          if (ringRef.current) {
            ringRef.current.style.left = `${e.clientX}px`;
            ringRef.current.style.top = `${e.clientY}px`;
          }
        }, 80); // 80ms delay
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // --- DATA FETCHING ---
  const { data: shopResponse, isLoading: isShopLoading } = useGetShopByIdQuery(shopId!);
  const { 
    data: productResponse, 
    isFetching, 
    isLoading: isProductLoading,
    isError 
  } = useGetProductByShopQuery({ shopId: shopId!, cursor });

  const shop = shopResponse?.data;
  const products = productResponse?.data || [];
  const nextCursor = productResponse?.nextCursor;

  const handleAddToCart = (productName: string) => {
    showSnackbar(`${productName} added to protocol cart`, "success");
  };

  if (isShopLoading && !cursor) return <AtriumLoader />;
  if (isError) return <div className="p-20 text-center font-['Orbitron'] text-red-500 uppercase tracking-widest">ERROR: ATRIUM LINK SEVERED</div>;

  return (
    <div className="bg-[#fcfcfd] min-h-screen font-['Rajdhani'] cursor-none overflow-x-hidden">
      {/* Custom Cursor */}
      <div ref={cursorRef} className="fixed w-2 h-2 bg-[#f5c842] rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2" />
      <div ref={ringRef} className="fixed w-10 h-10 border border-[#f5c842]/30 rounded-full pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-150 ease-out" />

      {/* --- CINEMATIC SHOP HEADER --- */}
      <section className="relative w-full h-[450px] overflow-hidden">
        <button 
        title='backward btn'
          onClick={() => navigate(-1)}
          className="absolute top-10 left-10 z-20 p-4 bg-white/10 backdrop-blur-xl rounded-2xl text-white hover:bg-[#f5c842] hover:text-black transition-all"
        >
          <ArrowLeft size={24} />
        </button>

        <img 
          src={shop?.shopImage} 
          className="w-full h-full object-cover grayscale-[20%]"
          alt={shop?.shopName}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030308] via-black/10 to-transparent" />
        
        <div className="absolute bottom-12 left-6 lg:left-24">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-[#f5c842] rounded-3xl flex items-center justify-center shadow-2xl">
               <ShoppingBag size={40} className="text-black" />
            </div>
            <div>
              <h1 className="font-['Orbitron'] text-4xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none">
                {shop?.shopName}
              </h1>
              <div className="flex items-center gap-4 mt-4">
                 <span className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest">
                   <MapPin size={14} /> {shop?.shopAbout || "Physical Location Unknown"}
                 </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CUSTOMER PRODUCT GRID --- */}
      <main className="max-w-7xl mx-auto px-6 lg:px-24 py-20">
        <h2 className="font-['Orbitron'] text-2xl font-black text-gray-900 tracking-tighter uppercase mb-12">
          Available <span className="text-indigo-600">Assets</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          <Suspense fallback={<div className="col-span-full text-center p-10 font-['Orbitron'] text-xs">Synchronizing...</div>}>
            {!isProductLoading&&products.map((product) => (
              <div key={product.id} className="relative group">
                <ProductComp product={product} />
                
                {/* Simplified Customer Cart Button Overlay */}
                <div className="absolute inset-0 bg-gray-900/20 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-all backdrop-blur-[1px] flex items-center justify-center">
                   <button 
                    onClick={() => handleAddToCart(product.name)}
                    className="flex items-center gap-3 px-8 py-4 bg-[#f5c842] text-black font-['Orbitron'] font-black text-[10px] tracking-widest rounded-xl hover:bg-white transition-all shadow-2xl"
                   >
                     <ShoppingCart size={16} />
                     ADD TO CART
                   </button>
                </div>
              </div>
            ))}
          </Suspense>
        </div>

        {/* --- INFINITE SCROLL --- */}
        {nextCursor && (
          <div className="mt-20 text-center">
            <button 
              onClick={() => setCursor(nextCursor)}
              disabled={isFetching}
              className="px-12 py-4 border-2 border-gray-900 text-gray-900 font-['Orbitron'] font-black text-xs tracking-[0.3em] uppercase rounded-full hover:bg-gray-900 hover:text-white transition-all disabled:opacity-50 flex items-center gap-3 mx-auto"
            >
              {isFetching ? <RefreshCcw className="animate-spin" size={16} /> : "Query More Assets"}
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

const AtriumLoader = () => (
  <div className="min-h-screen bg-[#030308] flex items-center justify-center">
    <div className="text-center">
      <div className="w-20 h-20 border-t-2 border-[#f5c842] rounded-full animate-spin mb-6 mx-auto" />
      <span className="font-['Orbitron'] text-[#f5c842] tracking-[0.5em] font-black text-xs uppercase">Connecting Atrium...</span>
    </div>
  </div>
);

export default CustomerShopPage;