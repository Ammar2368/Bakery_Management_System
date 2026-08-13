import { useState } from "react";
import { motion } from "framer-motion";
import { Search as SearchIcon, Package, ShoppingBag, Users, ArrowRight } from "lucide-react";
import { useProducts } from "../hooks/useProducts";
import { useOrders } from "../hooks/useOrders";
import { useCustomers } from "../hooks/useCustomers";

export const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const { products = [] } = useProducts();
  const { orders = [] } = useOrders();
  const { customers = [] } = useCustomers();

  const filteredProducts = products.filter(p => p.name?.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredOrders = orders.filter(o => o.customer_name?.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredCustomers = customers.filter(c => c.name?.toLowerCase().includes(searchTerm.toLowerCase()));

  const hasSearched = searchTerm.trim().length > 0;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      <div>
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
          Global Search Engine
        </h2>
        <p className="text-gray-400 mt-2 text-sm font-medium">Search across all products, orders, and customer databases instantly.</p>
      </div>

      <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl relative">
        <div className="relative">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Type to search products, orders, customers..." 
            className="w-full bg-white/[0.03] border border-white/[0.1] rounded-2xl pl-12 pr-4 py-4 text-white placeholder-gray-500 focus:border-primary focus:ring-1 focus:ring-primary transition-all text-base"
          />
        </div>
      </div>

      {hasSearched && (
        <div className="space-y-6">
          {/* Products Results */}
          <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Package className="w-5 h-5 text-primary" /> Products ({filteredProducts.length})
            </h3>
            <div className="space-y-2">
              {filteredProducts.map(p => (
                <div key={p.id} className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex justify-between items-center text-sm">
                  <span className="font-bold text-white">{p.name}</span>
                  <span className="text-emerald-400 font-bold">${p.price}</span>
                </div>
              ))}
              {filteredProducts.length === 0 && <p className="text-xs text-gray-500 py-2">No matching products found.</p>}
            </div>
          </div>

          {/* Orders Results */}
          <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" /> Orders ({filteredOrders.length})
            </h3>
            <div className="space-y-2">
              {filteredOrders.map(o => (
                <div key={o.id} className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex justify-between items-center text-sm">
                  <span className="font-bold text-white">Order #{o.id} - {o.customer_name}</span>
                  <span className="text-emerald-400 font-bold">${o.total_price}</span>
                </div>
              ))}
              {filteredOrders.length === 0 && <p className="text-xs text-gray-500 py-2">No matching orders found.</p>}
            </div>
          </div>
        </div>
      )}

      {!hasSearched && (
        <div className="py-20 text-center border border-white/[0.05] border-dashed rounded-3xl text-gray-500 text-sm">
          Start typing above to search across your bakery system database.
        </div>
      )}
    </motion.div>
  );
};