import Link from "next/link";
import { ArrowRight, LockKeyhole, Mail } from "lucide-react";

export default function LoginPage() {
  return (
    <main className="hero">
      <section>
        <Link href="/" className="brand">
          <div className="brand-mark">VC</div>
          <div>
            <h1 style={{ fontSize: 22 }}>VCNet</h1>
            <span>Secure workspace access</span>
          </div>
        </Link>
        <h1>Sign in</h1>
        <p>Access your WhatsApp automation dashboard, campaign queue, CRM contacts, AI chatbot, and admin controls.</p>
      </section>
      <section className="glass card" style={{ maxWidth: 520, width: "100%", justifySelf: "center" }}>
        <h2 style={{ marginTop: 0 }}>Welcome back</h2>
        <div className="grid">
          <label className="field">
            <span>Email</span>
            <div style={{ position: "relative" }}>
              <Mail size={17} style={{ position: "absolute", left: 12, top: 14, color: "var(--muted)" }} />
              <input className="input" style={{ paddingLeft: 40 }} type="email" placeholder="you@company.com" />
            </div>
          </label>
          <label className="field">
            <span>Password</span>
            <div style={{ position: "relative" }}>
              <LockKeyhole size={17} style={{ position: "absolute", left: 12, top: 14, color: "var(--muted)" }} />
              <input className="input" style={{ paddingLeft: 40 }} type="password" placeholder="********" />
            </div>
          </label>
          <Link className="button" href="/dashboard">
            Continue
            <ArrowRight size={17} />
          </Link>
          <span className="muted">Connect this form to `/api/auth/login` after adding your Supabase credentials.</span>
        </div>
      </section>
    </main>
  );
}
