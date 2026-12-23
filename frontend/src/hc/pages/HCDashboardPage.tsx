import React from "react";
import { ArrowDownToLine, CheckCircle2, ChevronLeft, ChevronRight, Copy, Edit3, Eye, FileKey2, Filter, Plus, QrCode, Search, UserRound } from "lucide-react";
import { HCDashboardLayout } from "@/hc/components/HCDashboardLayout";
import { HCStatePanel } from "@/hc/components/HCStatePanel";
import type { HCAuthUser, HCSection } from "@/hc/types";

const mutedPanel = "rounded-xl border border-line bg-white p-5 sm:p-6";

function StatCard({ label }: { label: string }) {
  return <div className={mutedPanel}><p className="text-sm font-medium text-muted">{label}</p><p className="mt-3 text-3xl font-bold tracking-tight text-ink">—</p><p className="mt-2 text-xs text-muted">Menunggu data backend</p></div>;
}

function EmptyTable({ columns, title, description }: { columns: string[]; title: string; description: string }) {
  return <div className="overflow-hidden rounded-xl border border-line bg-white"><div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left text-sm"><thead className="border-b border-line bg-slate-50"><tr>{columns.map((column) => <th key={column} className="px-5 py-3 text-xs font-bold uppercase tracking-[.08em] text-muted">{column}</th>)}</tr></thead><tbody><tr><td colSpan={columns.length} className="px-5 py-12"><HCStatePanel state="empty" title={title} description={description} /></td></tr></tbody></table></div></div>;
}

function Toolbar({ placeholder, filterLabel = "Filter" }: { placeholder: string; filterLabel?: string }) {
  return <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><label className="flex h-11 min-w-0 flex-1 items-center gap-3 rounded-lg border border-line bg-white px-3 sm:max-w-md"><Search size={17} className="shrink-0 text-muted" aria-hidden="true" /><span className="sr-only">{placeholder}</span><input disabled placeholder={placeholder} className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400" /></label><button type="button" disabled className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-muted opacity-60"><Filter size={16} aria-hidden="true" />{filterLabel}</button></div>;
}

function Overview() {
  return <div className="space-y-8"><div><p className="text-sm font-semibold text-brand">Ringkasan operasional</p><h2 className="mt-2 text-3xl font-bold tracking-tight">Overview</h2><p className="mt-3 max-w-2xl text-sm leading-6 text-muted">Pantau recruitment dan progres biodata dari satu tempat. Data akan muncul setelah autentikasi, API, dan database HC tersedia.</p></div><div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5"><StatCard label="Recruitment aktif" /><StatCard label="Total pelamar" /><StatCard label="Biodata terkirim" /><StatCard label="Draft" /><StatCard label="Belum mulai" /></div><section className={mutedPanel}><div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"><div><h3 className="text-lg font-bold">Batch terbaru</h3><p className="mt-1 text-sm text-muted">Jumlah pelamar dan progress pengisian per batch.</p></div><button type="button" disabled className="inline-flex h-10 items-center gap-2 self-start rounded-lg border border-line px-4 text-sm font-semibold text-muted opacity-60"><Eye size={16} />Lihat semua</button></div><div className="mt-6"><HCStatePanel state="empty" title="Belum ada data batch" description="Daftar batch terbaru akan ditampilkan setelah endpoint dashboard terhubung ke database HC." /></div></section></div>;
}

function RecruitmentPage() {
  return <EntityPage title="Recruitment" description="Kelola lowongan recruitment, status, periode, dan deskripsi yang ditampilkan pada proses HC." action="Tambah recruitment" columns={["Nama recruitment", "Posisi", "Periode", "Status", "Aksi"]} emptyTitle="Belum ada recruitment" emptyDescription="Data recruitment belum tersedia dari backend HC. Tidak ada data contoh yang ditampilkan." formTitle="Form recruitment" fields={["Nama recruitment", "Posisi", "Deskripsi", "Tanggal mulai", "Tanggal berakhir", "Status"]} />;
}

