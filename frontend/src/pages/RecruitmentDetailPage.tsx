import { ArrowLeft, ArrowRight, BriefcaseBusiness, CalendarDays, Clock3, Globe2, Mail, MapPin, Phone, Share2 } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import type { Recruitment, RecruitmentStatus } from "@/components/RecruitmentCard";
import { hasValue } from "@/components/RecruitmentCard";
import logoMark from "../../assets/logobmcnotext.png";
import logoWithText from "../../assets/logobmcbg1.png";

interface RecruitmentDetailPageProps {
  item?: Recruitment;
  status: RecruitmentStatus;
}

const statusCopy: Record<RecruitmentStatus, string> = {
  open: "Open",
  upcoming: "Upcoming",
  closed: "Closed",
  unknown: "Status belum ditentukan",
};

const statusClasses: Record<RecruitmentStatus, string> = {
  open: "border-emerald-200 bg-emerald-50 text-emerald-700",
  upcoming: "border-amber-200 bg-amber-50 text-amber-800",
  closed: "border-slate-200 bg-slate-100 text-slate-600",
  unknown: "border-line bg-slate-50 text-muted",
};

function valueOr(value: string | undefined, fallback: string) {
  return hasValue(value) ? value : fallback;
}

function DetailMeta({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 text-sm text-muted"><span className="text-brand" aria-hidden="true">{icon}</span>{children}</span>;
}

export function RecruitmentDetailPage({ item, status }: RecruitmentDetailPageProps) {
  const title = valueOr(item?.title, "Recruitment BMC");
  const canApply = Boolean(item) && status !== "upcoming" && status !== "closed";
  const applyUrl = hasValue(item?.applyUrl) ? item?.applyUrl : "#apply";
  const unavailableMessage = status === "upcoming" ? "Pendaftaran belum dibuka." : status === "closed" ? "Pendaftaran telah ditutup." : "";

  const share = async () => {
    const shareUrl = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title, text: "Recruitment BMC", url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // A cancelled share should not interrupt the detail page.
    }
  };

  if (!item) {
    return (
      <div className="min-h-screen bg-canvas text-ink">
        <header className="border-b border-line bg-white">
          <div className="mx-auto flex h-[72px] max-w-[1280px] items-center px-5 lg:px-8"><a href="/" aria-label="BMC Recruitment home"><img src={logoWithText} alt="Braja Mukti Cakra" className="h-10 w-auto max-w-[205px] object-contain object-left" /></a></div>
        </header>
        <main className="mx-auto max-w-[1280px] px-5 py-20 text-center lg:px-8"><h1 className="text-2xl font-semibold">Recruitment tidak ditemukan</h1><p className="mt-3 text-sm text-muted">Detail recruitment yang Anda cari tidak tersedia.</p><a href="/#recruitment" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand"><ArrowLeft size={16} /> Kembali ke recruitment</a></main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 lg:px-8">
          <a href="/" aria-label="BMC Recruitment home"><img src={logoWithText} alt="Braja Mukti Cakra" className="h-10 w-auto max-w-[205px] object-contain object-left" /></a>
          <a href="/#recruitment" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-brand"><ArrowLeft size={16} /> Kembali</a>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8 lg:py-14">
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_370px] lg:gap-12">
          <article className="min-w-0">
            <header className="border-b border-line pb-9">
              <div className="flex items-start gap-5">
                <div className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-xl border border-line bg-white p-3">
                  <img src={logoMark} alt="Logo BMC" className="max-h-full max-w-full object-contain" />
                </div>
                <div className="min-w-0">
                  <h1 className="break-words text-2xl font-semibold leading-tight text-ink sm:text-3xl">{title}</h1>
                   <p className="mt-2 text-base font-medium text-ink">PT Braja Mukti Cakra</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
                <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${statusClasses[status]}`}>{statusCopy[status]}</span>
                <DetailMeta icon={<BriefcaseBusiness size={17} />}>{valueOr(item.position, "Belum ditentukan")}</DetailMeta>
                {hasValue(item.department) && <DetailMeta icon={<span className="text-sm font-bold">•</span>}>{item.department}</DetailMeta>}
                <DetailMeta icon={<MapPin size={17} />}>{valueOr(item.location, "Belum ditentukan")}</DetailMeta>
                <DetailMeta icon={<CalendarDays size={17} />}>Batas recruitment: {valueOr(item.recruitmentDate, "Belum dijadwalkan")}</DetailMeta>
                <DetailMeta icon={<Clock3 size={17} />}>Batas lamaran: {valueOr(item.deadline, "Belum ditentukan")}</DetailMeta>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button asChild className={`min-h-11 sm:min-w-[166px] ${!canApply ? "cursor-not-allowed opacity-60" : ""}`} disabled={!canApply} title={unavailableMessage || undefined}>
                  <a href={canApply ? applyUrl : undefined} aria-disabled={!canApply} onClick={(event) => !canApply && event.preventDefault()}>Apply Now <ArrowRight size={16} /></a>
                </Button>
                <button type="button" onClick={share} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line px-5 text-sm font-semibold text-muted transition-colors hover:border-brand hover:text-brand"><Share2 size={17} /> Bagikan</button>
                {unavailableMessage && <span className="text-xs text-muted">{unavailableMessage}</span>}
              </div>
            </header>

            <div className="space-y-10 pt-10 text-sm leading-7 text-muted">
               <section data-aos="fade-up">
                <h2 className="text-lg font-semibold text-ink">Deskripsi Pekerjaan</h2>
                <p className="mt-3 whitespace-pre-line">{valueOr(item.description, "Detail deskripsi pekerjaan belum tersedia.")}</p>
              </section>
               <section data-aos="fade-up">
                <h2 className="text-lg font-semibold text-ink">Persyaratan</h2>
                <p className="mt-3">Informasi persyaratan akan disampaikan oleh Tim Human Capital BMC pada proses recruitment.</p>
              </section>
            </div>
          </article>

          <aside className="rounded-xl border border-line bg-white p-5 sm:p-6 lg:sticky lg:top-8">
            <h2 className="text-lg font-semibold text-ink">Tentang Perusahaan</h2>
            <div className="mt-5 border-t border-line pt-5">
              <p className="font-semibold text-ink">PT Braja Mukti Cakra</p>
              <p className="mt-3 text-sm leading-6 text-muted">PT Braja Mukti Cakra merupakan perusahaan manufaktur komponen presisi untuk kebutuhan otomotif, heavy equipment, agribisnis, dan general machining.</p>
            </div>
            <dl className="mt-6 space-y-5 border-t border-line pt-5 text-sm">
              <div><dt className="font-semibold text-ink">Alamat Kantor</dt><dd className="mt-1 leading-6 text-muted">Jl. Desa Harapan Kita No. 4, Harapan Jaya, Bekasi Utara, Jawa Barat</dd></div>
              <div><dt className="font-semibold text-ink">Industri</dt><dd className="mt-1 text-muted">Manufaktur komponen presisi</dd></div>
              <div><dt className="font-semibold text-ink">Website</dt><dd className="mt-1"><a href="https://bmc.co.id" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-brand hover:text-brand-hover"><Globe2 size={15} /> bmc.co.id</a></dd></div>
            </dl>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-sm font-semibold text-ink">Kontak perusahaan</p>
              <div className="mt-3 space-y-2 text-sm text-muted">
                <a href="mailto:marketing@bmc.co.id" className="flex items-center gap-2 hover:text-brand"><Mail size={15} /> marketing@bmc.co.id</a>
                <a href="tel:+62218871836" className="flex items-center gap-2 hover:text-brand"><Phone size={15} /> (62-21) 8871836</a>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
