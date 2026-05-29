import { AppShell } from "@/components/AppShell";
import { Panel } from "@/components/Panel";

export default function SettingsPage() {
  return (
    <AppShell title="Settings" subtitle="Manage API, theme, and notification preferences.">
      <div className="grid grid-3">
        {["Evolution API", "Theme", "Notifications"].map((title, index) => (
          <Panel key={title} title={title}>
            <div className="grid">
              <input className="input" placeholder={index === 0 ? "API endpoint or instance name" : "Preference name"} />
              <select className="select"><option>Enabled</option><option>Disabled</option></select>
              <button className="button">Save</button>
            </div>
          </Panel>
        ))}
      </div>
    </AppShell>
  );
}
