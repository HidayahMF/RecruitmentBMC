import React from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  LayoutDashboard,
  LogOut,
  Menu,
  UserRound,
  X,
} from "lucide-react";
import logoMark from "../../../assets/logobmcnotext.png";
import logoWithText from "../../../assets/logobmcbg1.png";
import { AuthNotice } from "@/applicant/components/ApplicantAuthLayout";
import { applicantApi, type ApplicantApplicationSummary, type ApplicantRecruitment, type ApplicantUser } from "@/applicant/services/applicantApi";
import { LanguageSwitcher, useLanguage } from "@/lib/i18n";

function formatDate(value: string | null) {
  if (!value) return "Tanggal tidak tersedia";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Tanggal tidak tersedia" : new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(date);
}

function formatPeriod(start: string | null, end: string | null) {
  if (!start && !end) return "Periode belum tersedia";
  if (!start) return `Sampai ${formatDate(end)}`;
  if (!end) return `Mulai ${formatDate(start)}`;
  return `${formatDate(start)} – ${formatDate(end)}`;
}

function statusLabel(status: ApplicantRecruitment["status"]) {
  if (status === "active") return "Aktif";
  if (status === "upcoming") return "Segera dibuka";
  if (status === "closed") return "Ditutup";
  return "Tidak tersedia";
}

function statusClasses(status: ApplicantRecruitment["status"]) {
  if (status === "active") return "border-emerald-200 bg-emerald-50 text-emerald-700";
  if (status === "upcoming") return "border-amber-200 bg-amber-50 text-amber-800";
  return "border-slate-200 bg-slate-100 text-slate-600";
}

function applicationStatusClasses(status: ApplicantApplicationSummary["status"]) {
  return status === "submitted"
    ? "border-emerald-200 bg-emerald-50 text-emerald-700"
    : "border-amber-200 bg-amber-50 text-amber-800";
}

function DashboardStat({ icon, label, value, detail, tone }: { icon: React.ReactNode; label: string; value: number; detail: string; tone: "blue" | "cyan" | "slate" | "amber" }) {
  const tones = {
    blue: "bg-blue-50 text-brand",
    cyan: "bg-cyan-50 text-cyan-700",
    slate: "bg-slate-100 text-slate-600",
    amber: "bg-amber-50 text-amber-700",
  };
  return <article className="relative overflow-hidden rounded-xl border border-line bg-white p-5 shadow-[0_5px_20px_rgba(15,23,42,.04)] sm:p-6">
    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${tones[tone]}`}>{icon}</div>
    <p className="mt-5 text-sm font-medium text-muted">{label}</p>
    <p className="mt-2 text-3xl font-bold tracking-tight text-ink">{value}</p>
    <p className="mt-1 text-xs text-muted">{detail}</p>
    <span className={`absolute -bottom-10 -right-8 h-24 w-24 rounded-full ${tones[tone].split(" ")[0]} opacity-80`} aria-hidden="true" />
  </article>;
}

function QuickAction({ icon, title, description, href, primary = false }: { icon: React.ReactNode; title: string; description: string; href: string; primary?: boolean }) {
  return <a href={href} className={`group flex min-h-[84px] items-center gap-4 rounded-xl border px-4 py-4 transition-colors ${primary ? "border-brand bg-[#0b367f] text-white hover:bg-[#0a2e6d]" : "border-line bg-white text-ink hover:border-brand/50 hover:bg-brand-soft/30"}`}>
    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${primary ? "bg-white/10 text-white" : "bg-brand-soft text-brand"}`}>{icon}</span>
    <span className="min-w-0 flex-1"><strong className="block text-sm font-semibold">{title}</strong><span className={`mt-1 block text-xs leading-5 ${primary ? "text-blue-100" : "text-muted"}`}>{description}</span></span>
    <ArrowRight size={17} className={`shrink-0 transition-transform group-hover:translate-x-0.5 ${primary ? "text-white" : "text-ink"}`} />
  </a>;
}

