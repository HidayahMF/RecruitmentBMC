import React from "react";
import ReactDOM from "react-dom/client";
import AOS from "aos";
import { ArrowRight, Menu, RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RecruitmentCard, type Recruitment, type RecruitmentStatus } from "@/components/RecruitmentCard";
import { TanyaJawabPage } from "@/pages/TanyaJawabPage";
import { SiteFooter } from "@/components/SiteFooter";
import { PartnersCustomersSection } from "@/components/PartnersCustomersSection";
import { RecruitmentDetailPage } from "@/pages/RecruitmentDetailPage";
import logoWithText from "../assets/logobmcbg1.png";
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

// This is the existing public recruitment shape. The API currently returns an empty list,
// so no additional or fabricated opportunities are added here.
const recruitment: Recruitment = {
  id: "bmc-recruitment-2027",
  title: "BMC Recruitment 2027",
  position: "[Isi posisi]",
  location: "[Isi lokasi]",
  recruitmentDate: "[Isi tanggal recruitment]",
  applicationPeriod: "[Isi periode pengisian]",
  deadline: "[Isi batas akhir pengisian]",
  status: "[Isi status]",
  description: "[Isi deskripsi singkat recruitment]",
};
const recruitments: Recruitment[] = [recruitment].filter((item) => usableValue(item.title));

const pageSize = 6;

function getStatus(item: Recruitment): RecruitmentStatus {
  const status = item.status?.trim().toLowerCase();
  if (!status || placeholderPattern.test(status)) return "unknown";
  if (status.includes("open") || status.includes("buka")) return "open";
  if (status.includes("upcoming") || status.includes("segera") || status.includes("akan")) return "upcoming";
  if (status.includes("closed") || status.includes("tutup")) return "closed";
  return "unknown";
}

function clean(item: Recruitment, key: keyof Recruitment) {
  const value = item[key];
  return typeof value === "string" && usableValue(value) ? value : "";
}

function formatSearchText(item: Recruitment) {
  return [item.title, item.position, item.batch, item.department, item.location, item.description]
    .map((value) => (typeof value === "string" && usableValue(value) ? value : ""))
    .join(" ")
    .toLowerCase();
}

