import { motion } from "framer-motion";
import { BellRing, AlertTriangle, CheckCircle2, ShieldCheck, Activity } from "lucide-react";

export const Alerts = () => {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      <div>
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
          System Alerts & Logs
        </h2>
        <p className="text-gray-400 mt-2 text-sm font-medium">Real-time monitoring of security events, stock thresholds, and background tasks.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl">
          <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider block mb-2">Active Warnings</span>
          <div className="text-3xl font-extrabold text-white">0</div>
          <span className="text-xs text-emerald-400 font-bold mt-2 flex items-center gap-1">All systems clear</span>
        </div>
        <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl">
          <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider block mb-2">Database Health</span>
          <div className="text-3xl font-extrabold text-emerald-400">100%</div>
          <span className="text-xs text-emerald-400 font-bold mt-2 flex items-center gap-1">Supabase synchronized</span>
        </div>
        <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl">
          <span className="text-gray-400 text-xs font-semibold uppercase tracking-wider block mb-2">API Latency</span>
          <div className="text-3xl font-extrabold text-white">24ms</div>
          <span className="text-xs text-sky-400 font-bold mt-2 flex items-center gap-1">FastAPI optimal</span>
        </div>
      </div>

      <div className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-8 shadow-2xl space-y-4">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <BellRing className="w-5 h-5 text-primary" />
          Recent Event Feed
        </h3>

        <div className="space-y-3">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400"><CheckCircle2 className="w-5 h-5" /></div>
              <div>
                <h4 className="text-sm font-bold text-white">Database Connection Established</h4>
                <p className="text-xs text-gray-400">Supabase backend connection verified successfully.</p>
              </div>
            </div>
            <span className="text-xs text-gray-500">Just now</span>
          </div>

          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary"><Activity className="w-5 h-5" /></div>
              <div>
                <h4 className="text-sm font-bold text-white">CORS Middleware Loaded</h4>
                <p className="text-xs text-gray-400">FastAPI security headers active for frontend requests.</p>
              </div>
            </div>
            <span className="text-xs text-gray-500">5m ago</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};