import type { LucideIcon } from "lucide-react";

export function MetricCard({ title, icon: Icon, detail }: { title: string; icon: LucideIcon; detail: string }) {
  return <article className="metric-card">
    <div className="metric-top"><span className="metric-icon"><Icon size={19} /></span><span className="metric-dash">—</span></div>
    <h3>{title}</h3><p>{detail}</p>
  </article>;
}
