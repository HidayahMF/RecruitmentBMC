import React from "react";
import { ArrowRight, FileText, LogOut, UserRound } from "lucide-react";
import { ApplicantAuthLayout, AuthNotice } from "@/applicant/components/ApplicantAuthLayout";
import { applicantApi, type ApplicantApplicationSummary, type ApplicantUser } from "@/applicant/services/applicantApi";

function formatDate(value: string | null) {
  if (!value) return "Tanggal tidak tersedia";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Tanggal tidak tersedia" : new Intl.DateTimeFormat("id-ID", { dateStyle: "medium" }).format(date);
}

export function ApplicantDashboardPage() {
  const [user, setUser] = React.useState<ApplicantUser | null>(null);
  const [applications, setApplications] = React.useState<ApplicantApplicationSummary[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState("");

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
        const result = await applicantApi.listApplications();
        if (active) setApplications(result.items);
      } catch (requestError) {
        if (!active) return;
        const status = requestError && typeof requestError === "object" && "status" in requestError ? requestError.status : undefined;
        if (status === 401) {
          window.location.href = "/login?returnTo=/dashboard";
          return;
        }
        setError(requestError instanceof Error ? requestError.message : "Lamaran tidak dapat dimuat.");
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => { active = false; };
  }, []);

  const logout = async () => {
    await applicantApi.logout().catch(() => undefined);
    window.location.href = "/login";
  };

  if (loading) return <ApplicantAuthLayout title="Dashboard pelamar" description="Memverifikasi session pelamar Anda."><p className="text-sm text-muted">Memuat dashboard dan lamaran...</p></ApplicantAuthLayout>;
  if (!user) return <ApplicantAuthLayout title="Dashboard pelamar" description="Session pelamar belum tersedia."><AuthNotice error>{error || "Silakan login kembali."}</AuthNotice></ApplicantAuthLayout>;

  return <ApplicantAuthLayout title={`Halo, ${user.name}`} description="Kelola proses lamaran recruitment Anda dari halaman ini.">
    <div className="grid gap-4">
      <div className="rounded-xl border border-line bg-slate-50 p-5">
        <div className="flex items-start gap-3"><UserRound className="mt-0.5 text-brand" size={20} /><div><h2 className="font-semibold text-ink">Profil pelamar</h2><p className="mt-1 text-sm text-muted">{user.email}</p></div></div>
      </div>
      <section aria-labelledby="my-applications-heading">
        <div className="flex items-center justify-between gap-3"><h2 id="my-applications-heading" className="text-xl font-semibold text-ink">Lamaran Saya</h2><FileText size={20} className="text-brand" aria-hidden="true" /></div>
        {error && <AuthNotice error>{error}</AuthNotice>}
        {!error && applications.length === 0 && <div className="mt-4 rounded-xl border border-dashed border-line bg-slate-50 p-5 text-sm leading-6 text-muted"><p>Belum ada lamaran yang tersimpan.</p><a href="/#recruitment" className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover">Lihat recruitment<ArrowRight size={16} /></a></div>}
        {applications.length > 0 && <div className="mt-4 grid gap-3">{applications.map((application) => {
          const submitted = application.status === "submitted";
          return <article key={application.id} className="rounded-xl border border-line bg-white p-4 shadow-sm">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"><div className="min-w-0"><h3 className="break-words font-semibold text-ink">{application.recruitment.title}</h3>{application.recruitment.position && <p className="mt-1 text-sm text-muted">{application.recruitment.position}</p>}</div><span className={`inline-flex w-fit rounded-full border px-2.5 py-1 text-xs font-semibold ${submitted ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-amber-200 bg-amber-50 text-amber-800"}`}>{submitted ? "Terkirim" : "Draft"}</span></div>
            <dl className="mt-4 grid grid-cols-1 gap-2 text-xs text-muted sm:grid-cols-2"><div><dt className="font-semibold text-ink">Dibuat</dt><dd>{formatDate(application.createdAt)}</dd></div><div><dt className="font-semibold text-ink">Diperbarui</dt><dd>{formatDate(application.updatedAt)}</dd></div></dl>
            <a href={`/apply/${encodeURIComponent(application.recruitmentId)}`} className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:border-brand hover:text-brand">{submitted ? "Lihat lamaran" : "Lanjutkan"}<ArrowRight size={16} /></a>
          </article>;
        })}</div>}
      </section>
      <a href="/#recruitment" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:border-brand hover:text-brand">Lihat recruitment<ArrowRight size={16} /></a>
      <button type="button" onClick={logout} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-muted hover:border-brand hover:text-brand"><LogOut size={16} />Keluar</button>
    </div>
  </ApplicantAuthLayout>;
}