function BatchesPage() {
  return <EntityPage title="Batches" description="Kelola batch yang terkait dengan recruitment, periode, status, dan akses kandidat." action="Buat batch" columns={["Nama batch", "Recruitment", "Periode", "Kandidat", "Status", "Aksi"]} emptyTitle="Belum ada batch" emptyDescription="Batch hanya dapat ditampilkan setelah API batch dan schema database HC disediakan." formTitle="Form batch" fields={["Nama batch", "Recruitment", "Tanggal mulai", "Tanggal berakhir", "Status"]} extra={<div className="rounded-lg border border-dashed border-line bg-canvas p-4 text-sm leading-6 text-muted">QR dan personal link akan tersedia setelah endpoint token aman dan mekanisme verifikasi kandidat disetujui HC.</div>} />;
}

function CandidatesPage() {
  return <div className="space-y-6"><PageHeading title="Candidates" description="Cari pelamar berdasarkan nama/email, batch, posisi, dan status biodata." /><Toolbar placeholder="Cari nama atau email pelamar" filterLabel="Filter kandidat" /><div className="flex flex-wrap gap-2 text-xs font-semibold text-muted"><span className="rounded-full border border-line bg-white px-3 py-1.5">Not Started</span><span className="rounded-full border border-line bg-white px-3 py-1.5">Draft</span><span className="rounded-full border border-line bg-white px-3 py-1.5">Submitted</span><span className="rounded-full border border-line bg-white px-3 py-1.5">Needs Completion</span></div><EmptyTable columns={["Nama pelamar", "Email", "Batch", "Posisi", "Status biodata", "Aksi"]} title="Belum ada kandidat" description="Data kandidat tidak ditampilkan sebelum endpoint kandidat dan kontrak field biodata disediakan." /><div className="flex flex-wrap gap-3"><button type="button" disabled className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-muted opacity-60"><UserRound size={16} />Detail kandidat</button><button type="button" disabled className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-muted opacity-60"><ArrowDownToLine size={16} />Unduh PDF belum tersedia</button></div></div>;
}

function LinksPage() {
  return <div className="space-y-6"><PageHeading title="QR & Personal Links" description="Pilih batch atau kandidat untuk menyiapkan QR dan link akses personal yang aman." /><section className={mutedPanel}><div className="grid gap-5 md:grid-cols-2"><label className="grid gap-2 text-sm font-semibold">Batch<select disabled className="h-11 rounded-lg border border-line bg-white px-3 font-normal text-muted"><option>Belum tersedia</option></select></label><label className="grid gap-2 text-sm font-semibold">Kandidat<select disabled className="h-11 rounded-lg border border-line bg-white px-3 font-normal text-muted"><option>Belum tersedia</option></select></label></div><div className="mt-5 flex flex-wrap gap-3"><button type="button" disabled className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white opacity-50"><QrCode size={16} />Buat QR</button><button type="button" disabled className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-muted opacity-60"><FileKey2 size={16} />Buat personal link</button></div></section><HCStatePanel state="disabled" title="Token belum tersedia" description="Token tidak dibuat di frontend. Endpoint backend untuk token, masa berlaku, revocation, dan verifikasi akses perlu tersedia terlebih dahulu." action={<button type="button" disabled className="inline-flex h-10 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-muted opacity-60"><Copy size={16} />Salin link</button>} /></div>;
}

function UsersPage() {
  return <div className="space-y-6"><PageHeading title="Users & Roles" description="Kelola akun HC dengan role Admin HC dan Viewer HC. Pembatasan akses wajib ditegakkan backend." /><div className="flex items-center justify-between"><p className="text-sm text-muted">Role management hanya untuk Admin HC.</p><button type="button" disabled className="inline-flex h-10 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white opacity-50"><Plus size={16} />Tambah user</button></div><EmptyTable columns={["Nama", "Email", "Role", "Status", "Aksi"]} title="Belum ada akun HC" description="Tidak ada akun dummy atau password default. Data user akan muncul setelah autentikasi dan endpoint role management tersedia." /></div>;
}

