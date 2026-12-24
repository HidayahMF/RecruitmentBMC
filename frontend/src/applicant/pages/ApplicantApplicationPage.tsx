import React from "react";
import { ArrowLeft, ArrowRight, CheckCircle2, Save } from "lucide-react";
import { ApplicantAuthLayout } from "@/applicant/components/ApplicantAuthLayout";
import { applicantApi, type ApplicantApplication, type ApplicantDraft, type ApplicantRecruitment } from "@/applicant/services/applicantApi";
import type { Recruitment, RecruitmentStatus } from "@/components/RecruitmentCard";
import { localizedRecruitmentValue } from "@/components/RecruitmentCard";
import { useLanguage } from "@/lib/i18n";

const steps = [
  { key: "dataDiri", label: "Data diri", hint: "Catatan data diri sesuai format yang akan dikonfirmasi HC." },
  { key: "alamatKontak", label: "Alamat dan kontak", hint: "Catatan alamat dan kontak aktif." },
  { key: "pendidikan", label: "Pendidikan", hint: "Catatan riwayat pendidikan." },
  { key: "pengalamanKerja", label: "Pengalaman kerja", hint: "Catatan pengalaman kerja atau keterangan relevan." },
] as const;

type StepKey = typeof steps[number]["key"];

const emptyDraft: ApplicantDraft = {
  sections: { dataDiri: "", alamatKontak: "", pendidikan: "", pengalamanKerja: "" },
  truthDeclaration: false,
};

function safeDraft(value: unknown): ApplicantDraft {
  if (!value || typeof value !== "object") return emptyDraft;
  const source = value as { sections?: unknown; truthDeclaration?: unknown };
  const sections = source.sections && typeof source.sections === "object" ? source.sections as Record<string, unknown> : {};
  return {
    sections: {
      dataDiri: typeof sections.dataDiri === "string" ? sections.dataDiri : "",
      alamatKontak: typeof sections.alamatKontak === "string" ? sections.alamatKontak : "",
      pendidikan: typeof sections.pendidikan === "string" ? sections.pendidikan : "",
      pengalamanKerja: typeof sections.pengalamanKerja === "string" ? sections.pengalamanKerja : "",
    },
    truthDeclaration: source.truthDeclaration === true,
  };
}

interface Props { item?: Recruitment; status: RecruitmentStatus; recruitmentId: string; }

