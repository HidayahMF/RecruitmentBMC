import React from "react";
import ReactDOM from "react-dom/client";
import AOS from "aos";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RecruitmentCard, localizedRecruitmentValue, recruitmentIdentifier, type Recruitment, type RecruitmentStatus } from "@/components/RecruitmentCard";
import { TanyaJawabPage } from "@/pages/TanyaJawabPage";
import { SiteFooter } from "@/components/SiteFooter";
import { PartnersCustomersSection } from "@/components/PartnersCustomersSection";
import { RecruitmentDetailPage } from "@/pages/RecruitmentDetailPage";
import { LanguageProvider, useLanguage } from "@/lib/i18n";
import { SiteNavbar } from "@/components/SiteNavbar";
import { HCLoginPage } from "@/hc/components/HCLoginPage";
import { HCDashboardPage } from "@/hc/pages/HCDashboardPage";
import { hcApi } from "@/hc/services/hcApi";
import type { HCAuthUser } from "@/hc/types";
import { ApplicantLoginPage } from "@/applicant/pages/ApplicantLoginPage";
import { ApplicantApplicationPage } from "@/applicant/pages/ApplicantApplicationPage";
import { ApplicantDashboardPage } from "@/applicant/pages/ApplicantDashboardPage";
import { applicantApi } from "@/applicant/services/applicantApi";
import logoMark from "../assets/logobmcnotext.png";
import heroImageOne from "../assets/bmc2.jpg";
import heroImageTwo from "../assets/EXHGASLINEEGR.png";
import heroImageThree from "../assets/bmc3.png";
import heroImageFour from "../assets/AxleAssyLine2.png";
import heroImageFive from "../assets/KnuckleLine.png";
import "aos/dist/aos.css";
import "./index.css";

const placeholderPattern = /^\[.*\]$/;

function usableValue(value?: string) {
  return Boolean(value && value.trim() && !placeholderPattern.test(value.trim()));
}

const pageSize = 6;

function getStatus(item: Recruitment, language: "id" | "en"): RecruitmentStatus {
  const status = localizedRecruitmentValue(item, "status", language)?.trim().toLowerCase();
  if (!status || placeholderPattern.test(status)) return "unknown";
  const period = localizedRecruitmentValue(item, "applicationPeriod", language);
  const hasKnownPeriod = usableValue(period) || (usableValue(item.recruitmentDate) && usableValue(item.deadline));
  if ((status.includes("open") || status.includes("active") || status.includes("buka")) && hasKnownPeriod) return "open";
  if (status.includes("upcoming") || status.includes("segera") || status.includes("akan")) return "upcoming";
  if (status.includes("closed") || status.includes("tutup")) return "closed";
  return "unknown";
}

function clean(item: Recruitment, key: "department" | "recruitmentDate" | "deadline", language: "id" | "en") {
  const value = key === "department" ? localizedRecruitmentValue(item, key, language) : localizedRecruitmentValue(item, key, language);
  return typeof value === "string" && usableValue(value) ? value : "";
}

function formatSearchText(item: Recruitment, language: "id" | "en") {
  return [
    localizedRecruitmentValue(item, "title", language),
    localizedRecruitmentValue(item, "position", language),
    item.batch,
    localizedRecruitmentValue(item, "department", language),
    localizedRecruitmentValue(item, "location", language),
    localizedRecruitmentValue(item, "description", language),
  ]
    .map((value) => (typeof value === "string" && usableValue(value) ? value : ""))
    .join(" ")
    .toLowerCase();
}

function parseDate(value?: string) {
  if (!usableValue(value)) return 0;
  const timestamp = Date.parse(value as string);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function LoadingGrid({ label }: { label: string }) {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" aria-label={label}>
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="h-[360px] animate-pulse rounded-xl border border-line bg-white p-6" aria-hidden="true">
          <div className="h-11 w-11 rounded-lg bg-slate-100" />
          <div className="mt-7 h-5 w-16 rounded bg-slate-100" />
          <div className="mt-4 h-6 w-3/4 rounded bg-slate-100" />
          <div className="mt-8 grid grid-cols-2 gap-5 border-t border-line pt-5">
            <div className="h-10 rounded bg-slate-100" />
            <div className="h-10 rounded bg-slate-100" />
            <div className="h-10 rounded bg-slate-100" />
          </div>
        </div>
      ))}
    </div>
  );
}

