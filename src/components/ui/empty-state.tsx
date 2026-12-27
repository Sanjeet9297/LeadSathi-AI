import type { LucideIcon } from "lucide-react";

export function EmptyState({ icon: Icon, title, children }: {
  icon: LucideIcon; title: string; children: React.ReactNode;
}) {
  return <div className="empty-state"><span className="empty-icon"><Icon size={25} /></span>
    <h3>{title}</h3><p>{children}</p></div>;
}
