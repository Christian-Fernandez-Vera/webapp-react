// Mappa degli stili Tailwind v4 secondo la variante semantica
const variantStyles = {
  success: "bg-emerald-50 border-emerald-300 text-emerald-900",
  danger: "bg-red-50 border-red-300 text-red-900",
  warning: "bg-amber-50 border-amber-300 text-amber-900",
  info: "bg-slate-100 border-slate-300 text-brand-dark",
};

export default function Alert({ type = "success", children }) {
  const style = variantStyles[type] || variantStyles.info;

  return (
    <div
      role="alert"
      className={`border rounded-md px-4 py-3 text-sm flex items-center gap-2.5 my-4 ${style}`}
    >
      {children}
    </div>
  );
}