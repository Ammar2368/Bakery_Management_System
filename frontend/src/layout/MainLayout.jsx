import { Link, useLocation } from "react-router-dom";
import { LayoutDashboard, Package, ShoppingCart, Users, BarChart3, Settings, Croissant } from "lucide-react";
import { useCustomers } from "../hooks/useCustomers";
import { motion } from "framer-motion";
import { CommandMenu } from "../components/CommandMenu";
import { NotificationBell } from "../components/ui/NotificationBell";

export const MainLayout = ({ children }) => {
  const location = useLocation();
  const { customers = [] } = useCustomers();

  const navItems = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/products", label: "Products", icon: Package },
    { path: "/orders", label: "Orders", icon: ShoppingCart },
    { path: "/customers", label: "Customers", icon: Users, badge: customers.length },
    { path: "/analytics", label: "Analytics", icon: BarChart3 },
    { path: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-white flex relative overflow-hidden">
      
      {/* Animated Ambient Background Light Scenes */}
      <motion.div 
        animate={{ 
          x: [0, 100, -50, 0], 
          y: [0, -80, 50, 0], 
          scale: [1, 1.2, 0.9, 1] 
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[-10%] left-[10%] w-[500px] h-[500px] bg-primary/15 blur-[140px] rounded-full pointer-events-none z-0" 
      />
      <motion.div 
        animate={{ 
          x: [0, -120, 80, 0], 
          y: [0, 100, -60, 0], 
          scale: [1, 0.8, 1.3, 1] 
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-10%] right-[5%] w-[600px] h-[600px] bg-purple-600/10 blur-[160px] rounded-full pointer-events-none z-0" 
      />

      {/* Sidebar */}
      <aside className="w-64 border-r border-white/[0.05] p-6 flex flex-col justify-between hidden lg:flex bg-[#09090b]/40 backdrop-blur-2xl z-10">
        <div className="space-y-6">
          
          {/* Custom Bakery Logo & Rebranded Title */}
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-primary to-orange-400 p-0.5 shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.4)]">
              <div className="w-full h-full bg-[#09090b] rounded-[14px] flex items-center justify-center text-primary">
                <Croissant className="w-5 h-5 text-primary animate-pulse" />
              </div>
            </div>
            <div>
              <h1 className="font-extrabold text-base tracking-tight text-white leading-tight">
                SweetCrust
              </h1>
              <span className="text-[10px] text-gray-400 font-medium tracking-wider uppercase">Artisanal Bakery</span>
            </div>
          </div>

          {/* Command Menu & Notification Bell Header Controls */}
          <div className="px-1 flex items-center gap-2">
            <div className="flex-1">
              <CommandMenu />
            </div>
            <NotificationBell />
          </div>

          <nav className="space-y-1.5 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center justify-between px-4 py-3 rounded-2xl font-semibold text-sm transition-all duration-300 ${
                    isActive 
                      ? "bg-primary text-white shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.4)]" 
                      : "text-gray-400 hover:text-white hover:bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </div>
                  {item.badge > 0 && (
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${isActive ? "bg-white/20 text-white" : "bg-white/10 text-gray-300"}`}>
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] text-xs text-gray-500">
          <p className="font-bold text-gray-400 mb-1">System Active</p>
          Node: v18.16.0 / FastAPI
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 overflow-y-auto z-10 relative">
        {children}
      </main>
    </div>
  );
};