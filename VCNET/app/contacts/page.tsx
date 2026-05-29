import { AppShell } from "@/components/AppShell";
import { Panel } from "@/components/Panel";
import { contacts } from "@/lib/data";
import { Download, Search } from "lucide-react";

export default function ContactsPage() {
  return (
    <AppShell title="Contacts" subtitle="Save leads, tag customers, filter segments, and export contact data.">
      <Panel title="Customer Directory" action={<button className="button secondary"><Download size={17} /> Export</button>}>
        <div style={{ display: "flex", gap: 10, marginBottom: 14 }}>
          <div className="field" style={{ flex: 1 }}>
            <input className="input" placeholder="Search contacts or tags" />
          </div>
          <button className="button secondary" aria-label="Search"><Search size={17} /></button>
        </div>
        <table className="table">
          <thead><tr><th>Name</th><th>Phone</th><th>Tags</th><th>Last seen</th></tr></thead>
          <tbody>
            {contacts.map((contact) => (
              <tr key={contact.phone}>
                <td>{contact.name}</td>
                <td>{contact.phone}</td>
                <td>{contact.tags.map((tag) => <span className="badge" key={tag} style={{ marginRight: 6 }}>{tag}</span>)}</td>
                <td className="muted">{contact.lastSeen}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </AppShell>
  );
}
