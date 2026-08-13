export const Badge = ({ children, variant = "default" }) => {
  const variants = {
    default: "bg-gray-500/10 text-gray-400 border-gray-500/20",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    danger: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    primary: "bg-primary/10 text-primary-400 border-primary/20",
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border backdrop-blur-md ${variants[variant]}`}>
      {children}
    </span>
  );
};