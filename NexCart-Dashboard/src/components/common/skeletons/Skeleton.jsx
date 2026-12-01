export default function Skeleton({ className = "", circle = false }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse bg-slate-200 ${circle ? "rounded-full" : "rounded-md"} ${className}`}
    />
  );
}