function AuditPage() {
  return <div className="space-y-6"><PageHeading title="Audit Log" description="Catatan aktivitas untuk membantu pelacakan perubahan recruitment, kandidat, batch, dan user." /><EmptyTable columns={["Aktivitas", "Pengguna", "Waktu", "Objek", "Aksi"]} title="Audit log masih kosong" description="Log tidak diisi dengan data simulasi. Backend perlu mencatat aktivitas secara atomik sebelum log dapat ditampilkan." /></div>;
}

function EntityPage({ title, description, action, columns, emptyTitle, emptyDescription, formTitle, fields, extra }: { title: string; description: string; action: string; columns: string[]; emptyTitle: string; emptyDescription: string; formTitle: string; fields: string[]; extra?: React.ReactNode }) {
  const [values, setValues] = React.useState<Record<string, string>>({});
  const [feedback, setFeedback] = React.useState("");
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const missing = fields.find((field) => !values[field]?.trim());
    if (missing) {
      setFeedback(`${missing} wajib diisi.`);
      return;
    }
    setFeedback("Form valid secara lokal. Penyimpanan belum tersedia karena endpoint HC belum terhubung.");
  };
  return <div className="space-y-6"><PageHeading title={title} description={description} /><div className="flex flex-wrap items-center justify-between gap-3"><Toolbar placeholder={`Cari ${title.toLowerCase()}`} /><button type="button" onClick={() => document.getElementById(`${title}-form`)?.scrollIntoView({ behavior: "smooth" })} className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"><Plus size={16} />{action}</button></div><EmptyTable columns={columns} title={emptyTitle} description={emptyDescription} /><section id={`${title}-form`} className={mutedPanel}><div className="flex items-center gap-3"><Edit3 size={18} className="text-brand" /><h3 className="text-lg font-bold">{formTitle}</h3></div><form className="mt-5" onSubmit={submit}><div className="grid gap-4 md:grid-cols-2">{fields.map((field) => <label key={field} className={`grid gap-2 text-sm font-semibold ${field === "Deskripsi" ? "md:col-span-2" : ""}`}>{field}{field === "Deskripsi" ? <textarea value={values[field] ?? ""} onChange={(event) => setValues((current) => ({ ...current, [field]: event.target.value }))} className="min-h-28 rounded-lg border border-line bg-white p-3 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10" placeholder="Masukkan deskripsi" /> : <input value={values[field] ?? ""} onChange={(event) => setValues((current) => ({ ...current, [field]: event.target.value }))} className="h-11 rounded-lg border border-line bg-white px-3 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10" placeholder={`Masukkan ${field.toLowerCase()}`} />}</label>)}</div>{extra && <div className="mt-5">{extra}</div>}{feedback && <p className="mt-5 rounded-lg border border-amber-200 bg-amber-50 px-3 py-3 text-sm leading-6 text-amber-900" role="status">{feedback}</p>}<div className="mt-5 flex justify-end"><button type="submit" className="inline-flex h-10 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-hover">Validasi form</button></div></form></section></div>;
}

function PageHeading({ title, description }: { title: string; description: string }) {
  return <div><p className="text-sm font-semibold text-brand">BMC Human Capital</p><h2 className="mt-2 text-3xl font-bold tracking-tight">{title}</h2><p className="mt-3 max-w-3xl text-sm leading-6 text-muted">{description}</p></div>;
}

export function HCDashboardPage({ onLogout, user }: { onLogout: () => void; user: HCAuthUser }) {
  const [section, setSection] = React.useState<HCSection>("overview");
  const content = { overview: <Overview />, recruitment: <RecruitmentPage />, batches: <BatchesPage />, candidates: <CandidatesPage />, links: <LinksPage />, users: <UsersPage />, audit: <AuditPage /> }[section];
  return <HCDashboardLayout section={section} onSectionChange={setSection} onLogout={onLogout} user={user}>{content}</HCDashboardLayout>;
}
