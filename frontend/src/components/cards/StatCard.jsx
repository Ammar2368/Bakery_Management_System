import { motion } from "framer-motion";

function StatCard({
  title,
  value,
  icon,
  color = "from-violet-600 to-indigo-600",
}) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      transition={{
        duration: 0.25,
      }}
      className="
      relative
      overflow-hidden
      rounded-3xl
      p-6
      bg-white/10
      backdrop-blur-2xl
      border
      border-white/10
      shadow-2xl
      "
    >
      <div
        className={`
        absolute
        top-0
        right-0
        h-28
        w-28
        rounded-full
        bg-gradient-to-br
        ${color}
        opacity-20
        blur-3xl
        `}
      />

      <div className="flex items-center justify-between">

        <div>

          <p className="text-gray-300 text-sm">
            {title}
          </p>

          <h2 className="mt-2 text-4xl font-bold text-white">
            {value}
          </h2>

        </div>

        <div
          className={`
          rounded-2xl
          p-4
          bg-gradient-to-br
          ${color}
          shadow-lg
          `}
        >
          {icon}
        </div>

      </div>
    </motion.div>
  );
}

export default StatCard;