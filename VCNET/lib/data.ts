import {
  Activity,
  Bot,
  CalendarClock,
  Contact,
  Gauge,
  LayoutDashboard,
  Megaphone,
  MessageCircle,
  QrCode,
  Settings,
  ShieldCheck,
  Users
} from "lucide-react";

export const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/whatsapp", label: "WhatsApp QR", icon: QrCode },
  { href: "/quick-blast", label: "Quick Blast", icon: Megaphone },
  { href: "/bulk", label: "Bulk Messaging", icon: MessageCircle },
  { href: "/automation", label: "Automation", icon: CalendarClock },
  { href: "/ai-chatbot", label: "AI Chatbot", icon: Bot },
  { href: "/contacts", label: "Contacts", icon: Contact },
  { href: "/admin", label: "Admin Panel", icon: ShieldCheck },
  { href: "/settings", label: "Settings", icon: Settings }
];

export const metrics = [
  { label: "Total Messages", value: "184,920", trend: "+18.2%", icon: MessageCircle },
  { label: "Connected Accounts", value: "24", trend: "+4 this week", icon: Users },
  { label: "Qualified Leads", value: "7,812", trend: "+11.4%", icon: Gauge },
  { label: "Broadcast Success", value: "96.8%", trend: "2.1s avg delay", icon: Activity }
];

export const activity = [
  { event: "Broadcast sent to Chennai dealer list", status: "Delivered", time: "2 min ago" },
  { event: "AI reply answered product pricing FAQ", status: "Automated", time: "8 min ago" },
  { event: "New WhatsApp account connected", status: "Connected", time: "21 min ago" },
  { event: "Keyword rule matched: demo", status: "Reply sent", time: "38 min ago" }
];

export const contacts = [
  { name: "Arun Kumar", phone: "+919876543210", tags: ["Lead", "Tamil"], lastSeen: "Today" },
  { name: "Priya Textiles", phone: "+919112223344", tags: ["Wholesale"], lastSeen: "Yesterday" },
  { name: "Kavin Stores", phone: "+918765432109", tags: ["VIP", "Retail"], lastSeen: "May 28" },
  { name: "Meera Foods", phone: "+917700880099", tags: ["Follow-up"], lastSeen: "May 27" }
];

export const users = [
  { name: "Acme Retail", plan: "Growth", messages: "41,200", status: "Active" },
  { name: "Madurai Mart", plan: "Starter", messages: "8,940", status: "Active" },
  { name: "Nila Clinic", plan: "Scale", messages: "72,130", status: "Paused" }
];
