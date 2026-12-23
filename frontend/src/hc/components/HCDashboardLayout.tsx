import React from "react";
import { Activity, Archive, BarChart3, BriefcaseBusiness, ClipboardList, FileKey2, LogOut, Menu, QrCode, ShieldCheck, Users, X } from "lucide-react";
import type { HCAuthUser, HCSection } from "@/hc/types";

const navigation: Array<{ key: HCSection; label: string; icon: React.ElementType }> = [
  { key: "overview", label: "Overview", icon: BarChart3 },
  { key: "recruitment", label: "Recruitment", icon: BriefcaseBusiness },
  { key: "batches", label: "Batches", icon: Archive },
  { key: "candidates", label: "Candidates", icon: Users },
  { key: "links", label: "QR & Personal Links", icon: QrCode },
  { key: "users", label: "Users & Roles", icon: ShieldCheck },
  { key: "audit", label: "Audit Log", icon: ClipboardList },
];

interface HCDashboardLayoutProps {
  section: HCSection;
  onSectionChange: (section: HCSection) => void;
  onLogout: () => void;
  user: HCAuthUser;
  children: React.ReactNode;
}

export function HCDashboardLayout({ section, onSectionChange, onLogout, user, children }: HCDashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const current = navigation.find((item) => item.key === section) ?? navigation[0];

  return (
    <div className="min-h-screen bg-canvas text-ink">
      {sidebarOpen && <button type="button" className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden" aria-label="Tutup navigasi" onClick={() => setSidebarOpen(false)} />}
      <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-line bg-white transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[88px] items-center justify-between border-b border-line px-6"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-brand">BMC</p><p className="mt-1 text-sm font-semibold text-ink">Human Capital</p></div><button type="button" className="rounded-lg p-2 text-muted lg:hidden" aria-label="Tutup navigasi" onClick={() => setSidebarOpen(false)}><X size={20} /></button></div>
        <nav className="flex-1 space-y-1 px-4 py-5" aria-label="Navigasi dashboard HC">
          {navigation.map(({ key, label, icon: Icon }) => <button key={key} type="button" onClick={() => { onSectionChange(key); setSidebarOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold transition-colors ${section === key ? "bg-brand-soft text-brand" : "text-muted hover:bg-slate-50 hover:text-ink"}`}><Icon size={18} aria-hidden="true" />{label}</button>)}
        </nav>
        <div className="border-t border-line p-4"><div className="flex items-center gap-3 rounded-lg bg-canvas p-3"><div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">HC</div><div className="min-w-0"><p className="truncate text-sm font-semibold">{user.name}</p><p className="truncate text-xs text-muted">NIP {user.nip} · {user.role === "admin" ? "Admin HC" : "Viewer HC"}</p></div></div><button type="button" onClick={onLogout} className="mt-3 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-semibold text-muted transition-colors hover:bg-slate-50 hover:text-ink"><LogOut size={17} aria-hidden="true" />Keluar</button></div>
      </aside>
      <div className="lg:pl-72"><header className="sticky top-0 z-20 flex h-[88px] items-center justify-between border-b border-line bg-white/95 px-5 backdrop-blur lg:px-8"><div className="flex items-center gap-3"><button type="button" className="rounded-lg p-2 text-muted lg:hidden" aria-label="Buka navigasi" onClick={() => setSidebarOpen(true)}><Menu size={21} /></button><div><p className="text-xs font-bold uppercase tracking-[.16em] text-muted">Human Capital Dashboard</p><h1 className="mt-1 text-lg font-bold">{current.label}</h1></div></div><div className="hidden items-center gap-3 sm:flex"><Activity size={17} className="text-muted" aria-hidden="true" /><span className="text-sm font-medium text-muted">{user.name}</span></div></header><main className="mx-auto max-w-[1440px] px-5 py-8 lg:px-8 lg:py-10">{children}</main></div>
    </div>
  );
}
