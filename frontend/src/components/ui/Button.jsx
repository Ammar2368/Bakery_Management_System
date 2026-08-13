import { motion } from "framer-motion";
import clsx from "clsx";

function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
}) {
  const baseStyle =
    "px-6 py-3 rounded-2xl font-semibold transition-all duration-300 shadow-lg";

  const variants = {
    primary:
      "bg-gradient-to-r from-violet-600 to-indigo-600 text-white hover:scale-105 hover:shadow-violet-500/40",

    secondary:
      "bg-slate-800 text-white hover:bg-slate-700",

    success:
      "bg-emerald-500 text-white hover:bg-emerald-600",

    danger:
      "bg-red-500 text-white hover:bg-red-600",

    outline:
      "border border-white/20 backdrop-blur-xl bg-white/10 text-white hover:bg-white/20",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      disabled={disabled}
      onClick={onClick}
      type={type}
      className={clsx(baseStyle, variants[variant], className)}
    >
      {children}
    </motion.button>
  );
}

export default Button;