export function ApplicantDashboardPage() {
  const { t } = useLanguage();
  const [user, setUser] = React.useState<ApplicantUser | null>(null);
  const [applications, setApplications] = React.useState<ApplicantApplicationSummary[]>([]);
  const [recruitments, setRecruitments] = React.useState<ApplicantRecruitment[]>([]);
  const [loadingSession, setLoadingSession] = React.useState(true);
  const [loadingRecruitments, setLoadingRecruitments] = React.useState(false);
  const [applicationsError, setApplicationsError] = React.useState("");
  const [recruitmentsError, setRecruitmentsError] = React.useState("");
  const [recruitmentsEmptyMessage, setRecruitmentsEmptyMessage] = React.useState("Belum ada recruitment aktif.");
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  React.useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const session = await applicantApi.me();
        if (!session.authenticated || !session.user) {
          window.location.href = "/login?returnTo=/dashboard";
          return;
        }
        if (!active) return;
        setUser(session.user);
        setLoadingSession(false);
        setLoadingRecruitments(true);
        const [recruitmentResult, applicationResult] = await Promise.allSettled([
          applicantApi.listRecruitments(),
          applicantApi.listApplications(),
        ]);
        if (!active) return;
        if (recruitmentResult.status === "fulfilled") {
          setRecruitments(recruitmentResult.value.items);
          if (recruitmentResult.value.items.length === 0) setRecruitmentsEmptyMessage(recruitmentResult.value.message || "Belum ada recruitment aktif.");
        } else {
          setRecruitmentsError(recruitmentResult.reason instanceof Error ? recruitmentResult.reason.message : "Daftar recruitment belum dapat dimuat.");
        }
        if (applicationResult.status === "fulfilled") setApplications(applicationResult.value.items);
        else {
          const status = applicationResult.reason && typeof applicationResult.reason === "object" && "status" in applicationResult.reason ? applicationResult.reason.status : undefined;
          if (status === 401) {
            window.location.href = "/login?returnTo=/dashboard";
            return;
          }
          setApplicationsError("Daftar lamaran Anda belum dapat dimuat.");
        }
      } catch (requestError) {
        if (!active) return;
        const status = requestError && typeof requestError === "object" && "status" in requestError ? requestError.status : undefined;
        if (status === 401) {
          window.location.href = "/login?returnTo=/dashboard";
          return;
        }
        setApplicationsError("Dashboard pelamar belum dapat dimuat. Silakan coba lagi.");
      } finally {
        if (active) {
          setLoadingSession(false);
          setLoadingRecruitments(false);
        }
      }
    };
    void load();
    return () => { active = false; };
  }, []);

  const logout = async () => {
    await applicantApi.logout().catch(() => undefined);
    window.location.href = "/login";
  };

  if (loadingSession) return <div className="flex min-h-screen items-center justify-center bg-slate-100 text-sm text-muted">Memuat dashboard pelamar...</div>;
  if (!user) return <div className="flex min-h-screen items-center justify-center bg-slate-100 px-5"><div className="w-full max-w-md rounded-2xl border border-line bg-white p-6 shadow-soft"><AuthNotice error>Session pelamar belum tersedia. Silakan login kembali.</AuthNotice></div></div>;

  const applicationsByRecruitment = new Map(applications.map((application) => [application.recruitmentId, application]));
  const activeRecruitmentCount = recruitments.filter((recruitment) => recruitment.status === "active").length;
  const draftCount = applications.filter((application) => application.status === "draft").length;
  const submittedCount = applications.filter((application) => application.status === "submitted").length;
  const today = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date());

  const closeSidebar = () => setSidebarOpen(false);
  const navItems = [
    { label: "Dasbor", icon: LayoutDashboard, active: true, href: "/dashboard" },
    { label: "Recruitment", icon: BriefcaseBusiness, active: false, href: "/recruitment" },
    { label: "Lamaran Saya", icon: FileText, active: false, href: "#lamaran-saya" },
    { label: "Profil Pelamar", icon: UserRound, active: false, href: "#profil-pelamar" },
  ];

  return <div className="min-h-screen bg-[#f4f7fb] text-ink">
    {sidebarOpen && <button type="button" className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" aria-label="Tutup menu" onClick={closeSidebar} />}
    <aside className={`fixed inset-y-0 left-0 z-50 flex w-[270px] -translate-x-full flex-col bg-[#092f73] text-white shadow-2xl transition-transform duration-200 lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : ""}`}>
      <div className="flex h-[108px] shrink-0 items-center border-b border-white/10 px-6">
        <div className="flex min-w-0 items-center gap-3"><img src={logoWithText} alt={t("companyName")} className="auth-brand-logo h-auto w-[190px] object-contain object-left" /><button type="button" onClick={closeSidebar} className="ml-auto rounded-lg p-2 text-blue-100 hover:bg-white/10 lg:hidden" aria-label="Tutup menu"><X size={19} /></button></div>
      </div>
      <div className="border-b border-white/10 px-6 py-4"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-blue-200">Applicant portal</p><p className="mt-1 text-xs text-blue-100/70">BMC Recruitment</p></div>
      <nav className="flex-1 overflow-y-auto px-3 py-6" aria-label="Navigasi dashboard">
        <p className="px-3 text-[10px] font-bold uppercase tracking-[.18em] text-blue-200/70">Workspace</p>
        <div className="mt-3 grid gap-1">{navItems.map(({ label, icon: Icon, active, href }) => <a key={label} href={href} onClick={closeSidebar} className={`flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold transition-colors ${active ? "bg-white/15 text-white shadow-inner" : "text-blue-100 hover:bg-white/10 hover:text-white"}`}><Icon size={18} /><span>{label}</span></a>)}</div>
        <p className="mt-9 px-3 text-[10px] font-bold uppercase tracking-[.18em] text-blue-200/70">Informasi</p>
        <div className="mt-3 grid gap-1"><a href="/tanya-jawab" onClick={closeSidebar} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-blue-100 transition-colors hover:bg-white/10 hover:text-white"><ClipboardList size={18} /><span>Tanya Jawab</span></a><a href="/" onClick={closeSidebar} className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-blue-100 transition-colors hover:bg-white/10 hover:text-white"><ArrowRight size={18} className="rotate-180" /><span>Kembali ke website</span></a></div>
      </nav>
      <div className="border-t border-white/10 p-4"><div className="flex items-center gap-3 rounded-lg bg-white/10 p-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-bold text-brand">{user.name.slice(0, 1).toUpperCase()}</span><div className="min-w-0"><p className="truncate text-sm font-semibold">{user.name}</p><p className="truncate text-[11px] text-blue-100/70">{user.email}</p></div></div><button type="button" onClick={logout} className="mt-3 flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold text-blue-100 transition-colors hover:bg-white/10 hover:text-white"><LogOut size={17} />Keluar</button></div>
    </aside>

    <div className="lg:pl-[270px]">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#f4f7fb]/95 backdrop-blur">
        <div className="flex h-[72px] items-center justify-between px-5 sm:px-8 lg:px-10 xl:px-14">
          <button type="button" onClick={() => setSidebarOpen(true)} className="rounded-lg p-2 text-ink hover:bg-white lg:hidden" aria-label="Buka menu"><Menu size={21} /></button>
          <div className="hidden items-center gap-3 lg:flex"><img src={logoMark} alt="" className="h-8 w-8 object-contain" /><span className="text-sm font-bold text-ink">BMC Recruitment</span></div>
          <div className="ml-auto flex items-center gap-4"><LanguageSwitcher /><span className="hidden text-xs font-medium text-muted sm:inline">{today}</span><span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand text-sm font-bold text-white lg:hidden">{user.name.slice(0, 1).toUpperCase()}</span></div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] px-5 py-8 sm:px-8 lg:px-10 lg:py-10 xl:px-14">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-brand">Ringkasan operasional</p><h1 className="mt-2 text-3xl font-bold tracking-tight text-ink sm:text-4xl">Dasbor</h1><p className="mt-2 text-sm leading-6 text-muted">Pantau proses lamaran recruitment Anda dari satu tempat.</p></div><div className="hidden items-center gap-2 text-sm text-muted sm:flex"><CalendarDays size={16} className="text-brand" />{today}</div></div>

        <section className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Ringkasan lamaran">
          <DashboardStat icon={<BriefcaseBusiness size={19} />} label="Recruitment aktif" value={activeRecruitmentCount} detail="lowongan tersedia" tone="blue" />
          <DashboardStat icon={<FileText size={19} />} label="Total lamaran" value={applications.length} detail="lamaran Anda" tone="cyan" />
          <DashboardStat icon={<ClipboardList size={19} />} label="Draft tersimpan" value={draftCount} detail="belum dikirim" tone="slate" />
          <DashboardStat icon={<CheckCircle2 size={19} />} label="Lamaran terkirim" value={submittedCount} detail="sudah diterima sistem" tone="amber" />
        </section>

        <section className="mt-8" aria-labelledby="quick-actions-heading"><div className="flex items-center justify-between"><h2 id="quick-actions-heading" className="text-lg font-semibold text-ink">Aksi Cepat</h2><span className="text-xs font-medium text-muted">Akses pelamar</span></div><div className="mt-3 grid gap-3 md:grid-cols-2 xl:grid-cols-4"><QuickAction primary icon={<BriefcaseBusiness size={18} />} title="Cari Recruitment" description="Lihat peluang yang tersedia" href="/recruitment" /><QuickAction icon={<FileText size={18} />} title="Lamaran Saya" description="Lihat progres lamaran Anda" href="#lamaran-saya" /><QuickAction icon={<UserRound size={18} />} title="Profil Pelamar" description="Lihat informasi akun" href="#profil-pelamar" /><QuickAction icon={<ClipboardList size={18} />} title="Tanya Jawab" description="Baca panduan recruitment" href="/tanya-jawab" /></div></section>

        <div className="mt-8 grid items-start gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(290px,.75fr)]">
          <section id="recruitment" aria-labelledby="available-recruitments-heading" className="min-w-0"><div className="flex items-end justify-between gap-3"><div><h2 id="available-recruitments-heading" className="text-xl font-semibold text-ink">Recruitment Tersedia</h2><p className="mt-1 text-sm text-muted">Pilih peluang yang sesuai dengan minat Anda.</p></div><a href="/recruitment" className="hidden items-center gap-1 text-sm font-semibold text-brand hover:text-brand-hover sm:inline-flex">Lihat semua <ArrowRight size={15} /></a></div>
            {loadingRecruitments && <div className="mt-4 rounded-xl border border-line bg-white p-6 text-sm text-muted shadow-[0_5px_20px_rgba(15,23,42,.04)]">Memuat daftar recruitment...</div>}
            {recruitmentsError && <div className="mt-4"><AuthNotice error>{recruitmentsError}</AuthNotice></div>}
            {!loadingRecruitments && !recruitmentsError && recruitments.length === 0 && <div className="mt-4 rounded-xl border border-dashed border-line bg-white p-6 text-sm leading-6 text-muted">{recruitmentsEmptyMessage}</div>}
            {!loadingRecruitments && recruitments.length > 0 && <div className="mt-4 grid gap-3">{recruitments.map((recruitment) => {
              const application = applicationsByRecruitment.get(recruitment.id);
              const submitted = application?.status === "submitted";
              const canApply = recruitment.status === "active";
              const actionLabel = submitted ? "Lihat Lamaran" : application ? "Lanjutkan" : "Lamar";
              return <article key={recruitment.id} className="rounded-xl border border-line bg-white p-5 shadow-[0_5px_20px_rgba(15,23,42,.04)] transition-shadow hover:shadow-[0_10px_28px_rgba(15,23,42,.07)]"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div className="flex min-w-0 items-start gap-3"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand"><BriefcaseBusiness size={18} /></span><div className="min-w-0"><h3 className="break-words font-semibold text-ink">{recruitment.title}</h3>{recruitment.position && <p className="mt-1 text-sm text-muted">{recruitment.position}</p>}</div></div><span className={`inline-flex w-fit rounded-full border px-2.5 py-1 text-xs font-semibold ${statusClasses(recruitment.status)}`}>{statusLabel(recruitment.status)}</span></div><div className="mt-4 flex flex-col justify-between gap-3 border-t border-line pt-4 sm:flex-row sm:items-center"><div className="flex items-center gap-2 text-sm text-muted"><CalendarDays size={16} className="text-brand" /><span>{formatPeriod(recruitment.application_start_at, recruitment.application_end_at)}</span></div><a href={canApply ? `/apply/${encodeURIComponent(recruitment.id)}` : undefined} aria-disabled={!canApply} onClick={(event) => { if (!canApply) event.preventDefault(); }} className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold ${canApply ? "bg-brand text-white hover:bg-brand-hover" : "cursor-not-allowed border border-line bg-slate-50 text-muted"}`}>{actionLabel}<ArrowRight size={16} /></a></div></article>;
            })}</div>}
          </section>

          <aside id="profil-pelamar" className="rounded-xl border border-line bg-white p-5 shadow-[0_5px_20px_rgba(15,23,42,.04)]"><h2 className="text-lg font-semibold text-ink">Profil Pelamar</h2><div className="mt-5 flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand text-lg font-bold text-white">{user.name.slice(0, 1).toUpperCase()}</span><div className="min-w-0"><p className="truncate font-semibold text-ink">{user.name}</p><p className="truncate text-sm text-muted">{user.email}</p></div></div><div className="mt-5 border-t border-line pt-4"><p className="text-xs font-semibold uppercase tracking-[.14em] text-muted">Status akun</p><p className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700"><span className="h-2 w-2 rounded-full bg-emerald-500" />Aktif dan terverifikasi</p></div><div className="mt-5 rounded-lg border border-blue-100 bg-blue-50 p-3 text-sm leading-6 text-blue-900">Gunakan akun ini untuk mengakses recruitment dan mengelola lamaran Anda.</div></aside>
        </div>

        <section id="lamaran-saya" className="mt-8" aria-labelledby="my-applications-heading"><div className="flex items-end justify-between gap-3"><div><h2 id="my-applications-heading" className="text-xl font-semibold text-ink">Lamaran Saya</h2><p className="mt-1 text-sm text-muted">Riwayat proses lamaran Anda.</p></div><FileText size={20} className="text-brand" aria-hidden="true" /></div>{applicationsError && <div className="mt-4"><AuthNotice error>{applicationsError}</AuthNotice></div>}{!applicationsError && applications.length === 0 && <div className="mt-4 rounded-xl border border-dashed border-line bg-white p-6 text-sm leading-6 text-muted"><p>Belum ada lamaran yang tersimpan.</p><a href="/recruitment" className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover">Lihat recruitment <ArrowRight size={16} /></a></div>}{applications.length > 0 && <div className="mt-4 overflow-hidden rounded-xl border border-line bg-white shadow-[0_5px_20px_rgba(15,23,42,.04)]">{applications.map((application) => { const submitted = application.status === "submitted"; return <article key={application.id} className="border-b border-line p-5 last:border-b-0"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0"><h3 className="break-words font-semibold text-ink">{application.recruitment.title}</h3>{application.recruitment.position && <p className="mt-1 text-sm text-muted">{application.recruitment.position}</p>}</div><span className={`inline-flex w-fit rounded-full border px-2.5 py-1 text-xs font-semibold ${applicationStatusClasses(application.status)}`}>{submitted ? "Terkirim" : "Draft"}</span></div><div className="mt-4 flex flex-col justify-between gap-3 border-t border-line pt-4 sm:flex-row sm:items-center"><p className="text-xs text-muted">Diperbarui {formatDate(application.updatedAt)}</p><a href={`/apply/${encodeURIComponent(application.recruitmentId)}`} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:border-brand hover:text-brand">{submitted ? "Lihat Lamaran" : "Lanjutkan"}<ArrowRight size={16} /></a></div></article>; })}</div>}</section>
      </main>
    </div>
  </div>;
}
