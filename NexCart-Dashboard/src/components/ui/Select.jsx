export default function Select({ label, id, error, hint, options = [], placeholder = "اختر...", className = "", ...props }) {
  const selectId = id ?? props.name;
  return <div className="w-full space-y-1.5">
    {label && <label htmlFor={selectId} className="block text-sm font-medium text-slate-700">{label}{props.required && <span className="text-rose-600"> *</span>}</label>}
    <select id={selectId} aria-invalid={Boolean(error)} aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined} className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 disabled:bg-slate-100 ${error ? "border-rose-500" : "border-slate-300"} ${className}`} {...props}>
      {placeholder && <option value="" disabled>{placeholder}</option>}{options.map((option) => typeof option === "string" ? <option key={option} value={option}>{option}</option> : <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}
    </select>
    {error && <p id={`${selectId}-error`} role="alert" className="text-sm text-rose-600">{error}</p>}{!error && hint && <p id={`${selectId}-hint`} className="text-sm text-slate-500">{hint}</p>}
  </div>;
}