export function ApplicantApplicationPage({ item, status, recruitmentId }: Props) {
  const { language } = useLanguage();
  const [step, setStep] = React.useState(0);
  const [draft, setDraft] = React.useState<ApplicantDraft>(emptyDraft);
  const [existing, setExisting] = React.useState<ApplicantApplication | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [recruitmentActive, setRecruitmentActive] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [feedback, setFeedback] = React.useState("");
  const [error, setError] = React.useState("");
  const [recruitmentNotFound, setRecruitmentNotFound] = React.useState(false);
  const [loadedRecruitment, setLoadedRecruitment] = React.useState<ApplicantRecruitment | null>(null);
  const recruitmentItem = item ?? (loadedRecruitment ? {
    id: loadedRecruitment.id,
    title: loadedRecruitment.title,
    status: loadedRecruitment.status,
    recruitmentDate: loadedRecruitment.application_start_at ?? undefined,
    deadline: loadedRecruitment.application_end_at ?? undefined,
    position: loadedRecruitment.position ?? undefined,
    location: loadedRecruitment.location ?? undefined,
  } : undefined);
  const title = recruitmentItem ? localizedRecruitmentValue(recruitmentItem, "title", language) : undefined;
  const knownRecruitment = Boolean(recruitmentItem);

  React.useEffect(() => {
    let alive = true;
    applicantApi.getApplication(recruitmentId).then((result) => {
      if (!alive) return;
      setLoadedRecruitment(result.recruitment);
      setExisting(result.application);
      setDraft(safeDraft(result.application?.draft));
      const start = result.recruitment.application_start_at ? Date.parse(result.recruitment.application_start_at) : Number.NaN;
      const end = result.recruitment.application_end_at ? Date.parse(result.recruitment.application_end_at) : Number.NaN;
      setRecruitmentActive(result.recruitment.status === "active" && Number.isFinite(start) && Number.isFinite(end) && start <= Date.now() && end > Date.now());
    }).catch((requestError) => {
      if (!alive) return;
      if (requestError && typeof requestError === "object" && "status" in requestError && requestError.status === 401) {
        window.location.href = `/login?returnTo=${encodeURIComponent(`/apply/${recruitmentId}`)}`;
        return;
      }
      if (requestError && typeof requestError === "object" && "status" in requestError && requestError.status === 404) {
        setRecruitmentNotFound(true);
      }
      setError(requestError instanceof Error ? requestError.message : "Lamaran tidak dapat dimuat.");
    }).finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [recruitmentId]);

  const updateSection = (value: string) => {
    const key: StepKey = steps[step].key;
    setDraft((current) => ({ ...current, sections: { ...current.sections, [key]: value } }));
    setFeedback("");
  };

  const save = async () => {
    setSaving(true); setError("");
    try {
      const result = await applicantApi.saveDraft(recruitmentId, draft);
      if (result.application) setExisting(result.application);
      setFeedback("Draft tersimpan.");
    } catch (requestError) { setError(requestError instanceof Error ? requestError.message : "Draft tidak dapat disimpan."); }
    finally { setSaving(false); }
  };

  const submit = async () => {
    if (!draft.truthDeclaration) { setError("Setujui pernyataan kebenaran data terlebih dahulu."); return; }
    setSubmitting(true); setError("");
    try {
      const result = await applicantApi.submitApplication(recruitmentId, draft);
      if (result.application) setExisting(result.application);
      setFeedback(result.alreadySubmitted ? "Lamaran ini sudah pernah dikirim." : "Lamaran berhasil dikirim.");
    } catch (requestError) { setError(requestError instanceof Error ? requestError.message : "Lamaran tidak dapat dikirim."); }
    finally { setSubmitting(false); }
  };

  if (loading) return <ApplicantAuthLayout title="Memuat form lamaran" description="Memeriksa status recruitment dan draft lamaran Anda."><p className="text-sm text-muted">Memuat...</p></ApplicantAuthLayout>;
  if (recruitmentNotFound || (!knownRecruitment && !existing)) return <UnavailableApplication notFound={recruitmentNotFound} />;
  if (error && !existing && !feedback) return <ApplicationShell title={title}><div className="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-800">{error}</div></ApplicationShell>;

  const submitted = existing?.status === "submitted";
  if (!recruitmentActive && !existing) return <UnavailableApplication />;
  const current = steps[step];
  return <ApplicationShell title={title}>
    {!recruitmentActive && existing && <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">Recruitment ini tidak lagi aktif. Status lamaran lama tetap dapat dilihat, tetapi perubahan atau submit baru dinonaktifkan.</div>}
    <div className="mb-6 rounded-lg border border-blue-100 bg-blue-50 p-4 text-sm leading-6 text-blue-900">Field final biodata menunggu konfirmasi HC. Untuk sementara, setiap tahap disimpan sebagai draft terpisah dan tidak mengarang kolom database final.</div>
    <div className="grid gap-2 sm:grid-cols-5">{steps.map((itemStep, index) => <div key={itemStep.key} className={`rounded-lg border px-3 py-3 text-xs font-semibold ${index === step ? "border-brand bg-brand-soft text-brand" : "border-line text-muted"}`}><span>{index + 1}. {itemStep.label}</span></div>)}<div className={`rounded-lg border px-3 py-3 text-xs font-semibold ${step === steps.length ? "border-brand bg-brand-soft text-brand" : "border-line text-muted"}`}>5. Review</div></div>
    {step < steps.length ? <section className="mt-8"><h2 className="text-xl font-semibold text-ink">{current.label}</h2><p className="mt-2 text-sm text-muted">{current.hint}</p><textarea value={draft.sections[current.key]} onChange={(event) => updateSection(event.target.value)} disabled={submitted || !recruitmentActive} className="mt-5 min-h-48 w-full rounded-lg border border-line bg-white p-3 text-sm leading-6 outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 disabled:bg-slate-50" placeholder="Isi catatan sementara untuk tahap ini..." /><div className="mt-5 flex flex-wrap justify-between gap-3"><button type="button" onClick={() => setStep((value) => Math.max(0, value - 1))} disabled={step === 0} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold disabled:opacity-40"><ArrowLeft size={16} />Sebelumnya</button><div className="flex gap-3"><button type="button" onClick={save} disabled={saving || submitted || !recruitmentActive} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold disabled:opacity-50"><Save size={16} />{saving ? "Menyimpan..." : "Simpan draft"}</button><button type="button" onClick={() => setStep((value) => Math.min(steps.length, value + 1))} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white">Berikutnya<ArrowRight size={16} /></button></div></div></section> : <section className="mt-8"><h2 className="text-xl font-semibold text-ink">Review dan pernyataan</h2><div className="mt-5 space-y-3 rounded-lg border border-line bg-slate-50 p-4 text-sm leading-6 text-muted">{steps.map((itemStep) => <p key={itemStep.key}><strong className="text-ink">{itemStep.label}:</strong> {draft.sections[itemStep.key] || "Belum diisi"}</p>)}</div><label className="mt-5 flex gap-3 text-sm leading-6 text-ink"><input type="checkbox" checked={draft.truthDeclaration} onChange={(event) => setDraft((value) => ({ ...value, truthDeclaration: event.target.checked }))} disabled={submitted || !recruitmentActive} className="mt-1 h-4 w-4 accent-brand" />Saya menyatakan bahwa data yang saya isi benar dan bersedia mengikuti proses verifikasi HC.</label><div className="mt-5 flex flex-wrap justify-between gap-3"><button type="button" onClick={() => setStep(steps.length - 1)} disabled={submitted} className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold disabled:opacity-40"><ArrowLeft size={16} />Perbaiki</button><button type="button" onClick={submit} disabled={submitting || submitted || !recruitmentActive} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand px-5 text-sm font-semibold text-white disabled:opacity-50">{submitted ? "Sudah dikirim" : submitting ? "Mengirim..." : "Submit lamaran"}<CheckCircle2 size={16} /></button></div></section>}
    {feedback && <p className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800" role="status">{feedback}</p>}{error && <p className="mt-5 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800" role="alert">{error}</p>}
  </ApplicationShell>;
}

function ApplicationShell({ title, children }: { title?: string; children: React.ReactNode }) {
  return <ApplicantAuthLayout title="Form lamaran" description={title ? `Lamaran untuk ${title}` : "Form lamaran recruitment BMC."}>{children}</ApplicantAuthLayout>;
}

function UnavailableApplication({ notFound = false }: { notFound?: boolean }) {
  return <ApplicationShell><div className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">{notFound ? "Recruitment tidak ditemukan atau belum tersedia." : "Recruitment ini belum tersedia untuk dilamar. Status atau periode pendaftaran belum aktif."}</div><a href="/recruitment" className="mt-5 inline-flex text-sm font-semibold text-brand">Kembali ke recruitment</a></ApplicationShell>;
}
