import { motion } from "framer-motion";

export const GlassCard = ({ children, className = "", delay = 0, ...props }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.1, 0.25, 1] }}
      className={`bg-surface backdrop-blur-xl border border-border rounded-2xl shadow-2xl ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};