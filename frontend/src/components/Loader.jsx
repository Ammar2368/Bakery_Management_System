import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[300px] w-full space-y-3">
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        className="p-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary shadow-[0_0_15px_rgba(var(--color-primary-rgb),0.3)]"
      >
        <Loader2 className="w-6 h-6 animate-spin" />
      </motion.div>
      <span className="text-xs font-semibold text-gray-400 tracking-wider uppercase">Loading SweetCrust Data...</span>
    </div>
  );
};