function parseDate(value?: string) {
  if (!usableValue(value)) return 0;
  const timestamp = Date.parse(value as string);
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

function LoadingGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3" aria-label="Memuat recruitment">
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

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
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
    const frame = window.requestAnimationFrame(() => setIsLoading(false));
    return () => window.cancelAnimationFrame(frame);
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

  const closeMenu = () => setMenuOpen(false);
  const navItems = [["Recruitment", "#recruitment"], ["Tanya Jawab", "/tanya-jawab"]];
  const departments = Array.from(new Set(recruitments.map((item) => clean(item, "department")).filter(Boolean)));

  const filteredRecruitments = React.useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const result = recruitments.filter((item) => {
      const matchesQuery = !normalizedQuery || formatSearchText(item).includes(normalizedQuery);
      const matchesStatus = statusFilter === "all" || getStatus(item) === statusFilter;
      const matchesDepartment = departmentFilter === "all" || clean(item, "department") === departmentFilter;
      return matchesQuery && matchesStatus && matchesDepartment;
    });

    return [...result].sort((a, b) => {
      if (sortBy === "deadline") return parseDate(a.deadline) - parseDate(b.deadline);
      return parseDate(b.recruitmentDate) - parseDate(a.recruitmentDate);
    });
  }, [departmentFilter, query, sortBy, statusFilter]);

  React.useEffect(() => setPage(1), [departmentFilter, query, sortBy, statusFilter]);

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
        await navigator.share({ title: item.title, text: "Recruitment BMC", url: shareUrl });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
        setShareFeedbackId(item.id ?? item.title);
        window.setTimeout(() => setShareFeedbackId(null), 1800);
      }
    } catch {
      // Sharing can be cancelled by the user; no error state is needed for that action.
    }
  };

  if (window.location.pathname === "/tanya-jawab") return <TanyaJawabPage />;
  const detailMatch = window.location.pathname.match(/^\/recruitment\/([^/]+)$/);
  if (detailMatch) {
    const detailItem = recruitments.find((item) => (item.id ?? item.title) === decodeURIComponent(detailMatch[1]));
    return <RecruitmentDetailPage item={detailItem} status={detailItem ? getStatus(detailItem) : "unknown"} />;
  }

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-50 border-b border-line bg-white">
        <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 lg:px-8">
          <a href="#top" className="flex items-center" onClick={closeMenu} aria-label="BMC Recruitment home">
            <img src={logoWithText} alt="Braja Mukti Cakra" className="h-10 w-auto max-w-[205px] object-contain object-left" />
          </a>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {navItems.map(([label, href]) => <a key={href} href={href} className="px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-brand">{label}</a>)}
          </nav>
          <div className="hidden md:block"><Button asChild><a href="#recruitment">Apply Now <ArrowRight size={16} /></a></Button></div>
          <button className="rounded-lg p-2 text-ink md:hidden" aria-label={menuOpen ? "Tutup menu" : "Buka menu"} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <nav className="border-t border-line bg-white px-5 pb-5 pt-3 md:hidden" aria-label="Mobile navigation">{navItems.map(([label, href]) => <a key={href} href={href} onClick={closeMenu} className="block border-b border-line py-3 text-sm font-medium">{label}</a>)}<Button asChild className="mt-4 w-full"><a href="#recruitment" onClick={closeMenu}>Apply Now <ArrowRight size={16} /></a></Button></nav>}
      </header>

      <main id="top">
        <section className="hero-text" data-aos="fade-up" data-aos-duration="900">
          <div className="mx-auto flex min-h-[560px] max-w-[1280px] items-center justify-center px-5 py-24 text-center lg:min-h-[640px] lg:px-8 lg:py-32">
            <div className="max-w-5xl">
              <p className="mb-7 text-sm font-semibold uppercase tracking-[.2em] text-brand">BMC Recruitment 2027</p>
              <h1 className="editorial-title display-balance text-[clamp(3rem,8vw,7rem)] text-ink">Bangun masa depan di industri manufaktur presisi.</h1>
              <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-muted sm:text-xl">Temukan kesempatan untuk bertumbuh, berinovasi, dan berkontribusi bersama PT Braja Mukti Cakra.</p>
              <div className="hero-gallery mt-16" aria-label="Fasilitas dan proses manufaktur BMC">
                <div className="hero-gallery-track">
                  {[heroImageOne, heroImageTwo, heroImageThree, heroImageFour, heroImageFive].map((image, index) => <div key={image} className="hero-gallery-item"><img src={image} alt={`Fasilitas manufaktur BMC ${index + 1}`} /></div>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="recruitment" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-16 lg:px-8 lg:py-24" data-aos="fade-up">
          <p className="mx-auto flex w-fit rounded-lg bg-brand px-3 py-1.5 text-center text-sm font-bold uppercase tracking-[.18em] text-white">OPEN RECRUITMENT</p>
          <div className="mx-auto mt-3 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Temukan peluang karier Anda.</h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-muted">Jelajahi peluang karier yang tersedia dan temukan posisi yang sesuai dengan potensi serta keahlian Anda.</p>
          </div>

          <div ref={filterToolbarRef} className="relative mt-6 flex min-w-0 items-center gap-3" aria-label="Pencarian dan filter recruitment">
              <label className="flex min-w-0 flex-1 items-center gap-3 rounded-lg border border-line bg-white px-3 h-11 transition-colors focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/10">
                <Search size={17} className="shrink-0 text-muted" aria-hidden="true" />
                <span className="sr-only">Cari recruitment</span>
                <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari posisi atau recruitment..." className="h-full min-w-0 w-full bg-transparent text-sm outline-none placeholder:text-slate-400" aria-label="Cari posisi atau recruitment" />
              </label>
              <button type="button" onClick={() => filterOpen ? setFilterOpen(false) : openFilters()} aria-expanded={filterOpen} aria-haspopup="dialog" className="inline-flex h-11 shrink-0 items-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2">
                <SlidersHorizontal size={17} aria-hidden="true" /> Filter{activeFilterCount > 0 && <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-brand-soft px-1.5 text-xs text-brand">{activeFilterCount}</span>}
              </button>
              {filterOpen && <><div className="fixed inset-0 z-30 bg-slate-900/20 md:hidden" aria-hidden="true" onClick={() => setFilterOpen(false)} /><div className="recruitment-filter-panel z-40 rounded-xl border border-line bg-white p-5 shadow-soft" role="dialog" aria-modal="true" aria-label="Filter recruitment">
                <div className="flex items-center justify-between gap-4"><h3 className="text-base font-semibold text-ink">Filter recruitment</h3><button type="button" onClick={() => setFilterOpen(false)} className="rounded-md p-1 text-muted hover:bg-slate-100 hover:text-ink" aria-label="Tutup filter"><X size={17} /></button></div>
                <div className="mt-5 grid gap-4">
                  <label className="grid gap-1.5 text-sm font-medium text-ink">Status recruitment<select value={draftStatusFilter} onChange={(event) => setDraftStatusFilter(event.target.value)} className="h-11 rounded-lg border border-line bg-white px-3 text-sm font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"><option value="all">Semua status</option><option value="open">Open</option><option value="upcoming">Upcoming</option><option value="closed">Closed</option><option value="unknown">Belum ditentukan</option></select></label>
                  <label className="grid gap-1.5 text-sm font-medium text-ink">Departemen<select value={draftDepartmentFilter} onChange={(event) => setDraftDepartmentFilter(event.target.value)} className="h-11 rounded-lg border border-line bg-white px-3 text-sm font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"><option value="all">Semua departemen</option>{departments.map((department) => <option key={department} value={department}>{department}</option>)}</select></label>
                  <label className="grid gap-1.5 text-sm font-medium text-ink">Urutkan berdasarkan<select value={draftSortBy} onChange={(event) => setDraftSortBy(event.target.value)} className="h-11 rounded-lg border border-line bg-white px-3 text-sm font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/10"><option value="newest">Recruitment terbaru</option><option value="deadline">Batas terdekat</option></select></label>
                </div>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4"><button type="button" onClick={() => { setDraftStatusFilter("all"); setDraftDepartmentFilter("all"); setDraftSortBy("newest"); }} className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover"><RotateCcw size={15} /> Reset filter</button><button type="button" onClick={applyFilters} className="inline-flex h-10 items-center rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-hover">Terapkan filter</button></div>
              </div></>}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
            <p><span className="font-semibold text-ink">{filteredRecruitments.length}</span> {filteredRecruitments.length === 1 ? "recruitment" : "recruitment"} ditemukan</p>
          </div>

          <div className="mt-4">
            {isLoading ? <LoadingGrid /> : visibleRecruitments.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {visibleRecruitments.map((item) => {
                  const itemId = item.id ?? item.title;
                  return <div key={itemId} className="min-w-0"><RecruitmentCard item={item} status={getStatus(item)} detailUrl={`/recruitment/${encodeURIComponent(itemId)}`} onShare={() => shareRecruitment(item)} shareLabel={shareFeedbackId === itemId ? "Tautan tersalin" : `Bagikan ${item.title}`} /></div>;
                })}
              </div>
            ) : (
              <div className="border border-dashed border-line bg-white px-6 py-12 text-center">
                <h3 className="text-lg font-semibold text-ink">Recruitment tidak ditemukan</h3>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">Coba ubah kata kunci atau filter yang digunakan untuk melihat recruitment lainnya.</p>
                {hasFilters && <button type="button" onClick={resetFilters} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:border-brand hover:text-brand"><RotateCcw size={15} /> Reset filter</button>}
              </div>
            )}
          </div>

          {!isLoading && totalPages > 1 && <div className="mt-8 flex items-center justify-center gap-3"><button type="button" disabled={page === 1} onClick={() => setPage((current) => current - 1)} className="min-h-10 rounded-lg border border-line px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40">Sebelumnya</button><span className="text-sm text-muted">Halaman {page} dari {totalPages}</span><button type="button" disabled={page === totalPages} onClick={() => setPage((current) => current + 1)} className="min-h-10 rounded-lg border border-line px-4 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40">Berikutnya</button></div>}
        </section>

        <PartnersCustomersSection />
      </main>
      <SiteFooter />
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);
