import React, { lazy, useMemo } from "react";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { useGetOwnerAnalyticsQuery } from "../../redux/Shop/shopApi";
import type { InventoryStat } from "../../types/InventoryStat";
const IntentDashboard = lazy(() => import("./IntentDashboard")); // Import the new component

const COLORS = ["#6366f1", "#8b5cf6", "#ec4899", "#f43f5e", "#f59e0b"];

interface ChartData {
  name: string;
  value: number;
}

interface GroupedShopData {
  [shopName: string]: ChartData[];
}

const ShopDashboard: React.FC = () => {
  const { data, isLoading } = useGetOwnerAnalyticsQuery();

  const groupedData = useMemo<GroupedShopData>(() => {
    if (!data?.data) return {};
    return data.data.reduce((acc: GroupedShopData, curr: InventoryStat) => {
      const { shopName, category, totalStock } = curr;
      if (!acc[shopName]) acc[shopName] = [];
      acc[shopName].push({ name: category, value: totalStock });
      return acc;
    }, {});
  }, [data]);

  if (isLoading) return <DashboardSkeleton />;

  return (
    <div className="p-4 sm:p-8 bg-gray-50 min-h-screen space-y-12">
      {/* 1. Header Section */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-black text-gray-900 tracking-tight">
            DASHBOARD
          </h1>
          <p className="text-gray-500 font-medium">
            Real-time business insights and stock monitoring
          </p>
        </div>
        <div className="bg-white px-4 py-2 rounded-2xl border border-gray-100 shadow-sm">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            Status:
          </span>
          <span className="ml-2 text-sm font-bold text-green-600">
            Live Analytics
          </span>
        </div>
      </header>

      {/* 2. Purchase Intent Section (Feature 2) */}
      <section>
        <IntentDashboard />
      </section>

      {/* 3. Inventory Distribution Section (Feature 1) */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="h-8 w-2 bg-indigo-600 rounded-full" />
          <h2 className="text-2xl font-black text-gray-900 tracking-tight uppercase">
            Inventory Distribution
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {Object.entries(groupedData).map(([shopName, chartData]) => (
            <div
              key={shopName}
              className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100"
            >
              <h3 className="text-xl font-bold text-gray-800 mb-6 flex items-center justify-between">
                {shopName}
                <span className="text-[10px] bg-gray-100 px-3 py-1 rounded-full text-gray-500">
                  CATEGORY VIEW
                </span>
              </h3>

              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      innerRadius={70}
                      outerRadius={95}
                      paddingAngle={8}
                      dataKey="value"
                      isAnimationActive={true}
                    >
                      {chartData.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                          stroke="none"
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      cursor={{ fill: "transparent" }}
                      contentStyle={{
                        borderRadius: "1.25rem",
                        border: "none",
                        boxShadow: "0 20px 25px -5px rgb(0 0 0 / 0.1)",
                      }}
                    />
                    <Legend verticalAlign="bottom" iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

const DashboardSkeleton = () => (
  <div className="p-8 space-y-12 animate-pulse">
    <div className="h-20 bg-gray-200 w-1/3 rounded-2xl" />
    <div className="h-96 bg-gray-200 rounded-[2.5rem]" />
    <div className="grid grid-cols-2 gap-8">
      <div className="h-80 bg-gray-200 rounded-[2.5rem]" />
      <div className="h-80 bg-gray-200 rounded-[2.5rem]" />
    </div>
  </div>
);

export default ShopDashboard;
