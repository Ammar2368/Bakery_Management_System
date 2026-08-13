import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, CheckCircle2, ShoppingBag, AlertTriangle, X } from "lucide-react";

export const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, title: "New Order Placed", desc: "Order #3 was successfully completed.", time: "2m ago", type: "order" },
    { id: 2, title: "Inventory Stable", desc: "All bakery products are well-stocked.", time: "1h ago", type: "stock" },
    { id: 3, title: "System Operational", desc: "FastAPI & Supabase connected smoothly.", time: "3h ago", type: "system" },
  ]);

  const clearAll = () => setNotifications([]);

  return (
    <div className="relative">
      {/* Bell Trigger Button */}
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-3 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-gray-400 hover:text-white hover:bg-white/[0.06] transition-all shadow-lg"
      >
        <Bell className="w-4 h-4" />
        {notifications.length > 0 && (
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-primary animate-ping" />
        )}
      </button>

      {/* Notification Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="absolute right-0 mt-3 w-80 sm:w-96 bg-[#09090b] border border-white/[0.1] rounded-3xl shadow-2xl overflow-hidden z-50 backdrop-blur-2xl"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/[0.08]">
              <div className="flex items-center gap-2">
                <Bell className="w-4 h-4 text-primary" />
                <h4 className="font-extrabold text-sm text-white">Notifications</h4>
              </div>
              {notifications.length > 0 && (
                <button 
                  onClick={clearAll}
                  className="text-xs text-gray-400 hover:text-white transition-colors"
                >
                  Clear all
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto p-3 space-y-2">
              {notifications.map((notif) => (
                <div 
                  key={notif.id}
                  className="p-3 rounded-2xl bg-white/[0.02] border border-white/[0.05] hover:bg-white/[0.04] transition-all flex items-start gap-3"
                >
                  <div className="p-2 rounded-xl bg-primary/10 text-primary mt-0.5">
                    {notif.type === "order" ? <ShoppingBag className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h5 className="text-xs font-bold text-white">{notif.title}</h5>
                      <span className="text-[10px] text-gray-500">{notif.time}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{notif.desc}</p>
                  </div>
                </div>
              ))}

              {notifications.length === 0 && (
                <div className="py-10 text-center text-gray-500 text-xs">
                  No new notifications.
                </div>
              )}
            </div>

            <div className="px-6 py-3 bg-white/[0.02] border-t border-white/[0.05] text-center text-[10px] text-gray-500 font-mono">
              SweetCrust Real-time Alerts Engine
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};