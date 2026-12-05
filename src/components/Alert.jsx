// Mappa degli stili Tailwind v4 secondo la variante semantica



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