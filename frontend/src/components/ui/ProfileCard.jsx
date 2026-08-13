import { motion } from "framer-motion";
import { ShieldCheck, Mail, Sparkles, Award } from "lucide-react";

export const ProfileCard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 w-48 h-48 bg-primary/15 blur-[80px] rounded-full pointer-events-none" />

      <div className="flex items-center gap-4 relative z-10">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-primary to-orange-400 p-0.5 shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.4)]">
            <div className="w-full h-full bg-[#09090b] rounded-[14px] flex items-center justify-center text-primary font-extrabold text-2xl">
              SC
            </div>
          </div>
          <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-[#09090b]" />
        </div>

        <div>
          <h4 className="text-lg font-extrabold text-white flex items-center gap-2">
            SweetCrust Admin
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
          </h4>
          <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
            <Mail className="w-3.5 h-3.5 text-gray-500" /> admin@sweetcrust.com
          </p>
        </div>
      </div>

      <div className="mt-6 pt-4 border-t border-white/[0.05] flex items-center justify-between text-xs text-gray-400 relative z-10">
        <span className="flex items-center gap-1.5 font-medium">
          <Award className="w-4 h-4 text-primary" /> Full Stack System
        </span>
        <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary font-bold border border-primary/20 flex items-center gap-1">
          <Sparkles className="w-3 h-3" /> Pro Tier
        </span>
      </div>
    </motion.div>
  );
};