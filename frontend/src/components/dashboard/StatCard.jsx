import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { PremiumCard } from "../ui/PremiumCard";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";

export const StatCard = ({ title, numericValue, prefix = "", suffix = "", trend, trendValue, icon: Icon, delay }) => {
  const isPositive = trend === "up";
  
  // Animated Number Logic
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => {
    if (numericValue % 1 !== 0) return latest.toFixed(2);
    return Math.round(latest).toLocaleString();
  });

  useEffect(() => {
    const controls = animate(count, numericValue, { duration: 2, delay: delay + 0.2, ease: "easeOut" });
    return controls.stop;
  }, [numericValue, delay]);

  return (
    <PremiumCard delay={delay} className="group hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(139,92,246,0.2)] transition-all duration-500 relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="flex justify-between items-start mb-6">
        <motion.div 
          whileHover={{ rotate: 15, scale: 1.15 }}
          className="p-3 rounded-xl bg-gradient-to-br from-white/[0.08] to-transparent border border-white/[0.05] text-primary shadow-lg shadow-primary/20 backdrop-blur-md"
        >
          <Icon className="w-5 h-5 drop-shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: delay + 0.4 }}
          className={`flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-md border backdrop-blur-md ${
            isPositive ? "text-emerald-400 bg-emerald-400/10 border-emerald-400/20 shadow-[0_0_15px_rgba(52,211,153,0.15)]" 
                       : "text-rose-400 bg-rose-400/10 border-rose-400/20 shadow-[0_0_15px_rgba(251,113,133,0.15)]"
          }`}
        >
          {isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
          {trendValue}
        </motion.div>
      </div>
      
      <div className="relative z-10">
        <p className="text-xs text-gray-400 font-semibold tracking-[0.15em] mb-2 uppercase">{title}</p>
        <div className="flex items-baseline gap-1 text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 tracking-tight drop-shadow-sm">
          {prefix && <span>{prefix}</span>}
          <motion.span>{rounded}</motion.span>
          {suffix && <span>{suffix}</span>}
        </div>
      </div>
    </PremiumCard>
  );
};