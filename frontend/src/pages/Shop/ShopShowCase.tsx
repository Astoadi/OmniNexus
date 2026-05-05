import {
  LayoutGrid,
  MapPin,
  PackageCheck,
  PlusCircle,
  RefreshCcw,
  ShoppingBag,
} from "lucide-react";
import React, { lazy, Suspense, useState } from "react";
import { useParams } from "react-router-dom";

// Updated Hooks based on your new API definitions

import {
  CreateProductForm,
  UpdateQtyForm,
} from "../../components/Forms/ShopForms";
import { useSnackbar } from "../../context/useSnackBar";
import {
  useCreateProductMutation,
  useGetProductByShopQuery,
  useUpdateProductQtyMutation,
} from "../../redux/Product/productApi";
import { useGetShopByIdQuery } from "../../redux/Shop/shopApi";

const ProductComp = lazy(() => import("../../components/Product"));

const ShopShowcasePage = () => {
  const { shopId } = useParams<{ shopId: string }>();
  const { showSnackbar } = useSnackbar();

  // Cursor state for infinite loading
  const [cursor, setCursor] = useState<string | undefined>(undefined);

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<{
    id: string;
    name: string;
  } | null>(null);

  // RTK Query hooks
  // 1. Fetch Shop details
  const { data: shopResponse, isLoading: isShopLoading } = useGetShopByIdQuery(
    shopId!,
  );

  // 2. Fetch Products with Infinite Scroll logic
  const {
    data: productResponse,
    isLoading: isProductLoading,
    isFetching,
    isError,
  } = useGetProductByShopQuery({ shopId: shopId!, cursor });

  const [createProduct, { isLoading: isCreating }] = useCreateProductMutation();
  const [updateQty, { isLoading: isUpdating }] = useUpdateProductQtyMutation();

  const shop = shopResponse?.data;
  const products = productResponse?.data || [];
  const nextCursor = productResponse?.nextCursor;

  const handleUpdateQty = async (newQty: number) => {
    if (!selectedProduct || !shopId) return;
    try {
      // Corrected to match your builder.mutation: { shopId, productId, newQty }
      await updateQty({
        shopId,
        productId: selectedProduct.id,
        newQty,
      }).unwrap();
      showSnackbar(
        `Sync Successful: ${selectedProduct.name} updated to ${newQty}`,
        "success",
      );
      setIsUpdateModalOpen(false);
    } catch (err) {
      showSnackbar(err?.data?.message || "Protocol Update Failed", "error");
    }
  };

  const handleCreateProduct = async (formData: FormData) => {
    try {
      await createProduct({ shopId, data: formData }).unwrap();
      showSnackbar("New Asset Deployed to Atrium", "success");
      setIsCreateModalOpen(false);
    } catch (err) {
      showSnackbar(err?.data?.message || "Asset Creation Failed", "error");
    }
  };

  const handleLoadMore = () => {
    if (nextCursor) {
      setCursor(nextCursor);
    }
  };

  if (isShopLoading && !cursor) return <AtriumLoader />;
  if (isError)
    return (
      <div className="p-20 text-center font-['Orbitron'] text-red-500 uppercase tracking-widest">
        Critical: Neural Link Severed
      </div>
    );

  return (
    <div className="bg-[#fcfcfd] min-h-screen font-['Rajdhani']">
      {/* --- CINEMATIC BRAND HEADER --- */}
      <section className="relative w-full h-[450px] overflow-hidden shadow-2xl">
        <img
          src={
            shop.shopImage ||
            "https://images.unsplash.com/photo-1585314062340-f1a5a7c9328d?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Z3JleSUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D"
          }
          className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
          alt={shop?.shopName}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#030308] via-transparent to-transparent" />

        <div className="absolute bottom-12 left-6 lg:left-24 right-6 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-[#f5c842] rounded-3xl flex items-center justify-center shadow-2xl border-4 border-white/10">
              <ShoppingBag size={40} className="text-black" />
            </div>
            <div>
              <h1 className="font-['Orbitron'] text-4xl md:text-7xl font-black text-white tracking-tighter uppercase leading-none drop-shadow-lg">
                {shop?.shopName}
              </h1>
              <div className="flex items-center gap-4 mt-4">
                <span className="flex items-center gap-2 text-white/60 text-xs font-bold uppercase tracking-widest">
                  <MapPin size={14} /> {shop?.shopAbout}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="group flex items-center gap-3 px-10 py-5 bg-[#f5c842] text-black rounded-2xl font-black font-['Orbitron'] text-sm tracking-widest hover:bg-white hover:scale-105 transition-all shadow-xl"
          >
            <PlusCircle size={20} />
            DEPLOY ASSET
          </button>
        </div>
      </section>

      {/* --- PRODUCT GRID SECTION --- */}
      <main className="max-w-7xl mx-auto px-6 lg:px-24 py-20">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 gap-4">
          <div>
            <h2 className="font-['Orbitron'] text-3xl font-black text-gray-900 tracking-tighter uppercase">
              Current <span className="text-indigo-600 italic">Inventory</span>
            </h2>
            <p className="text-gray-400 font-bold uppercase text-[10px] tracking-[0.4em] mt-2">
              Phygital Stock Status
            </p>
          </div>
          <div className="h-[1px] flex-grow bg-gray-100 mx-10 hidden md:block" />
          <div className="flex gap-4">
            <div className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 shadow-sm">
              <LayoutGrid size={18} />
            </div>
            <div className="p-3 bg-indigo-600 rounded-xl text-white shadow-lg">
              <PackageCheck size={18} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-10">
          <Suspense
            fallback={
              <div className="col-span-full text-center p-10 font-['Orbitron'] text-xs animate-pulse">
                Synchronizing Assets...
              </div>
            }
          >
            {!isProductLoading &&
              products.map((product) => (
                <div key={product.id} className="relative group">
                  <ProductComp product={product} />
                  <div className="absolute inset-0 bg-gray-900/40 rounded-[2.5rem] opacity-0 group-hover:opacity-100 transition-all backdrop-blur-[2px] flex items-center justify-center">
                    <button
                      onClick={() => {
                        setSelectedProduct({
                          id: product.id,
                          name: product.name,
                        });
                        setIsUpdateModalOpen(true);
                      }}
                      className="px-8 py-4 bg-white text-black font-['Orbitron'] font-black text-[10px] tracking-widest rounded-xl hover:bg-[#f5c842] transition-colors shadow-2xl"
                    >
                      SYNC QUANTITY
                    </button>
                  </div>
                </div>
              ))}
          </Suspense>
        </div>

        {/* --- INFINITE SCROLL / LOAD MORE --- */}
        {nextCursor && (
          <div className="mt-20 text-center">
            <button
              onClick={handleLoadMore}
              disabled={isFetching}
              className="px-12 py-4 border-2 border-gray-900 text-gray-900 font-['Orbitron'] font-black text-xs tracking-[0.3em] uppercase rounded-full hover:bg-gray-900 hover:text-white transition-all disabled:opacity-50 flex items-center gap-3 mx-auto"
            >
              {isFetching ? (
                <RefreshCcw className="animate-spin" size={16} />
              ) : (
                "Query More Assets"
              )}
            </button>
          </div>
        )}
      </main>

      {/* --- MODALS --- */}
      {isCreateModalOpen && (
        <Modal
          onClose={() => setIsCreateModalOpen(false)}
          title="Add Digital Resource"
        >
          <CreateProductForm
            onSubmit={handleCreateProduct}
            isLoading={isCreating}
          />
        </Modal>
      )}

      {isUpdateModalOpen && (
        <Modal
          onClose={() => setIsUpdateModalOpen(false)}
          title={`Sync: ${selectedProduct?.name}`}
        >
          <UpdateQtyForm onSubmit={handleUpdateQty} isLoading={isUpdating} />
        </Modal>
      )}
    </div>
  );
};

