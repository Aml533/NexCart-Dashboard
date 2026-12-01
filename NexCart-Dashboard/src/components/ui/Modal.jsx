import { useEffect } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";

export default function Modal({ open, onClose, title, description, children, size = "md" }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => { if (event.key === "Escape") onClose?.(); };
    document.addEventListener("keydown", onKeyDown);
    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKeyDown); document.body.style.overflow = oldOverflow; };
  }, [open, onClose]);
  if (!open) return null;
  const widths = { sm: "max-w-sm", md: "max-w-lg", lg: "max-w-2xl", xl: "max-w-4xl" };
  return createPortal(<div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose?.(); }}>
    <section role="dialog" aria-modal="true" aria-labelledby="shared-modal-title" aria-describedby={description ? "shared-modal-description" : undefined} className={`w-full ${widths[size] ?? widths.md} rounded-2xl bg-white p-6 shadow-2xl`}>
      <header className="mb-5 flex items-start justify-between gap-4"><div><h2 id="shared-modal-title" className="text-lg font-semibold text-slate-900">{title}</h2>{description && <p id="shared-modal-description" className="mt-1 text-sm text-slate-500">{description}</p>}</div><button type="button" onClick={onClose} aria-label="إغلاق" className="rounded-md p-1 text-slate-500 hover:bg-slate-100"><X size={20} /></button></header>{children}
    </section>
  </div>, document.body);
}
