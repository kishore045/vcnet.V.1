import { AppShell } from "@/components/AppShell";
import { Panel } from "@/components/Panel";
import { FileText, Image, Play, Upload } from "lucide-react";

export default function BulkPage() {
  return (
    <AppShell title="Bulk Messaging" subtitle="Build personalized WhatsApp campaigns with media, CSV import, and reports.">
      <div className="grid grid-2">
        <Panel title="Campaign Composer">
          <div className="grid">
            <input className="input" placeholder="Campaign name" />
            <textarea className="textarea" placeholder="Hi {{name}}, your order update is ready." />
            <div className="grid grid-3">
              <button className="button secondary"><Upload size={17} /> CSV</button>
              <button className="button secondary"><Image size={17} /> Media</button>
              <button className="button secondary"><FileText size={17} /> PDF</button>
            </div>
            <button className="button"><Play size={17} /> Start Campaign</button>
          </div>
        </Panel>
        <Panel title="Progress Report">
          <div className="grid">
            {[
              ["Queued", "4,280", "82%"],
              ["Delivered", "3,910", "72%"],
              ["Failed", "118", "8%"]
            ].map(([label, value, width]) => (
              <div key={label}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
                <div className="progress"><span style={{ width }} /></div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
