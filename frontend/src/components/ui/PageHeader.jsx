import { motion } from "framer-motion";
import { Bell, CalendarDays } from "lucide-react";

function PageHeader({
  title,
  subtitle,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.6,
      }}
      className="mb-10 flex items-center justify-between"
    >
      <div>

        <p className="text-sm uppercase tracking-[0.35em] text-violet-400">
          SweetCrust Bakery
        </p>

        <h1 className="mt-2 text-5xl font-black text-white">
          {title}
        </h1>

        <p className="mt-3 text-lg text-slate-400">
          {subtitle}
        </p>

      </div>

      <div className="flex items-center gap-4">

        <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 backdrop-blur-xl">

          <CalendarDays
            size={20}
            className="text-violet-400"
          />

          <span className="text-sm text-slate-300">
            {new Date().toLocaleDateString()}
          </span>

        </div>

        <button
          className="
            rounded-2xl
            border
            border-white/10
            bg-white/5
            p-4
            backdrop-blur-xl
            transition-all
            duration-300
            hover:scale-110
            hover:border-violet-500/40
            hover:bg-violet-500/10
          "
        >
          <Bell
            className="text-white"
            size={20}
          />
        </button>

      </div>

    </motion.div>
  );
}

export default PageHeader;