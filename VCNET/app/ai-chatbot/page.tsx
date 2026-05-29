import { AppShell } from "@/components/AppShell";
import { Panel } from "@/components/Panel";
import { Bot, Languages } from "lucide-react";

export default function AiChatbotPage() {
  return (
    <AppShell title="AI Chatbot" subtitle="Train business FAQs and reply automatically in Tamil and English.">
      <div className="grid grid-2">
        <Panel title="FAQ Training">
          <div className="grid">
            <textarea className="textarea" placeholder="Paste business FAQs, prices, policies, and support instructions." />
            <select className="select"><option>Tamil + English</option><option>English only</option><option>Tamil only</option></select>
            <button className="button"><Bot size={17} /> Train Assistant</button>
          </div>
        </Panel>
        <Panel title="AI Reply Settings">
          <div className="grid">
            <span className="badge good"><Languages size={14} /> Tamil and English enabled</span>
            <label className="field"><span>Confidence threshold</span><input className="input" type="number" defaultValue={82} /></label>
            <label className="field"><span>Fallback message</span><textarea className="textarea" defaultValue="Thanks for messaging us. Our team will reply shortly." /></label>
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
