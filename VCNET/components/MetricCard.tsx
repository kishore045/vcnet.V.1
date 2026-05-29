import type { LucideIcon } from "lucide-react";

export function MetricCard({ label, value, trend, icon: Icon }: { label: string; value: string; trend: string; icon: LucideIcon }) {
  return (
    <section className="glass card metric">
      <div>
        <span className="muted">{label}</span>
        <strong>{value}</strong>
        <span className="badge good">{trend}</span>
      </div>
      <div className="icon">
        <Icon size={20} />
      </div>
    </section>
  );
}
