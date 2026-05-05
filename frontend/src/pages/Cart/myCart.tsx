import {
    CreditCard,
    Minus,
    Plus,
    ShoppingBag,
    Trash2
} from "lucide-react";
import React from "react";
import { toast } from "react-hot-toast";
import { Link } from "react-router-dom";
import {
    useGetCartQuery,
    useRemoveCartItemMutation,
    useUpdateCartQtyMutation
} from "../../redux/Cart/cartApi";

const MyCartPage: React.FC = () => {
  //const navigate = useNavigate();
  
  // API Hooks
  const { data, isLoading, isError } = useGetCartQuery();
  const [updateQty, { isLoading: isUpdating }] = useUpdateCartQtyMutation();
  const [removeItem] = useRemoveCartItemMutation();

  const cartItems = data?.data || [];

  // Calculation Logic
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const tax = subtotal * 0.18; // 18% Tax
  const total = subtotal + tax;

  // Handlers
  const handleQtyChange = async (cartItemId: string, currentQty: number, delta: number) => {
    const newQty = currentQty + delta;
    if (newQty < 1) return;
    try {
      await updateQty({ cartItemId, newQty }).unwrap();
    } catch {
      toast.error("Failed to update quantity");
    }
  };

  const handleRemove = async (cartItemId: string) => {
    try {
      await removeItem(cartItemId).unwrap();
      toast.success("Item removed from cart");
    } catch{
      toast.error("Failed to remove item");
    }
  };

  if (isLoading) return <CartSkeleton />;
  if (isError) return <div className="text-center py-20">Error loading cart. Please try again.</div>;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="bg-gray-100 p-8 rounded-full mb-6">
          <ShoppingBag size={64} className="text-gray-400" />
        </div>
        <h2 className="text-3xl font-black text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-sm">Looks like you haven't added anything to your cart yet. Go ahead and explore our products!</p>
        <Link to="/product/all" className="bg-gray-900 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-600 transition-all shadow-lg">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="text-4xl font-black text-gray-900 mb-10 tracking-tight">SHOPPING CART</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Item List */}
          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div 
                key={item.cartItemId} 
                className="flex flex-col sm:flex-row items-center gap-6 p-6 border border-gray-100 rounded-[2rem] hover:shadow-sm transition-shadow"
              >
                {/* Product Image */}
                <div className="w-32 h-32 flex-shrink-0 bg-gray-50 rounded-2xl overflow-hidden">
                  <img 
                    src={item.product.imageUrl} 
                    alt={item.product.name} 
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 text-center sm:text-left">
                  <span className="text-[10px] font-black text-indigo-500 uppercase tracking-widest">
                    {item.product.category}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{item.product.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">Price: ${item.product.price.toFixed(2)}</p>
                  
                  <div className="flex items-center justify-center sm:justify-start gap-4">
                    <div className="flex items-center bg-gray-100 rounded-full p-1">
                      <button 
                      title="updateItem"
                        onClick={() => handleQtyChange(item.cartItemId, item.quantity, -1)}
                        className="p-1.5 hover:bg-white rounded-full transition-all text-gray-600 disabled:opacity-30"
                        disabled={item.quantity <= 1 || isUpdating}
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-10 text-center font-bold text-gray-900">{item.quantity}</span>
                      <button 
                      title="updateItem"
                        onClick={() => handleQtyChange(item.cartItemId, item.quantity, 1)}
                        className="p-1.5 hover:bg-white rounded-full transition-all text-gray-600 disabled:opacity-30"
                        disabled={isUpdating}
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                    <button 
                    title="removeItem"
                      onClick={() => handleRemove(item.cartItemId)}
                      className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>

                {/* Sub-total for Item */}
                <div className="text-right">
                  <p className="text-xl font-black text-gray-900">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-gray-900 rounded-[2.5rem] p-8 text-white sticky top-24 shadow-xl">
              <h2 className="text-2xl font-black mb-8 border-b border-gray-800 pb-4">SUMMARY</h2>
              
              <div className="space-y-4 mb-8">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white font-bold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Estimated Tax (18%)</span>
                  <span className="text-white font-bold">${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-green-400 font-bold uppercase text-xs">Free</span>
                </div>
              </div>

              <div className="border-t border-gray-800 pt-6 mb-10 flex justify-between items-end">
                <span className="text-gray-400 font-bold uppercase tracking-widest text-xs">Total Order</span>
                <span className="text-4xl font-black text-indigo-400">${total.toFixed(2)}</span>
              </div>

              <button className="w-full bg-indigo-500 hover:bg-indigo-400 text-white py-5 rounded-2xl font-black text-lg flex items-center justify-center gap-3 transition-all active:scale-[0.98]">
                <CreditCard size={22} />
                CHECKOUT NOW
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-gray-500 text-[10px] uppercase font-bold tracking-widest">
                <Plus size={12} /> Secure Checkout Guaranteed
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Loading State
const CartSkeleton = () => (
  <div className="max-w-7xl mx-auto px-4 py-20 animate-pulse">
    <div className="h-10 w-48 bg-gray-100 rounded-lg mb-10" />
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-6">
        {[1, 2].map(i => <div key={i} className="h-40 bg-gray-50 rounded-[2rem]" />)}
      </div>
      <div className="lg:col-span-1 h-[400px] bg-gray-100 rounded-[2.5rem]" />
    </div>
  </div>
);

export default MyCartPage;