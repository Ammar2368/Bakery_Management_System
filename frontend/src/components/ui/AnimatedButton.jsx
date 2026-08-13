import { motion } from "framer-motion";

export const AnimatedButton = ({ children, onClick, icon: Icon }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="relative inline-flex items-center gap-2 overflow-hidden rounded-xl p-[1px] focus:outline-none group cursor-pointer"
    >
      <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#09090b_0%,#8b5cf6_50%,#09090b_100%)]" />
      <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-xl bg-[#09090b] px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-3xl transition-colors group-hover:bg-[#09090b]/80">
        {Icon && <Icon className="w-4 h-4 text-primary" />}
        {children}
      </span>
    </motion.button>
  );
};