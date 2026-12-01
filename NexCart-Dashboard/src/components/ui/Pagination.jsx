export default function Pagination({ page, totalPages, onPageChange, siblingCount = 1, className = "" }) {
  if (totalPages <= 1) return null;
  const pages = new Set([1, totalPages]);
  for (let p = Math.max(1, page - siblingCount); p <= Math.min(totalPages, page + siblingCount); p++) pages.add(p);
  const ordered = [...pages].sort((a, b) => a - b);
  const items = ordered.flatMap((p, i) => i && p - ordered[i - 1] > 1 ? ["…", p] : [p]);
  const button = "rounded-md border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40";
  return <nav aria-label="التنقل بين الصفحات" className={`flex items-center justify-center gap-1.5 ${className}`}>
    <button type="button" className={button} onClick={() => onPageChange(page - 1)} disabled={page <= 1} aria-label="الصفحة السابقة">السابق</button>
    {items.map((item, i) => item === "…" ? <span key={`dots-${i}`} className="px-1 text-slate-400" aria-hidden="true">…</span> : <button type="button" key={item} onClick={() => onPageChange(item)} aria-current={item === page ? "page" : undefined} className={`${button} ${item === page ? "border-cyan-700 bg-cyan-700 text-white hover:bg-cyan-800" : ""}`}>{item}</button>)}
    <button type="button" className={button} onClick={() => onPageChange(page + 1)} disabled={page >= totalPages} aria-label="الصفحة التالية">التالي</button>
  </nav>;
}
