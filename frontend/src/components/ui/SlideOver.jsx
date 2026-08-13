import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export const SlideOver = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Background Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: "100%", opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "100%", opacity: 0.5 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-[#09090b] border-l border-white/[0.05] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-white/[0.05] bg-white/[0.02]">
              <h2 className="text-lg font-bold text-white tracking-tight">{title}</h2>
              <button 
                onClick={onClose}
                className="p-2 rounded-full hover:bg-white/[0.1] text-gray-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-6 relative">
               {/* Background Glow */}
              <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
              <div className="relative z-10">
                {children}
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-5 border-t border-white/[0.05] bg-white/[0.02] flex justify-end gap-3">
              <button onClick={onClose} className="px-4 py-2 text-sm font-semibold text-gray-300 hover:text-white transition-colors">
                Cancel
              </button>
              <button className="px-5 py-2 text-sm font-semibold text-white bg-primary hover:bg-primary-hover rounded-xl shadow-[0_0_15px_rgba(139,92,246,0.4)] transition-all active:scale-95">
                Save Product
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};