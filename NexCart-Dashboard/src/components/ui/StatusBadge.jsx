const styles = { success: "bg-emerald-50 text-emerald-700 ring-emerald-600/20", warning: "bg-amber-50 text-amber-700 ring-amber-600/20", danger: "bg-rose-50 text-rose-700 ring-rose-600/20", info: "bg-cyan-50 text-cyan-700 ring-cyan-600/20", neutral: "bg-slate-100 text-slate-700 ring-slate-600/20" };
export default function StatusBadge({ children, status = "neutral", className = "" }) {
  return <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${styles[status] ?? styles.neutral} ${className}`}>{children}</span>;
}
