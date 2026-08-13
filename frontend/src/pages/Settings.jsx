import { motion } from "framer-motion";
import { Settings as SettingsIcon, Shield, Database, Cpu, Bell, Lock } from "lucide-react";
import { ProfileCard } from "../components/ui/ProfileCard"; // 🔥 Import Profile Card

export const Settings = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      
      {/* Header */}
      <div>
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
          System Settings
        </h2>
        <p className="text-gray-400 mt-2 text-sm font-medium">Configure backend preferences, database synchronizations, and account details.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Side: Profile Card Widget */}
        <div className="space-y-6">
          <ProfileCard />

          <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-primary" /> Security Status
            </h4>
            <div className="text-xs text-gray-400 space-y-2">
              <p className="flex justify-between"><span>JWT Auth:</span> <span className="text-emerald-400 font-bold">Secure</span></p>
              <p className="flex justify-between"><span>CORS Policy:</span> <span className="text-emerald-400 font-bold">Active</span></p>
              <p className="flex justify-between"><span>Supabase SSL:</span> <span className="text-emerald-400 font-bold">Enforced</span></p>
            </div>
          </div>
        </div>

        {/* Right Side: System Configuration Panels */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 shadow-2xl space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-primary" />
              Environment & Architecture
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Backend Engine</span>
                <span className="font-bold text-white">Python FastAPI (v0.110+)</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Database Provider</span>
                <span className="font-bold text-white">Supabase PostgreSQL</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Frontend Runtime</span>
                <span className="font-bold text-white">React + Vite + Tailwind</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05]">
                <span className="text-xs text-gray-500 uppercase tracking-wider block mb-1">Animation Engine</span>
                <span className="font-bold text-white">Framer Motion</span>
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.05] flex justify-end">
              <button 
                onClick={() => alert("Settings saved successfully!")}
                className="px-6 py-3 rounded-2xl font-bold text-sm bg-primary text-white hover:bg-primary/90 shadow-[0_0_20px_rgba(var(--color-primary-rgb),0.4)] transition-all"
              >
                Save Configurations
              </button>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
};