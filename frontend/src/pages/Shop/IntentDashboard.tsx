import React from "react";
import {
    Bar,
    BarChart,
    CartesianGrid,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from "recharts";
import { useGetPurchaseIntentQuery } from "../../redux/Shop/shopApi";


const IntentDashboard: React.FC = () => {
  const { data, isLoading } = useGetPurchaseIntentQuery();
  const intentData = data?.data || [];

  if (isLoading)
    return <div className="h-96 bg-gray-50 animate-pulse rounded-3xl" />;

  return (
    <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100 mt-8">
      <header className="mb-8">
        <h2 className="text-2xl font-black text-gray-900 tracking-tight">
          PURCHASE INTENT
        </h2>
        <p className="text-sm text-gray-500 font-medium italic">
          "Items in Carts" vs "Items on Shelf"
        </p>
      </header>

      <div className="h-[400px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={intentData}
            margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f0f0f0"
            />
            <XAxis
              dataKey="productName"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12, fontWeight: 600 }}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af" }}
            />
            <Tooltip
              cursor={{ fill: "#f9fafb" }}
              contentStyle={{
                borderRadius: "1rem",
                border: "none",
                boxShadow: "0 10px 15px -3px rgb(0 0 0 / 0.1)",
              }}
            />
            <Legend iconType="circle" />

            {/* Actual Stock */}
            <Bar
              dataKey="stockQty"
              name="Available Stock"
              fill="#e5e7eb"
              radius={[10, 10, 0, 0]}
              barSize={40}
            />

            {/* Intent (In Cart) */}
            <Bar
              dataKey="inCartQty"
              name="In User Carts"
              fill="#6366f1"
              radius={[10, 10, 0, 0]}
              barSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        {intentData
          .filter((item) => item.inCartQty > item.stockQty)
          .map((item) => (
            <div
              key={item.productName}
              className="p-4 bg-red-50 border border-red-100 rounded-2xl"
            >
              <p className="text-xs font-black text-red-600 uppercase tracking-widest">
                Stock Alert
              </p>
              <p className="text-sm font-bold text-red-900">
                {item.productName} is over-requested!
              </p>
            </div>
          ))}
      </div>
    </div>
  );
};

export default IntentDashboard;
