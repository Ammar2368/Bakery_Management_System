import { motion } from "framer-motion";
import { Grid, Layers, Plus, Sparkles } from "lucide-react";

export const Categories = () => {
  const categories = [
    { id: 1, name: "Artisanal Cakes", count: 12, desc: "Custom wedding, birthday, and celebration cakes." },
    { id: 2, name: "Fresh Pastries", count: 8, desc: "Croissants, Danishes, and flaky puffs." },
    { id: 3, name: "Sourdough Breads", count: 6, desc: "Organic fermented loaves baked daily." },
    { id: 4, name: "Cookies & Treats", count: 10, desc: "Choc-chip, macadamia, and butter biscuits." },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-[1600px] mx-auto pb-10 space-y-8">
      <div>
        <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500 tracking-tight">
          Product Categories
        </h2>
        <p className="text-gray-400 mt-2 text-sm font-medium">Organize your bakery catalog by classification.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((cat) => (
          <div key={cat.id} className="bg-[#09090b]/80 backdrop-blur-xl border border-white/[0.08] rounded-3xl p-6 shadow-2xl relative overflow-hidden group hover:border-primary/50 transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[60px] rounded-full pointer-events-none" />
            <div className="p-3 rounded-2xl bg-primary/10 text-primary w-fit mb-4">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-lg font-bold text-white mb-1">{cat.name}</h4>
            <p className="text-xs text-gray-400 mb-4">{cat.desc}</p>
            <div className="flex items-center justify-between pt-4 border-t border-white/[0.05] text-xs">
              <span className="text-gray-500">Items Listed:</span>
              <span className="font-bold text-emerald-400">{cat.count} products</span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};