import { motion } from "framer-motion";
import { PackageOpen, AlertCircle, CheckCircle2, RefreshCw } from "lucide-react";
import { useProducts } from "../hooks/useProducts";

export const Inventory = () => {
  const { products = [], isLoading } = useProducts();

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      <div>
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
          Inventory Deep-Dive
        </h2>
        <p className="text-gray-400 mt-2 text-sm font-medium">Stock level monitoring and raw material warehouse tracking.</p>
      </div>

      <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 shadow-2xl">
        <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
          <PackageOpen className="w-5 h-5 text-primary" />
          Warehouse Stock Audit
        </h3>

        <div className="space-y-3">
          {products.map((item) => (
            <div key={item.id} className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-white">{item.name}</h4>
                <p className="text-xs text-gray-400">Category: Bakery Stock | Price: ${item.price}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-emerald-400">In Stock</span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" /> Optimal
                </span>
              </div>
            </div>
          ))}

          {products.length === 0 && (
            <div className="py-12 text-center text-gray-500 text-sm">
              No inventory items recorded yet. Add products from the Products page!
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};