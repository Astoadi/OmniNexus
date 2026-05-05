import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { useGetMallAnalyticsQuery } from "../../redux/Mall/mallApi";

const COLORS = ["#0ea5e9", "#2dd4bf", "#f43f5e", "#fbbf24"];

const MallDashboard: React.FC = () => {
  const { data, isLoading } = useGetMallAnalyticsQuery();

  if (isLoading) return <div className="p-10">Loading Mall Data...</div>;

  const { revenueStats = [], shopMix = [] } = data?.data || {};

  return (
    <div className="p-8 bg-slate-50 min-h-screen space-y-8">
      <h1 className="text-3xl font-black text-slate-900">
        MALL STATS
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Chart 1: Potential Revenue by Shop */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold mb-6 text-slate-800">
            Potential Revenue by Shop ($)
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueStats} layout="vertical">
                <XAxis type="number" hide />
                <YAxis
                  dataKey="shopName"
                  type="category"
                  width={100}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip cursor={{ fill: "transparent" }} />
                <Bar
                  dataKey="potentialRevenue"
                  fill="#0ea5e9"
                  radius={[0, 10, 10, 0]}
                  barSize={30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Shop Category Mix */}
        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100">
          <h2 className="text-xl font-bold mb-6 text-slate-800">
            Tenant Status Distribution
          </h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={shopMix}
                  dataKey="count"
                  nameKey="category"
                  innerRadius={70}
                  outerRadius={100}
                >
                  {shopMix.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MallDashboard;
