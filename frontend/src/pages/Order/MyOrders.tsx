import {
    ArrowLeft,
    Calendar,
    CheckCircle2,
    ChevronRight,
    Clock,
    Hash,
    ShoppingBag,
    Tag,
    XCircle
} from "lucide-react";
import React from "react";
import { Link } from "react-router-dom";
import { useGetMyOrdersQuery } from "../../redux/Order/orderApi";
import type { Order } from "../../types/Order";

const MyOrdersPage: React.FC = () => {
  const { data, isLoading, isError } = useGetMyOrdersQuery();
  const orders = data?.data || [];

  const getStatusStyles = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-50 text-green-600 border-green-100";
      case "cancelled":
        return "bg-red-50 text-red-600 border-red-100";
      default:
        return "bg-amber-50 text-amber-600 border-amber-100";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle2 size={14} />;
      case "cancelled":
        return <XCircle size={14} />;
      default:
        return <Clock size={14} />;
    }
  };

  if (isLoading) return <OrderSkeleton />;

  if (isError) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white p-6">
        <div className="text-center">
          <div className="bg-red-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <XCircle className="text-red-500" size={32} />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">FAILED TO LOAD ORDERS</h2>
          <p className="text-slate-500 mb-6 font-medium">There was an error fetching your purchase history.</p>
          <button onClick={() => window.location.reload()} className="px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-indigo-600 transition-all">
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white px-6">
        <div className="bg-slate-50 p-10 rounded-full mb-8">
          <ShoppingBag size={64} className="text-slate-300" />
        </div>
        <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight">NO ORDERS YET</h2>
        <p className="text-slate-500 mb-10 text-center max-w-sm font-medium leading-relaxed">
          Your purchase history is empty. Start exploring the atrium to find items you love.
        </p>
        <Link to="/product/all" className="bg-slate-900 text-white px-10 py-5 rounded-3xl font-black tracking-widest text-xs hover:bg-indigo-600 transition-all shadow-xl shadow-indigo-100">
          START SHOPPING
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white min-h-screen pb-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 pt-12">
        {/* Header Area */}
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <Link to="/product/all" className="flex items-center gap-2 text-slate-400 hover:text-indigo-600 font-bold text-xs uppercase tracking-widest mb-4 transition-colors">
              <ArrowLeft size={14} /> Back to Products
            </Link>
            <h1 className="text-5xl font-black text-slate-900 tracking-tighter">PURCHASE <span className="text-indigo-600">HISTORY</span></h1>
          </div>
          <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-2xl border border-slate-100">
            <Tag size={16} className="text-slate-400" />
            <span className="text-sm font-bold text-slate-600">{orders.length} Orders Placed</span>
          </div>
        </header>

        {/* Orders List */}
        <div className="space-y-8">
          {orders.map((order: Order) => (
            <div key={order.id} className="bg-white border border-slate-100 rounded-[2.5rem] overflow-hidden hover:shadow-2xl hover:shadow-slate-100 transition-all duration-500 group">
              {/* Order Card Header */}
              <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between gap-6 bg-slate-50/30">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                      <Hash size={10} /> Order ID
                    </p>
                    <p className="font-mono text-sm font-bold text-slate-900 truncate max-w-[120px]">
                      {order.id.split('-')[0]}...
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                      <Calendar size={10} /> Date Placed
                    </p>
                    <p className="text-sm font-bold text-slate-700">
                      {new Date(order.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                  </div>
                  <div className="hidden md:block">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Protocol Type</p>
                    <span className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-black text-indigo-600 uppercase">
                      {order.type}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between md:justify-end gap-6">
                  <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full border text-[11px] font-black uppercase tracking-wider ${getStatusStyles(order.status)}`}>
                    {getStatusIcon(order.status)}
                    {order.status}
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Amount</p>
                    <p className="text-2xl font-black text-slate-900 tracking-tighter">
                      ${Number(order.totalAmount).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div className="p-8 space-y-6">
                {order.orderItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-6 group/item">
                    <div className="w-20 h-20 bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 flex-shrink-0 relative">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-slate-900 group-hover/item:text-indigo-600 transition-colors">{item.product.name}</h4>
                      <p className="text-sm text-slate-400 font-medium">Quantity: {item.quantity}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-slate-900">${Number(item.price).toFixed(2)}</p>
                      <p className="text-[10px] font-bold text-slate-300 uppercase">Per Unit</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="px-8 py-6 bg-slate-50/50 border-t border-slate-50 flex items-center justify-between">
                <button className="text-[11px] font-black text-indigo-600 uppercase tracking-widest hover:text-slate-900 transition-colors flex items-center gap-2">
                  View Invoice <ChevronRight size={14} />
                </button>
                <div className="h-1 w-24 bg-slate-200 rounded-full overflow-hidden">
                  <div className="h-full w-full bg-indigo-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const OrderSkeleton = () => (
  <div className="max-w-5xl mx-auto px-6 py-20 animate-pulse">
    <div className="h-12 w-64 bg-slate-100 rounded-xl mb-12" />
    <div className="space-y-8">
      {[1, 2, 3].map(i => (
        <div key={i} className="h-80 bg-slate-50 rounded-[2.5rem]" />
      ))}
    </div>
  </div>
);

export default MyOrdersPage;