import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Search, LayoutDashboard, Package, ShoppingCart, Users, BarChart3, Settings, X, Sparkles } from "lucide-react";

export const CommandMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Toggle with Ctrl + K or Cmd + K
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const actions = [
    { label: "Go to Dashboard", icon: LayoutDashboard, path: "/" },
    { label: "Manage Products & Inventory", icon: Package, path: "/products" },
    { label: "Open Orders & POS", icon: ShoppingCart, path: "/orders" },
    { label: "View Client Network", icon: Users, path: "/customers" },
    { label: "Open Advanced Analytics", icon: BarChart3, path: "/analytics" },
    { label: "System Settings", icon: Settings, path: "/settings" },
  ];

  const filteredActions = actions.filter((action) =>
    action.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      {/* Floating Trigger Button in top bar or header */}
      <button 
        onClick={() => setIsOpen(true)}
        className="hidden md:flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/[0.03] border border-white/[0.08] text-gray-400 hover:text-white hover:bg-white/[0.06] transition-all text-xs font-semibold shadow-lg"
      >
        <Search className="w-3.5 h-3.5 text-primary" />
        <span>Quick Search...</span>
        <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] text-gray-300 font-mono">Ctrl K</kbd>
      </button>

      {/* Modal Overlay */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4 bg-black/80 backdrop-blur-md">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: -20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              className="bg-[#09090b] border border-white/[0.1] rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden relative"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

              <div className="flex items-center px-6 py-4 border-b border-white/[0.08] gap-3">
                <Sparkles className="w-5 h-5 text-primary" />
                <input 
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Type a command or search pages..." 
                  className="w-full bg-transparent text-white placeholder-gray-500 focus:outline-none text-sm font-medium"
                />
                <button onClick={() => setIsOpen(false)} className="p-1.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 max-h-80 overflow-y-auto space-y-1">
                {filteredActions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <button
                      key={action.path}
                      onClick={() => {
                        navigate(action.path);
                        setIsOpen(false);
                      }}
                      className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-primary/20 text-gray-300 hover:text-white transition-all text-sm group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-xl bg-white/5 text-gray-400 group-hover:text-primary group-hover:bg-primary/20 transition-all">
                          <Icon className="w-4 h-4" />
                        </div>
                        <span className="font-semibold">{action.label}</span>
                      </div>
                      <span className="text-xs text-gray-500 group-hover:text-gray-300 font-mono">Jump →</span>
                    </button>
                  );
                })}

                {filteredActions.length === 0 && (
                  <div className="py-10 text-center text-gray-500 text-sm">
                    No matching commands found.
                  </div>
                )}
              </div>

              <div className="px-6 py-3 bg-white/[0.02] border-t border-white/[0.05] flex justify-between items-center text-[11px] text-gray-500">
                <span>Navigate with arrow keys or click</span>
                <span className="font-mono">Press ESC to close</span>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};