function HCEntry() {
  const [user, setUser] = React.useState<HCAuthUser | null>(null);
  const [checkingSession, setCheckingSession] = React.useState(true);
  React.useEffect(() => {
    let active = true;
    hcApi.getSession().then((result) => {
      if (active) setUser(result.authenticated && result.user ? result.user : null);
    }).catch((error: unknown) => {
      if (active) {
        setUser(null);
      }
    }).finally(() => {
      if (active) setCheckingSession(false);
    });
    return () => { active = false; };
  }, []);
  if (checkingSession) return <div className="flex min-h-screen items-center justify-center bg-canvas text-sm text-muted">Memeriksa session HC...</div>;
  return user
    ? <HCDashboardPage user={user} onLogout={async () => { await hcApi.logout().catch(() => undefined); setUser(null); }} />
    : <HCLoginPage onAuthenticated={setUser} />;
}

function App() {
  const { language, t } = useLanguage();
  const isRecruitmentPage = window.location.pathname === "/recruitment";
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");
  const [departmentFilter, setDepartmentFilter] = React.useState("all");
  const [sortBy, setSortBy] = React.useState("newest");
  const [draftStatusFilter, setDraftStatusFilter] = React.useState("all");
  const [draftDepartmentFilter, setDraftDepartmentFilter] = React.useState("all");
  const [draftSortBy, setDraftSortBy] = React.useState("newest");
  const [filterOpen, setFilterOpen] = React.useState(false);
  const [page, setPage] = React.useState(1);
  const [shareFeedbackId, setShareFeedbackId] = React.useState<string | null>(null);
  const [isLoading, setIsLoading] = React.useState(true);
  const [recruitments, setRecruitments] = React.useState<Recruitment[]>([]);
  const [recruitmentsError, setRecruitmentsError] = React.useState("");
  const [recruitmentsEmptyMessage, setRecruitmentsEmptyMessage] = React.useState("Belum ada recruitment aktif.");
  const faviconReady = React.useRef(false);
  const filterToolbarRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (faviconReady.current) return;
    let favicon = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!favicon) {
      favicon = document.createElement("link");
      favicon.rel = "icon";
      favicon.type = "image/png";
      document.head.appendChild(favicon);
    }
    favicon.href = logoMark;
    faviconReady.current = true;
  }, []);

  React.useEffect(() => {
    let active = true;
    const isPublicRecruitmentRoute = window.location.pathname === "/"
      || window.location.pathname === "/recruitment"
      || /^\/apply\/[^/]+$/.test(window.location.pathname)
      || /^\/recruitment\/[^/]+$/.test(window.location.pathname);
    if (!isPublicRecruitmentRoute) {
      setIsLoading(false);
      return () => { active = false; };
    }
    applicantApi.listRecruitments().then((result) => {
      if (!active) return;
      setRecruitments(result.items.map((item) => ({
        id: item.id,
        title: item.title,
        status: item.status,
        recruitmentDate: item.application_start_at ?? undefined,
        deadline: item.application_end_at ?? undefined,
      })));
      if (result.items.length === 0) setRecruitmentsEmptyMessage(result.message || "Belum ada recruitment aktif.");
    }).catch((error: unknown) => {
      if (active) {
        setRecruitmentsError(error instanceof Error ? error.message : "Data recruitment belum dapat dimuat.");
      }
    }).finally(() => {
      if (active) setIsLoading(false);
    });
    return () => { active = false; };
  }, []);

  React.useEffect(() => {
    AOS.init({
      duration: 800,
      easing: "ease-out-cubic",
      offset: 80,
      once: true,
      mirror: false,
      disable: () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    });
    AOS.refresh();
  }, []);

  const departments = Array.from(new Set(recruitments.map((item) => clean(item, "department", language)).filter(Boolean)));

  const filteredRecruitments = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = recruitments.filter((item) => {
      const matchesQuery = !normalizedQuery || formatSearchText(item, language).includes(normalizedQuery);
      const matchesStatus = statusFilter === "all" || getStatus(item, language) === statusFilter;
      const matchesDepartment = departmentFilter === "all" || clean(item, "department", language) === departmentFilter;
      return matchesQuery && matchesStatus && matchesDepartment;
    });

       return [...result].sort((a, b) => {
       if (sortBy === "deadline") return parseDate(localizedRecruitmentValue(a, "deadline", language)) - parseDate(localizedRecruitmentValue(b, "deadline", language));
       return parseDate(localizedRecruitmentValue(b, "recruitmentDate", language)) - parseDate(localizedRecruitmentValue(a, "recruitmentDate", language));
    });
  }, [departmentFilter, language, query, sortBy, statusFilter]);

  React.useEffect(() => setPage(1), [departmentFilter, query, sortBy, statusFilter]);

  React.useEffect(() => {
    // Department labels may be localized in source data; clear a stale display-value filter when the language changes.
    setDepartmentFilter("all");
    setDraftDepartmentFilter("all");
    setPage(1);
  }, [language]);

  React.useEffect(() => {
    if (!filterOpen) return;
    const handlePointerDown = (event: PointerEvent) => {
      if (!filterToolbarRef.current?.contains(event.target as Node)) setFilterOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setFilterOpen(false);
    };
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [filterOpen]);

  const totalPages = Math.max(1, Math.ceil(filteredRecruitments.length / pageSize));
  const visibleRecruitments = filteredRecruitments.slice((page - 1) * pageSize, page * pageSize);
  const hasFilters = Boolean(query || statusFilter !== "all" || departmentFilter !== "all" || sortBy !== "newest");
  const activeFilterCount = [statusFilter !== "all", departmentFilter !== "all", sortBy !== "newest"].filter(Boolean).length;
  const openFilters = () => {
    setDraftStatusFilter(statusFilter);
    setDraftDepartmentFilter(departmentFilter);
    setDraftSortBy(sortBy);
    setFilterOpen(true);
  };
  const applyFilters = () => {
    setStatusFilter(draftStatusFilter);
    setDepartmentFilter(draftDepartmentFilter);
    setSortBy(draftSortBy);
    setFilterOpen(false);
  };
  const resetFilters = () => {
    setQuery("");
    setStatusFilter("all");
    setDepartmentFilter("all");
    setSortBy("newest");
    setDraftStatusFilter("all");
    setDraftDepartmentFilter("all");
    setDraftSortBy("newest");
    setFilterOpen(false);
  };

  const shareRecruitment = async (item: Recruitment) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#recruitment`;
    try {
      if (navigator.share) {
        await navigator.share({ title: localizedRecruitmentValue(item, "title", language) ?? t("recruitmentName"), text: t("shareText"), url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setShareFeedbackId(recruitmentIdentifier(item));
        window.setTimeout(() => setShareFeedbackId(null), 1800);
      }
    } catch {
      // Sharing can be cancelled by the user; no error state is needed for that action.
    }
  };

   if (window.location.pathname === "/hc" || window.location.pathname.startsWith("/hc/")) return <HCEntry />;
   if (window.location.pathname === "/login") return <ApplicantLoginPage />;
   if (window.location.pathname === "/dashboard") return <ApplicantDashboardPage />;
   if (window.location.pathname === "/tanya-jawab") return <TanyaJawabPage />;
   const detailMatch = window.location.pathname.match(/^\/recruitment\/([^/]+)$/);
   if (detailMatch) {
    const detailItem = recruitments.find((item) => recruitmentIdentifier(item) === decodeURIComponent(detailMatch[1]));
    return <RecruitmentDetailPage item={detailItem} status={detailItem ? getStatus(detailItem, language) : "unknown"} />;
   }
   const applicationMatch = window.location.pathname.match(/^\/apply\/([^/]+)$/);
   if (applicationMatch) {
     const recruitmentId = decodeURIComponent(applicationMatch[1]);
     const applicationItem = recruitments.find((item) => recruitmentIdentifier(item) === recruitmentId);
     return <ApplicantApplicationPage item={applicationItem} status={applicationItem ? getStatus(applicationItem, language) : "unknown"} recruitmentId={recruitmentId} />;
   }

  return (
    <div className="min-h-screen bg-canvas text-ink">
        <SiteNavbar activePage="recruitment" homeHref={isRecruitmentPage ? "/" : "#top"} recruitmentHref={isRecruitmentPage ? "/recruitment" : undefined} />

      <main id="top">
                {!isRecruitmentPage && <section className="hero-text" data-aos="fade-up" data-aos-duration="900">
          <div className="mx-auto flex min-h-[560px] max-w-[1280px] items-center justify-center px-5 py-24 text-center lg:min-h-[640px] lg:px-8 lg:py-32">
            <div className="max-w-5xl">
              <p className="mx-auto mb-7 flex w-fit rounded-lg bg-brand px-3 py-1.5 text-center text-sm font-bold uppercase tracking-[.18em] text-white">{t("recruitmentYear")}</p>
              <h1 className="editorial-title display-balance text-[clamp(3rem,8vw,7rem)] text-ink">{t("heroTitle")}</h1>
              <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted sm:text-xl">{t("heroDescription")}</p>
               <div className="hero-gallery mt-16" aria-label={t("galleryLabel")}>
                <div className="hero-gallery-track">
                  {[heroImageOne, heroImageTwo, heroImageThree, heroImageFour, heroImageFive].map((image, index) => <div key={image} className="hero-gallery-item"><img src={image} alt={`${t("facilityAlt")} ${index + 1}`} /></div>)}
                </div>
              </div>
            </div>
          </div>
         </section>}

         <section id="recruitment" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-16 lg:px-8 lg:py-24" data-aos="fade-up">
          <p className="mx-auto flex w-fit rounded-lg bg-brand px-3 py-1.5 text-center text-sm font-bold uppercase tracking-[.18em] text-white">{t("openRecruitment")}</p>
          <div className="mx-auto mt-3 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{t("careerHeading")}</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">{t("careerDescription")}</p>
          </div>

           <div ref={filterToolbarRef} className="relative mt-6 flex min-w-0 items-center gap-3" aria-label={t("filterToolbarLabel")}>
              <label className="flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-line bg-white px-3 h-11 transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/10">
                <Search size={17} className="shrink-0 text-muted" aria-hidden="true" />
                 <span className="sr-only">{t("searchRecruitment")}</span>
                 <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={t("searchPlaceholder")} className="h-full min-w-0 w-full bg-transparent text-sm outline-none placeholder:text-slate-400" aria-label={t("searchRecruitment")} />
              </label>
              <button type="button" onClick={() => filterOpen ? setFilterOpen(false) : openFilters()} aria-expanded={filterOpen} aria-haspopup="dialog" className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                 <SlidersHorizontal size={17} aria-hidden="true" /> {t("filter")}{activeFilterCount > 0 && <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-brand-soft px-1.5 text-xs text-brand">{activeFilterCount}</span>}
              </button>
              {filterOpen && <><div className="fixed inset-0 z-30 bg-slate-900/20 md:hidden" aria-hidden="true" onClick={() => setFilterOpen(false)} /><div className="recruitment-filter-panel z-40 rounded-xl border border-line bg-white p-5 shadow-soft" role="dialog" aria-modal="true" aria-label={t("filterRecruitment")}>
                <div className="flex items-center justify-between gap-4"><h3 className="text-base font-semibold text-ink">{t("filterRecruitment")}</h3><button type="button" onClick={() => setFilterOpen(false)} className="rounded-md p-1 text-muted hover:bg-slate-100 hover:text-ink" aria-label={t("closeFilter")}><X size={17} /></button></div>
                <div className="mt-5 grid gap-4">
                  <label className="grid gap-1.5 text-sm font-medium text-ink">{t("statusRecruitment")}<select value={draftStatusFilter} onChange={(event) => setDraftStatusFilter(event.target.value)} className="h-11 rounded-lg border border-line bg-white px-3 text-sm font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"><option value="all">{t("allStatuses")}</option><option value="open">{t("open")}</option><option value="upcoming">{t("upcoming")}</option><option value="closed">{t("closed")}</option><option value="unknown">{t("unknownStatus")}</option></select></label>
                  <label className="grid gap-1.5 text-sm font-medium text-ink">{t("department")}<select value={draftDepartmentFilter} onChange={(event) => setDraftDepartmentFilter(event.target.value)} className="h-11 rounded-lg border border-line bg-white px-3 text-sm font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"><option value="all">{t("allDepartments")}</option>{departments.map((department) => <option key={department} value={department}>{department}</option>)}</select></label>
                  <label className="grid gap-1.5 text-sm font-medium text-ink">{t("sortBy")}<select value={draftSortBy} onChange={(event) => setDraftSortBy(event.target.value)} className="h-11 rounded-lg border border-line bg-white px-3 text-sm font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"><option value="newest">{t("newestRecruitment")}</option><option value="deadline">{t("nearestDeadline")}</option></select></label>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4"><button type="button" onClick={() => { setDraftStatusFilter("all"); setDraftDepartmentFilter("all"); setDraftSortBy("newest"); }} className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"><RotateCcw size={15} /> {t("resetFilter")}</button><button type="button" onClick={applyFilters} className="inline-flex h-10 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover">{t("applyFilter")}</button></div>
              </div></>}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
             <p><span className="font-semibold text-ink">{filteredRecruitments.length}</span> {t("recruitmentFound")}</p>
          </div>

           <div className="mt-4">
              {isLoading ? <LoadingGrid label={t("loadingRecruitment")} /> : recruitmentsError ? <div className="border border-red-200 bg-red-50 px-6 py-12 text-center text-sm text-red-800">{recruitmentsError}</div> : visibleRecruitments.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {visibleRecruitments.map((item) => {
                   const itemId = recruitmentIdentifier(item);
                   return <div key={itemId} className="min-w-0"><RecruitmentCard item={item} status={getStatus(item, language)} detailUrl={`/recruitment/${encodeURIComponent(itemId)}`} onShare={() => shareRecruitment(item)} shareLabel={shareFeedbackId === itemId ? t("shareCopied") : `${t("share")} ${localizedRecruitmentValue(item, "title", language) ?? t("recruitmentName")}`} /></div>;
                })}
              </div>
            ) : (
              <div className="border border-dashed border-line bg-white px-6 py-12 text-center">
                <h3 className="text-lg font-semibold text-ink">{t("recruitmentNotFound")}</h3>
                 <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{recruitmentsEmptyMessage || t("noRecruitmentHint")}</p>
                {hasFilters && <button type="button" onClick={resetFilters} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:border-brand hover:text-brand"><RotateCcw size={15} /> {t("resetFilter")}</button>}
              </div>
            )}
          </div>

          {!isLoading && totalPages > 1 && <div className="mt-8 flex items-center justify-center gap-3"><button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)} className="min-h-10 rounded-lg border border-line px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40">{t("previous")}</button><span className="text-sm text-muted">{t("page")} {page} / {totalPages}</span><button type="button" disabled={page === totalPages} onClick={() => setPage((current) => current + 1)} className="min-h-10 rounded-lg border border-line px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40">{t("next")}</button></div>}
        </section>

        <PartnersCustomersSection />
      </main>
      <SiteFooter />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><LanguageProvider><App /></LanguageProvider></React.StrictMode>);
