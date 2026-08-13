import { motion } from "framer-motion";

function Card({ children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={`
        rounded-3xl
        bg-white/10
        backdrop-blur-2xl
        border
        border-white/10
        shadow-2xl
        p-6
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}

export default Card;