const Modal = ({
  children,
  onClose,
  title,
}: {
  children: React.ReactNode;
  onClose: () => void;
  title: string;
}) => (
  <div className="fixed inset-0 z-[11000] flex items-center justify-center p-6 bg-[#030308]/80 backdrop-blur-md animate-in fade-in">
    <div className="w-full max-w-xl bg-white p-12 rounded-[3.5rem] relative shadow-[0_30px_100px_rgba(0,0,0,0.4)] animate-in slide-in-from-bottom-10">
      <button
        onClick={onClose}
        className="absolute top-8 right-8 text-gray-400 hover:text-black"
      >
        ✕
      </button>
      <h3 className="font-['Orbitron'] text-2xl font-black mb-10 tracking-tighter uppercase">
        {title}
      </h3>
      {children}
    </div>
  </div>
);

const AtriumLoader = () => (
  <div className="min-h-screen bg-[#030308] flex items-center justify-center">
    <div className="text-center">
      <div className="w-20 h-20 border-t-2 border-[#f5c842] rounded-full animate-spin mb-6 mx-auto" />
      <span className="font-['Orbitron'] text-[#f5c842] tracking-[0.5em] font-black text-xs uppercase">
        Initializing Atrium
      </span>
    </div>
  </div>
);

export default ShopShowcasePage;
