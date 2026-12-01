export default function Input({ label, id, error, hint, className = "", ...props }) {
  const inputId = id ?? props.name;
  return <div className="w-full space-y-1.5">
    {label && <label htmlFor={inputId} className="block text-sm font-medium text-slate-700">{label}{props.required && <span className="text-rose-600"> *</span>}</label>}
    <input id={inputId} aria-invalid={Boolean(error)} aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined} className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 disabled:bg-slate-100 disabled:text-slate-500 ${error ? "border-rose-500" : "border-slate-300"} ${className}`} {...props} />
    {error && <p id={`${inputId}-error`} role="alert" className="text-sm text-rose-600">{error}</p>}{!error && hint && <p id={`${inputId}-hint`} className="text-sm text-slate-500">{hint}</p>}
  </div>;
}
