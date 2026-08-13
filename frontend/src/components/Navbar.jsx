import { motion } from "framer-motion";
import { CommandMenu } from "./CommandMenu";
import { NotificationBell } from "./ui/NotificationBell";

export const Navbar = () => {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -10 }} 
      animate={{ opacity: 1, y: 0 }} 
      className="flex items-center justify-between py-4 mb-6 border-b border-white/[0.05]"
    >
      <div>
        <h3 className="text-xl font-extrabold text-white">SweetCrust Operations</h3>
        <p className="text-xs text-gray-400">Manage your artisanal bakery workflow seamlessly.</p>
      </div>

      <div className="flex items-center gap-3">
        <CommandMenu />
        <NotificationBell />
      </div>
    </motion.header>
  );
};