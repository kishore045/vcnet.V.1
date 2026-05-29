import { AppShell } from "@/components/AppShell";
import { QuickBlastClient } from "@/components/QuickBlastClient";

export default function QuickBlastPage() {
  return (
    <AppShell title="Quick Blast" subtitle="Paste numbers, write one message, and send through WhatsApp with queue controls.">
      <QuickBlastClient />
    </AppShell>
  );
}
