import { AppShell } from "@/components/AppShell";
import { Panel } from "@/components/Panel";

export default function AutomationPage() {
  const rules = ["Auto reply after business hours", "Welcome message for new chats", "Keyword: price", "Scheduled renewal reminder"];
  return (
    <AppShell title="Automation" subtitle="Create welcome, away, keyword, and scheduled WhatsApp workflows.">
      <div className="grid grid-2">
        <Panel title="Rule Builder">
          <div className="grid">
            <select className="select"><option>Keyword-based reply</option><option>Welcome message</option><option>Away message</option><option>Scheduled message</option></select>
            <input className="input" placeholder="Keyword or trigger" />
            <textarea className="textarea" placeholder="Automated response" />
            <button className="button">Save Automation</button>
          </div>
        </Panel>
        <Panel title="Active Rules">
          <table className="table">
            <tbody>
              {rules.map((rule, index) => (
                <tr key={rule}>
                  <td>{rule}</td>
                  <td><span className={index === 0 ? "badge warn" : "badge good"}>{index === 0 ? "Away" : "Enabled"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </AppShell>
  );
}
