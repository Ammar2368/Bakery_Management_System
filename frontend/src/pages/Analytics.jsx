import { motion } from "framer-motion";
import { TrendingUp, DollarSign, ShoppingBag, Users, BarChart3, PieChart } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";

const salesData = [
  { name: "Mon", sales: 1200, orders: 24 },
  { name: "Tue", sales: 2100, orders: 42 },
  { name: "Wed", sales: 1800, orders: 35 },
  { name: "Thu", sales: 2400, orders: 48 },
  { name: "Fri", sales: 3200, orders: 65 },
  { name: "Sat", sales: 4500, orders: 89 },
  { name: "Sun", sales: 3900, orders: 75 },
];

const categoryData = [
  { name: "Cakes", value: 45 },
  { name: "Pastries", value: 25 },
  { name: "Breads", value: 20 },
  { name: "Cookies", value: 10 },
];

export const Analytics = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      
      {/* Header */}
      <div>
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
          Advanced Analytics
        </h2>
        <p className="text-gray-400 mt-2 text-sm font-medium">Deep dive into revenue trends, order volume, and product performance.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-[#09090b] border border-white/[0.05] rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Gross Revenue</span>
            <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-400"><DollarSign className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-extrabold text-white">$19,100</div>
          <div className="text-xs text-emerald-400 font-bold mt-2 flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> +14.2% from last week</div>
        </div>

        <div className="bg-[#09090b] border border-white/[0.05] rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Orders</span>
            <div className="p-2.5 rounded-2xl bg-primary/10 text-primary"><ShoppingBag className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-extrabold text-white">378</div>
          <div className="text-xs text-emerald-400 font-bold mt-2 flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> +8.1% from last week</div>
        </div>

        <div className="bg-[#09090b] border border-white/[0.05] rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Active Customers</span>
            <div className="p-2.5 rounded-2xl bg-sky-500/10 text-sky-400"><Users className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-extrabold text-white">1,420</div>
          <div className="text-xs text-emerald-400 font-bold mt-2 flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> +12.5% growth</div>
        </div>

        <div className="bg-[#09090b] border border-white/[0.05] rounded-3xl p-6 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Conversion Rate</span>
            <div className="p-2.5 rounded-2xl bg-purple-500/10 text-purple-400"><BarChart3 className="w-5 h-5" /></div>
          </div>
          <div className="text-3xl font-extrabold text-white">24.8%</div>
          <div className="text-xs text-emerald-400 font-bold mt-2 flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> +3.4% optimization</div>
        </div>
      </div>

      {/* Main Revenue Chart */}
      <div className="bg-[#09090b] border border-white/[0.05] rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-primary" />
          Weekly Revenue Trajectory ($)
        </h3>
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="analyticsColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary, #6366f1)" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="var(--color-primary, #6366f1)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#71717a" textAnchor="end" />
              <YAxis stroke="#71717a" />
              <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "12px", color: "#fff" }} />
              <Area type="monotone" dataKey="sales" stroke="var(--color-primary, #6366f1)" strokeWidth={3} fillOpacity={1} fill="url(#analyticsColor)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </motion.div>
  );
};