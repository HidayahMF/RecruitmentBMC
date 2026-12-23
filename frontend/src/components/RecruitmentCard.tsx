import { BriefcaseBusiness, CalendarDays, Clock3, MapPin, Share2 } from "lucide-react";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import logoMark from "../../assets/logobmcnotext.png";
import { type Language, useLanguage } from "@/lib/i18n";
import { applicantApi } from "@/applicant/services/applicantApi";

export type RecruitmentStatus = "open" | "upcoming" | "closed" | "unknown";
type RecruitmentTextField = "title" | "position" | "department" | "location" | "recruitmentDate" | "applicationPeriod" | "deadline" | "status" | "description";
type LocalizedRecruitmentKey = `${RecruitmentTextField}_${Language}`;

export type Recruitment = {
  id?: string;
  title?: string;
  position?: string;
  department?: string;
  batch?: string;
  location?: string;
  recruitmentDate?: string;
  applicationPeriod?: string;
  deadline?: string;
  status?: string;
  description?: string;
  applyUrl?: string;
  /** Optional localized fields. Legacy fields remain the explicit fallback when a translation is unavailable. */
} & Partial<Record<LocalizedRecruitmentKey, string>>;

interface RecruitmentCardProps {
  item: Recruitment;
  status: RecruitmentStatus;
  detailUrl: string;
  onShare: () => void;
  shareLabel?: string;
}

const statusClasses: Record<RecruitmentStatus, string> = {
  open: "border-emerald-200 bg-emerald-50 text-emerald-700",
  upcoming: "border-amber-200 bg-amber-50 text-amber-800",
  closed: "border-slate-200 bg-slate-100 text-slate-600",
  unknown: "border-line bg-slate-50 text-muted",
};

export function hasValue(value?: string) {
  return Boolean(value && value.trim() && !/^\[.*\]$/.test(value.trim()));
}

function displayValue(value: string | undefined, fallback: string) {
  return hasValue(value) ? value : fallback;
}

export function localizedRecruitmentValue(item: Recruitment, field: RecruitmentTextField, language: Language) {
  const localized = item[`${field}_${language}` as LocalizedRecruitmentKey];
  if (hasValue(localized)) return localized;
  // Backward-compatible fallback: use the legacy field only when the selected translation is absent.
  const legacy = item[field];
  return hasValue(legacy) ? legacy : undefined;
}

export function recruitmentIdentifier(item: Recruitment) {
  return item.id ?? item.title ?? item.title_id ?? item.title_en ?? "recruitment";
}

function Metadata({ icon, label, value, fallback }: { icon: ReactNode; label: string; value?: string; fallback: string }) {
  return (
    <div className="flex min-w-0 items-start gap-2.5">
      <span className="mt-0.5 shrink-0 text-brand" aria-hidden="true">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className={`mt-0.5 break-words text-sm font-medium leading-5 ${hasValue(value) ? "text-ink" : "text-muted"}`}>{displayValue(value, fallback)}</p>
      </div>
    </div>
  );
}

export function RecruitmentCard({ item, status, detailUrl, onShare, shareLabel }: RecruitmentCardProps) {
  const { language, t } = useLanguage();
  const canApply = status === "open";
  const title = localizedRecruitmentValue(item, "title", language) ?? t("recruitmentName");
  const applyUrl = `/apply/${encodeURIComponent(recruitmentIdentifier(item))}`;
  const position = localizedRecruitmentValue(item, "position", language);
  const department = localizedRecruitmentValue(item, "department", language);
  const location = localizedRecruitmentValue(item, "location", language);
  const recruitmentDate = localizedRecruitmentValue(item, "recruitmentDate", language);
  const deadline = localizedRecruitmentValue(item, "deadline", language);
  const unavailableMessage = status === "upcoming" ? t("applicationNotOpen") : status === "closed" ? t("applicationClosed") : "";
  const statusLabel = status === "open" ? t("open") : status === "upcoming" ? t("upcoming") : status === "closed" ? t("closed") : t("unknownStatus");

  return (
    <Card className="flex h-full min-w-0 flex-col rounded-xl border-line bg-white transition-colors duration-200 hover:border-brand/50">
      <CardContent className="flex h-full flex-col p-5 sm:p-6">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line bg-white p-2">
            <img src={logoMark} alt={t("bmcLogoAlt")} className="max-h-full max-w-full object-contain" />
          </div>
            <p className="truncate text-sm font-semibold text-ink">{t("companyName")}</p>
          </div>
          <button
            type="button"
           aria-label={shareLabel ?? `${t("share")} ${title}`}
            onClick={onShare}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted transition-colors duration-150 hover:bg-brand-soft hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <Share2 size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6">
          <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-semibold ${statusClasses[status]}`}>
            {statusLabel}
          </span>
          <h3 className="mt-4 break-words text-lg font-semibold leading-6 text-ink sm:text-xl">{title}</h3>
          {(hasValue(position) || hasValue(item.batch) || hasValue(department)) && (
            <p className="mt-2 text-sm leading-5 text-muted">
            {[position, department, item.batch].filter(hasValue).join(" · ")}
            </p>
          )}
        </div>

        <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-line pb-5 pt-5">
            <Metadata icon={<BriefcaseBusiness size={18} />} label={t("position")} value={position} fallback={t("unknownPosition")} />
            <Metadata icon={<MapPin size={18} />} label={t("location")} value={location} fallback={t("unknownPosition")} />
            <Metadata icon={<CalendarDays size={18} />} label={t("recruitmentDate")} value={recruitmentDate} fallback={t("unknownDate")} />
            <Metadata icon={<Clock3 size={18} />} label={t("applicationDeadline")} value={deadline} fallback={t("unknownDate")} />
        </div>

        <div className="mt-auto flex flex-col gap-3 border-t border-line pt-5 sm:flex-row">
          <a
            href={detailUrl}
            className="inline-flex min-h-11 flex-1 items-center justify-center rounded-lg border border-line px-4 text-sm font-semibold text-ink transition-colors duration-150 hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
             {t("detail")}
          </a>
           <Button asChild className={`min-h-11 flex-1 ${!canApply ? "cursor-not-allowed opacity-60" : ""}`} disabled={!canApply} title={unavailableMessage || undefined}>
             <a href={canApply ? applyUrl : undefined} aria-disabled={!canApply} aria-label={unavailableMessage ? `${t("applyNow")}. ${unavailableMessage}` : t("applyNow")} onClick={async (event) => {
               if (!canApply) { event.preventDefault(); return; }
               event.preventDefault();
               try { const session = await applicantApi.me(); window.location.href = session.authenticated ? applyUrl : `/login?returnTo=${encodeURIComponent(applyUrl)}`; }
               catch { window.location.href = `/login?returnTo=${encodeURIComponent(applyUrl)}`; }
             }}>
               {t("applyNow")}
            </a>
          </Button>
        </div>
        {unavailableMessage && <p className="mt-2 text-center text-xs text-muted">{unavailableMessage}</p>}
      </CardContent>
    </Card>
  );
}
