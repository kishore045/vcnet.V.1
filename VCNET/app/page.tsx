import Link from "next/link";
import { ArrowRight, Bot, CheckCircle2, MessageSquareText, QrCode, ShieldCheck } from "lucide-react";

export default function HomePage() {
  return (
    <main className="hero">
      <section>
        <div className="brand" style={{ marginBottom: 26 }}>
          <div className="brand-mark">VC</div>
          <div>
            <h1 style={{ fontSize: 22, lineHeight: 1.1 }}>VCNet</h1>
            <span>WhatsApp automation for revenue teams</span>
          </div>
        </div>
        <h1>VCNet</h1>
        <p>
          A modern SaaS command center for WhatsApp QR login, bulk campaigns, instant Quick Blast, customer tags, AI auto replies,
          and admin-grade subscription control.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 24 }}>
          <Link href="/dashboard" className="button">
            Open Dashboard
            <ArrowRight size={18} />
          </Link>
          <Link href="/quick-blast" className="button secondary">
            Try Quick Blast
          </Link>
        </div>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}>
          {["Evolution API", "Supabase Auth", "OpenAI", "JWT Secured"].map((item) => (
            <span className="badge good" key={item}>
              <CheckCircle2 size={13} />
              {item}
            </span>
          ))}
        </div>
      </section>
      <section className="hero-visual" aria-label="VCNet product preview">
        <div className="glass card">
          <div className="metric">
            <div>
              <span className="muted">Live campaign</span>
              <strong>28,440</strong>
            </div>
            <span className="badge good">96.8% delivered</span>
          </div>
          <div className="progress" style={{ marginTop: 16 }}>
            <span style={{ width: "78%" }} />
          </div>
        </div>
        <div className="phone-frame">
          <div className="chat-bubble">Welcome to VCNet. How can we help today?</div>
          <div className="chat-bubble out">Send me pricing in Tamil.</div>
          <div className="chat-bubble">Sure. Our Growth plan supports AI replies, broadcasts, and CRM tags.</div>
        </div>
        <div className="grid grid-3" style={{ marginTop: 18 }}>
          {[QrCode, MessageSquareText, Bot, ShieldCheck].map((Icon, index) => (
            <div className="glass card" key={index} style={{ minHeight: 88 }}>
              <Icon size={22} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
