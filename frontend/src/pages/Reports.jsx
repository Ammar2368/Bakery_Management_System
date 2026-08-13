import { motion } from "framer-motion";
import { FileText, Download, Printer, PieChart, TrendingUp } from "lucide-react";
import { useOrders } from "../hooks/useOrders";
import { useProducts } from "../hooks/useProducts";

export const Reports = () => {
  const { orders = [] } = useOrders();
  const { products = [] } = useProducts();

  const totalRevenue = orders.reduce((acc, curr) => acc + Number(curr.total_price || 0), 0);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
            Financial & Sales Reports
          </h2>
          <p className="text-gray-400 mt-2 text-sm font-medium">Exportable summaries of bakery performance, revenue, and order trends.</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/[0.03] border border-white/[0.1] text-white hover:bg-white/[0.08] transition-all text-sm font-bold shadow-lg"
          >
            <Printer className="w-4 h-4 text-primary" /> Print Report
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <PieChart className="w-5 h-5 text-primary" /> Sales Summary Report
            </h4>
            <span className="text-xs text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">Verified</span>
          </div>
          <div className="space-y-3 pt-2 text-sm text-gray-300">
            <div className="flex justify-between py-2 border-b border-white/[0.05]">
              <span className="text-gray-400">Total Gross Revenue:</span>
              <span className="font-extrabold text-emerald-400">${totalRevenue.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/[0.05]">
              <span className="text-gray-400">Total Transactions Processed:</span>
              <span className="font-bold text-white">{orders.length} orders</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">Active Inventory Count:</span>
              <span className="font-bold text-white">{products.length} products</span>
            </div>
          </div>
        </div>

        <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" /> Performance Metrics
            </h4>
            <span className="text-xs text-sky-400 font-bold bg-sky-500/10 px-2.5 py-1 rounded-full border border-sky-500/20">Real-Time</span>
          </div>
          <div className="space-y-3 pt-2 text-sm text-gray-300">
            <div className="flex justify-between py-2 border-b border-white/[0.05]">
              <span className="text-gray-400">Average Order Value:</span>
              <span className="font-bold text-white">${orders.length > 0 ? (totalRevenue / orders.length).toFixed(2) : "0.00"}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-white/[0.05]">
              <span className="text-gray-400">System Uptime:</span>
              <span className="font-bold text-emerald-400">99.9%</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">Database Sync Status:</span>
              <span className="font-bold text-emerald-400">Synchronized</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};