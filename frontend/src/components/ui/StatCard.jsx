import { motion } from "framer-motion";

function StatCard({
  title,
  value,
  icon,
  change,
  color = "violet",
  delay = 0,
}) {
  const glow = {
    violet: "from-violet-500/20 to-fuchsia-500/10",
    blue: "from-blue-500/20 to-cyan-500/10",
    emerald: "from-emerald-500/20 to-green-500/10",
    amber: "from-amber-500/20 to-orange-500/10",
  };

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.5,
        delay,
      }}
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      className="
        relative
        overflow-hidden
        rounded-3xl
        border
        border-white/10
        bg-white/5
        backdrop-blur-2xl
        shadow-2xl
        p-6
      "
    >
      {/* Background Glow */}
      <div
        className={`
          absolute
          inset-0
          bg-gradient-to-br
          ${glow[color]}
          opacity-60
        `}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm text-slate-400">
              {title}
            </p>

            <h2 className="mt-3 text-4xl font-bold text-white">
              {value}
            </h2>

            <div className="mt-4 inline-flex rounded-full bg-emerald-500/20 px-3 py-1 text-sm font-semibold text-emerald-400">
              ▲ {change}
            </div>

          </div>

          <div
            className="
              flex
              h-16
              w-16
              items-center
              justify-center
              rounded-2xl
              bg-white/10
              text-white
              shadow-lg
            "
          >
            {icon}
          </div>

        </div>
      </div>
    </motion.div>
  );
}

export default StatCard;