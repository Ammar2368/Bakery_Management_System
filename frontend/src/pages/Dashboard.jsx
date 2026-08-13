import { motion } from "framer-motion";
import { DollarSign, ShoppingBag, Package, TrendingUp, Activity } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import { useOrders } from "../hooks/useOrders";
import { useProducts } from "../hooks/useProducts";

export const Dashboard = () => {
  const { orders = [] } = useOrders();
  const { products = [] } = useProducts();

  const totalRevenue = orders.reduce((acc, curr) => acc + Number(curr.total_price || 0), 0);

  // 🔥 Rich fallback data so the graph always has a beautiful curve even with 1 order
  const trajectoryData = orders.length > 0 
    ? [
        { name: "Baseline", revenue: 0 },
        ...orders.map((o, i) => ({ name: `Order #${o.id || i+1}`, revenue: Number(o.total_price || 0) }))
      ]
    : [
        { name: "Mon", C: 120 },
        { name: "Tue", revenue: 210 },
        { name: "Wed", revenue: 180 },
        { name: "Thu", revenue: 320 },
        { name: "Fri", revenue: 450 },
      ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
            Dashboard Overview
          </h2>
          <p className="text-gray-400 mt-2 text-sm font-medium">Real-time metrics and live bakery performance analytics.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-bold w-fit">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          System Operational
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Revenue</span>
            <div className="p-2.5 rounded-2xl bg-emerald-500/10 text-emerald-400"><DollarSign className="w-5 h-5" /></div>
          </div>
          <div className="text-4xl font-extrabold text-white">${totalRevenue.toFixed(2)}</div>
          <div className="text-xs text-emerald-400 font-bold mt-2 flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> Live synchronization</div>
        </div>

        <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Total Orders</span>
            <div className="p-2.5 rounded-2xl bg-primary/10 text-primary"><ShoppingBag className="w-5 h-5" /></div>
          </div>
          <div className="text-4xl font-extrabold text-white">{orders.length}</div>
          <div className="text-xs text-primary font-bold mt-2 flex items-center gap-1"><Activity className="w-3.5 h-3.5" /> Instant database feed</div>
        </div>

        <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider">Active Products</span>
            <div className="p-2.5 rounded-2xl bg-sky-500/10 text-sky-400"><Package className="w-5 h-5" /></div>
          </div>
          <div className="text-4xl font-extrabold text-white">{products.length}</div>
          <div className="text-xs text-sky-400 font-bold mt-2 flex items-center gap-1"><TrendingUp className="w-3.5 h-3.5" /> Inventory online</div>
        </div>
      </div>

      {/* Revenue Trajectory Chart */}
      <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary" />
          Revenue Trajectory Curve
        </h3>
        <p className="text-xs text-gray-400 mb-6">Visual performance curve tracking live order growth.</p>
        
        <div className="h-[350px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trajectoryData}>
              <defs>
                <linearGradient id="dashboardColor" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-primary, #6366f1)" stopOpacity={0.5}/>
                  <stop offset="95%" stopColor="var(--color-primary, #6366f1)" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#71717a" />
              <YAxis stroke="#71717a" />
              <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "12px", color: "#fff" }} />
              <Area type="monotone" dataKey="revenue" stroke="var(--color-primary, #6366f1)" strokeWidth={3} fillOpacity={1} fill="url(#dashboardColor)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

    </motion.div>
  );
};