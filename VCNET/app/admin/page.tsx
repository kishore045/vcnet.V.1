import { AppShell } from "@/components/AppShell";
import { MetricCard } from "@/components/MetricCard";
import { Panel } from "@/components/Panel";
import { users } from "@/lib/data";
import { CreditCard, MessageCircle, ShieldCheck, Users } from "lucide-react";

export default function AdminPage() {
  const adminMetrics = [
    { label: "Users", value: "1,248", trend: "+9.1%", icon: Users },
    { label: "Subscriptions", value: "842", trend: "67% paid", icon: CreditCard },
    { label: "Messages", value: "3.8M", trend: "+22%", icon: MessageCircle },
    { label: "Healthy Accounts", value: "98.4%", trend: "Live", icon: ShieldCheck }
  ];

  return (
    <AppShell title="Admin Panel" subtitle="Manage users, subscriptions, analytics, and account status.">
      <div className="grid grid-4">{adminMetrics.map((metric) => <MetricCard key={metric.label} {...metric} />)}</div>
      <div style={{ marginTop: 16 }}>
        <Panel title="User Management">
          <table className="table">
            <thead><tr><th>Workspace</th><th>Plan</th><th>Messages</th><th>Status</th></tr></thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.name}>
                  <td>{user.name}</td>
                  <td>{user.plan}</td>
                  <td>{user.messages}</td>
                  <td><span className={user.status === "Active" ? "badge good" : "badge warn"}>{user.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </AppShell>
  );
}
