import { AppShell } from "@/components/AppShell";
import { MetricCard } from "@/components/MetricCard";
import { Panel } from "@/components/Panel";
import { activity, metrics } from "@/lib/data";

export default function DashboardPage() {
  return (
    <AppShell title="Dashboard" subtitle="Real-time WhatsApp operations, leads, and broadcast health.">
      <div className="grid grid-4">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>
      <div className="grid grid-2" style={{ marginTop: 16 }}>
        <Panel title="Leads Analytics">
          <div className="grid">
            {["Inbound leads", "Qualified", "Demo booked", "Converted"].map((label, index) => (
              <div key={label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span>{label}</span>
                  <span className="muted">{[82, 64, 41, 27][index]}%</span>
                </div>
                <div className="progress">
                  <span style={{ width: `${[82, 64, 41, 27][index]}%` }} />
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Real-Time Activity">
          <table className="table">
            <tbody>
              {activity.map((row) => (
                <tr key={row.event}>
                  <td>{row.event}</td>
                  <td>
                    <span className="badge good">{row.status}</span>
                  </td>
                  <td className="muted">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </AppShell>
  );
}
