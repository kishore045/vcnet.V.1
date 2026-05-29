import { AppShell } from "@/components/AppShell";
import { Panel } from "@/components/Panel";
import { QrCode, Smartphone, Wifi } from "lucide-react";

export default function WhatsAppPage() {
  return (
    <AppShell title="WhatsApp QR Login" subtitle="Connect and monitor multi-device WhatsApp sessions through Evolution API.">
      <div className="grid grid-2">
        <Panel title="Scan QR">
          <div style={{ display: "grid", placeItems: "center", minHeight: 340 }}>
            <div style={{ width: 230, height: 230, display: "grid", placeItems: "center", border: "1px solid var(--line)", borderRadius: 8, background: "white", color: "#06100d" }}>
              <QrCode size={168} />
            </div>
            <button className="button" style={{ marginTop: 18 }}>
              Refresh QR
            </button>
          </div>
        </Panel>
        <Panel title="Connected Sessions">
          <table className="table">
            <tbody>
              {["sales-main", "support-team", "billing-desk"].map((name, index) => (
                <tr key={name}>
                  <td>
                    <Smartphone size={16} /> {name}
                  </td>
                  <td>{index === 2 ? "+91 77008 80099" : "+91 98765 43210"}</td>
                  <td>
                    <span className={index === 1 ? "badge warn" : "badge good"}>
                      <Wifi size={13} />
                      {index === 1 ? "Syncing" : "Connected"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </AppShell>
  );
}
