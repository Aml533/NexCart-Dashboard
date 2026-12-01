import { AlertCircle, Inbox, RefreshCw } from "lucide-react";
import Button from "./Button";

export function LoadingState({ message = "جاري التحميل...", className = "" }) {
  return <div role="status" className={`flex flex-col items-center gap-3 py-10 text-center text-sm text-slate-500 ${className}`}><span className="size-8 animate-spin rounded-full border-4 border-cyan-100 border-t-cyan-700" /><span>{message}</span></div>;
}
export function EmptyState({ title = "لا توجد بيانات", description, action, className = "" }) {
  return <div className={`flex flex-col items-center gap-3 py-10 text-center ${className}`}><Inbox className="text-slate-400" size={36} aria-hidden="true"/><h3 className="font-semibold text-slate-800">{title}</h3>{description && <p className="max-w-md text-sm text-slate-500">{description}</p>}{action}</div>;
}
export function ErrorState({ title = "حدث خطأ", description = "تعذر تحميل البيانات. حاول مرة أخرى.", onRetry, className = "" }) {
  return <div role="alert" className={`flex flex-col items-center gap-3 py-10 text-center ${className}`}><AlertCircle className="text-rose-600" size={36} aria-hidden="true"/><h3 className="font-semibold text-slate-800">{title}</h3><p className="max-w-md text-sm text-slate-500">{description}</p>{onRetry && <Button variant="secondary" onClick={onRetry}><RefreshCw size={15}/>حاول مرة أخرى</Button>}</div>;
}
