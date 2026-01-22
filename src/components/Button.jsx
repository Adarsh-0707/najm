export default function Button({
  children,
  className = "",
  variant = "primary",
  ...props
}) {
  const base =
    "inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2";
  const variants = {
    primary:
      "bg-navy-900 text-white hover:bg-navy-800 focus:ring-navy-900 shadow-soft",
    outline:
      "border border-slate-200 bg-white text-slate-900 hover:bg-slate-50 focus:ring-slate-300",
    gold: "bg-gold text-navy-950 hover:opacity-90 focus:ring-gold shadow-soft",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
