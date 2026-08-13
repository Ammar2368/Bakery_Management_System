import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Plus, Loader2, CheckCircle2, Receipt, Printer, X, DollarSign } from "lucide-react";
import { useOrders } from "../hooks/useOrders";

export const Orders = () => {
  const { orders, isLoading, createOrder } = useOrders();
  
  const [customerName, setCustomerName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [totalPrice, setTotalPrice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const result = await createOrder({ 
      customer_name: customerName, 
      quantity: parseInt(quantity), 
      total_price: parseFloat(totalPrice) 
    });
    if (result.success) {
      setCustomerName("");
      setQuantity("1");
      setTotalPrice("");
    }
    setIsSubmitting(false);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      
      {/* Header */}
      <div>
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
          Order Management & POS
        </h2>
        <p className="text-gray-400 mt-2 text-sm font-medium">Process checkout, review live order status, and inspect transaction receipts.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: POS Checkout Form */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
          className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 h-fit shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
          
          <h3 className="text-xl font-bold text-white flex items-center gap-2 mb-6 relative z-10">
            <Plus className="w-5 h-5 text-primary" />
            New POS Checkout
          </h3>

          <form onSubmit={handleCheckout} className="space-y-4 relative z-10">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Customer Name</label>
              <input 
                required 
                value={customerName} 
                onChange={(e) => setCustomerName(e.target.value)} 
                type="text" 
                className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm" 
                placeholder="Walk-in Customer" 
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Quantity</label>
              <input 
                required 
                value={quantity} 
                onChange={(e) => setQuantity(e.target.value)} 
                type="number" 
                min="1"
                className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl px-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm" 
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Total Price ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input 
                  required 
                  value={totalPrice} 
                  onChange={(e) => setTotalPrice(e.target.value)} 
                  type="number" 
                  step="0.01"
                  className="w-full bg-white/[0.03] border border-white/[0.1] rounded-xl pl-11 pr-4 py-3 text-white focus:border-primary focus:ring-1 focus:ring-primary transition-all text-sm" 
                  placeholder="25.00" 
                />
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={isSubmitting || !customerName || !totalPrice} 
              className="w-full mt-2 flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 hover:shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.4)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : "Complete Checkout"}
            </button>
          </form>
        </motion.div>

        {/* Right Side: Orders List with Invoice Preview */}
        <div className="lg:col-span-2">
          <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-primary" />
              Recent Transactions
            </h3>

            {isLoading ? (
              <div className="flex h-48 items-center justify-center">
                <Loader2 className="w-8 h-8 text-primary animate-spin" />
              </div>
            ) : (
              <div className="space-y-3">
                {orders.map((order) => (
                  <div 
                    key={order.id}
                    onClick={() => setSelectedOrder(order)}
                    className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] hover:border-white/[0.1] transition-all cursor-pointer group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                        <Receipt className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-white">Order #{order.id} - {order.customer_name || "Guest Customer"}</h4>
                        <p className="text-xs text-gray-400">Total Items: {order.quantity || 1}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <div className="text-sm font-bold text-emerald-400">${Number(order.total_price || 0).toFixed(2)}</div>
                        <span className="text-[10px] text-gray-500 uppercase tracking-wider">Paid via POS</span>
                      </div>
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3 h-3" /> Completed
                      </span>
                    </div>
                  </div>
                ))}

                {orders.length === 0 && (
                  <div className="py-16 text-center border border-white/[0.05] border-dashed rounded-2xl text-gray-500 text-sm">
                    No orders processed yet. Use the POS form on the left to create one!
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Invoice Modal Preview */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }} 
              animate={{ opacity: 1, scale: 1 }} 
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#09090b] border border-white/[0.1] rounded-3xl p-6 w-full max-w-md shadow-2xl relative space-y-6"
            >
              <button 
                onClick={() => setSelectedOrder(null)}
                className="absolute top-5 right-5 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center space-y-1">
                <div className="w-12 h-12 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center text-primary font-bold mx-auto mb-3 shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.3)]">
                  SC
                </div>
                <h3 className="text-xl font-extrabold text-white">SweetCrust Bakery</h3>
                <p className="text-xs text-gray-400">Official Order Invoice</p>
              </div>

              <div className="space-y-3 py-4 border-y border-white/[0.05] text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Order ID:</span>
                  <span className="text-white font-bold">#{selectedOrder.id}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Customer Name:</span>
                  <span className="text-white font-bold">{selectedOrder.customer_name || "Walk-in Guest"}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Quantity Purchased:</span>
                  <span className="text-white font-bold">{selectedOrder.quantity || 1} units</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Tax (5%):</span>
                  <span className="text-white font-bold">${(Number(selectedOrder.total_price || 0) * 0.05).toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base pt-2 border-t border-white/[0.05]">
                  <span className="font-bold text-white">Total Amount:</span>
                  <span className="font-extrabold text-emerald-400">${Number(selectedOrder.total_price || 0).toFixed(2)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => window.print()}
                  className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-sm bg-white/[0.05] border border-white/[0.1] text-white hover:bg-white/[0.1] transition-all"
                >
                  <Printer className="w-4 h-4 text-primary" /> Print Invoice
                </button>
                <button 
                  onClick={() => setSelectedOrder(null)}
                  className="flex-1 py-3 rounded-xl font-bold text-sm bg-primary text-white hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.3)]"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </motion.div>
  );
};