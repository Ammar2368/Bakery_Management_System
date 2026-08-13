import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

export const Navbar = () => {
  const location = useLocation();
  const pageTitle = location.pathname === "/" 
    ? "Dashboard" 
    : location.pathname.split("/")[1].charAt(0).toUpperCase() + location.pathname.split("/")[1].slice(1);

  return (
    <header className="h-16 border-b border-border bg-background/50 backdrop-blur-md flex items-center justify-between px-6 md:px-8 z-20 sticky top-0">
      <h1 className="text-xl font-semibold text-white/90 tracking-tight">{pageTitle}</h1>
      
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 focus-within:border-primary/50 transition-colors">
          <Search className="w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent border-none outline-none text-sm text-white placeholder:text-gray-500 w-48"
          />
        </div>

        <button className="relative p-2 rounded-full hover:bg-surface transition-colors">
          <Bell className="w-5 h-5 text-gray-400" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full animate-pulse"></span>
        </button>

        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 border border-border cursor-pointer" />
      </div>
    </header>
  );
};