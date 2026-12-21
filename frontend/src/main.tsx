import React from "react";
import ReactDOM from "react-dom/client";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { TanyaJawabPage } from "@/pages/TanyaJawabPage";
import logoWithText from "../assets/logobmcbg1.png";
import logoMark from "../assets/logobmcnotext.png";
import heroRobot from "../assets/bmc1.png";
import companyBuilding from "../assets/bmc2company.png";
import qualityMeasurement from "../assets/bmc3.png";
import productionLine from "../assets/AxleAssyLine1.png";
import assemblyLine from "../assets/BRAKEASSYLINE.png";
import "./index.css";

const recruitment = {
  title: "BMC Recruitment 2027",
  position: "[Isi posisi]",
  location: "[Isi lokasi]",
  recruitmentDate: "[Isi tanggal recruitment]",
  applicationPeriod: "[Isi periode pengisian]",
  deadline: "[Isi batas akhir pengisian]",
  status: "[Isi status]",
  description: "[Isi deskripsi singkat recruitment]",
};

const processSteps = [
  "Dapatkan link atau scan QR Code.",
  "Lakukan verifikasi kandidat.",
  "Isi biodata secara bertahap.",
  "Simpan draft jika belum selesai.",
  "Periksa kembali data.",
  "Setujui pernyataan kebenaran data.",
  "Kirim biodata.",
];

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const faviconReady = React.useRef(false);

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

  const closeMenu = () => setMenuOpen(false);
  const navItems = [["Recruitment", "#recruitment"], ["Cara Pengisian", "#process"], ["Tanya Jawab", "/tanya-jawab"]];
  const searchable = `${recruitment.title} ${recruitment.position} ${recruitment.location}`.toLowerCase();
  const showRecruitment = searchable.includes(query.toLowerCase());

  if (window.location.pathname === "/tanya-jawab") return <TanyaJawabPage />;

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur">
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
        <section className="hero-pattern overflow-hidden text-white">
          <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-20 sm:py-28 lg:grid-cols-[1.1fr_.9fr] lg:items-center lg:px-8 lg:py-32">
            <div>
              <p className="mb-6 text-sm font-semibold uppercase tracking-[.2em] text-blue-100">{recruitment.title}</p>
              <h1 className="editorial-title display-balance max-w-3xl text-[clamp(2.75rem,7vw,5rem)]">Bangun masa depan di industri manufaktur presisi.</h1>
              <p className="editorial-copy mt-7 text-blue-50">Temukan kesempatan untuk bertumbuh, berinovasi, dan berkontribusi bersama PT Braja Mukti Cakra.</p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg" className="bg-white text-brand hover:bg-blue-50"><a href="#recruitment">Apply Now <ArrowRight size={18} /></a></Button><Button asChild size="lg" variant="outline" className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"><a href="#process">Cara Pengisian</a></Button></div>
            </div>
            <div className="relative min-h-[300px] overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-2 shadow-2xl shadow-blue-950/20"><img src={heroRobot} alt="Robot otomasi di fasilitas manufaktur BMC" className="absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)] rounded-xl object-cover" /><div className="absolute inset-2 rounded-xl bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" /><div className="relative flex min-h-[300px] flex-col justify-between p-6"><div className="flex items-center justify-between"><span className="text-xs font-semibold uppercase tracking-[.18em] text-blue-100">The Precision Value</span><span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_0_4px_rgba(167,243,208,.2)]" /></div><div><p className="max-w-sm text-3xl font-semibold leading-tight text-white">Your next chapter starts here.</p><p className="mt-4 max-w-sm text-sm leading-6 text-blue-50">BMC melayani kebutuhan komponen presisi untuk berbagai industri dengan fokus pada kualitas dan ketepatan waktu.</p></div><div className="flex items-center gap-2 text-sm font-medium text-blue-50"><span className="h-px w-10 bg-blue-200/70" /> Bekasi, Indonesia</div></div></div>
          </div>
        </section>

        <section id="recruitment" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-20 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-brand">Open recruitment</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Pilih recruitment yang sesuai.</h2><p className="mt-4 max-w-reading text-muted">Jika Anda menerima link personal dari Tim Human Capital, buka link tersebut untuk memulai pengisian biodata. Jika tersedia lebih dari satu batch recruitment, pilih batch sesuai informasi yang diberikan kepada Anda.</p></div><a href="#process" className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:text-brand-hover">Cara melamar <ArrowRight size={16} /></a></div>
          <div className="mt-10 flex flex-col gap-4 rounded-xl border border-line bg-white p-3 sm:flex-row"><div className="flex flex-1 items-center gap-3 px-3"><Search size={18} className="text-muted" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari batch atau posisi..." className="h-11 w-full bg-transparent text-sm outline-none placeholder:text-slate-400" aria-label="Cari batch atau posisi" /></div><div className="hidden h-8 w-px bg-line sm:block" /><button className="flex items-center justify-between gap-6 rounded-lg border border-line px-4 py-2 text-sm font-medium text-muted hover:border-brand hover:text-brand">Semua status <ChevronDown size={16} /></button></div>
          {showRecruitment ? <Card className="group mt-6 border-brand/20 bg-white transition hover:shadow-soft"><CardContent><div className="flex flex-col justify-between gap-6 md:flex-row md:items-start"><div><span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-semibold text-brand">{recruitment.status}</span><h3 className="mt-6 text-2xl font-semibold">{recruitment.title}</h3><p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{recruitment.description}</p></div><Button asChild className="shrink-0"><a href="#apply">Apply Now <ArrowRight size={16} /></a></Button></div><div className="mt-8 grid gap-4 border-t border-line pt-5 text-sm sm:grid-cols-2 lg:grid-cols-4"><div><p className="text-xs text-muted">Posisi</p><p className="mt-1 font-medium">{recruitment.position}</p></div><div><p className="text-xs text-muted">Lokasi</p><p className="mt-1 font-medium">{recruitment.location}</p></div><div><p className="text-xs text-muted">Tanggal recruitment</p><p className="mt-1 font-medium">{recruitment.recruitmentDate}</p></div><div><p className="text-xs text-muted">Batas pengisian</p><p className="mt-1 font-medium">{recruitment.deadline}</p></div></div></CardContent></Card> : <p className="mt-8 rounded-xl border border-dashed border-line bg-white p-8 text-center text-sm text-muted">Batch yang dicari belum ditemukan.</p>}
        </section>

        <section className="border-y border-line bg-white"><div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:items-center lg:px-8 lg:py-24"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-brand">BMC at a glance</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Precision that moves industries.</h2><img src={companyBuilding} alt="Fasilitas PT Braja Mukti Cakra" className="mt-8 aspect-[4/3] w-full rounded-xl object-cover" /></div><div className="max-w-reading"><p className="text-xl leading-9 text-ink">PT Braja Mukti Cakra (BMC) adalah perusahaan manufaktur komponen presisi yang melayani automotive OEM dan Replacement Market.</p><p className="mt-6 leading-8 text-muted">BMC juga melayani industri Heavy Equipment, Agribusiness, dan General Machining. Dengan pengalaman lebih dari 25 tahun, BMC berkomitmen memberikan kualitas yang konsisten, harga yang kompetitif, dan pengiriman tepat waktu untuk pasar domestik maupun global.</p><a href="https://bmc.co.id" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-brand">Kunjungi website utama BMC <ArrowRight size={16} /></a></div></div></section>

        <section className="mx-auto max-w-[1280px] px-5 py-20 lg:px-8 lg:py-28"><div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-brand">Inside BMC</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Tempat kerja untuk terus berkembang.</h2></div><p className="max-w-md text-sm leading-7 text-muted">Kenali lingkungan manufaktur, proses produksi, dan budaya presisi yang menjadi bagian dari perjalanan karier di BMC.</p></div><div className="mt-10 grid gap-4 md:grid-cols-[1.15fr_.85fr]"><div className="group relative min-h-[360px] overflow-hidden rounded-xl"><img src={productionLine} alt="Production line BMC" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" /><p className="absolute bottom-6 left-6 text-lg font-semibold text-white">Production excellence</p></div><div className="grid gap-4 sm:grid-cols-2 md:grid-cols-1"><div className="group relative min-h-[172px] overflow-hidden rounded-xl"><img src={qualityMeasurement} alt="Quality measurement process BMC" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" /><p className="absolute bottom-5 left-5 text-base font-semibold text-white">Quality and precision</p></div><div className="group relative min-h-[172px] overflow-hidden rounded-xl"><img src={assemblyLine} alt="Assembly line BMC" className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" /><p className="absolute bottom-5 left-5 text-base font-semibold text-white">Collaboration on the line</p></div></div></div></section>

        <section id="process" className="mx-auto max-w-[1280px] scroll-mt-24 px-5 py-20 lg:px-8 lg:py-28"><div className="max-w-reading"><p className="text-sm font-semibold uppercase tracking-[.18em] text-brand">How to apply</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Cara pengisian biodata.</h2><p className="mt-4 leading-7 text-muted">Gunakan link personal dari Tim Human Capital. QR Code hanya digunakan jika dibagikan dalam kegiatan recruitment resmi.</p></div><div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">{processSteps.map((step, index) => <Card key={step} className="bg-white"><CardContent><span className="text-sm font-semibold text-brand">{String(index + 1).padStart(2, "0")}</span><p className="mt-8 text-base font-medium leading-7">{step}</p></CardContent></Card>)}</div></section>

        <section id="apply" className="scroll-mt-24 border-y border-brand/10 bg-brand-soft"><div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-8 px-5 py-16 text-ink sm:flex-row sm:items-center lg:px-8"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-brand">Ready to apply?</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Sudah menerima link dari HC?</h2><p className="mt-3 max-w-xl leading-7 text-muted">Buka link personal yang diberikan Tim Human Capital untuk memulai pengisian biodata Anda.</p></div><Button asChild size="lg" className="shrink-0"><a href="#recruitment">Apply Now <ArrowRight size={18} /></a></Button></div></section>
      </main>

      <footer className="bg-brand text-white"><div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-12 sm:grid-cols-2 lg:grid-cols-[1.1fr_.9fr_.9fr] lg:px-8"><div><div className="inline-flex"><img src={logoWithText} alt="Braja Mukti Cakra" className="h-11 w-auto max-w-[220px] object-contain object-left brightness-0 invert" /></div><p className="mt-5 max-w-sm text-sm leading-7 text-blue-100">BMC Recruitment — portal informasi dan pengisian biodata kandidat PT Braja Mukti Cakra.</p></div><div><p className="text-sm font-semibold">Contact BMC</p><div className="mt-4 grid gap-3 text-sm leading-6 text-blue-100"><p>Jl. Desa Harapan Kita No. 4,<br />Harapan Jaya, Bekasi Utara,<br />Jawa Barat, Indonesia</p><a href="mailto:marketing@bmc.co.id" className="hover:text-white">marketing@bmc.co.id</a><a href="tel:+62218871836" className="hover:text-white">(62-21) 8871836</a></div></div><div><p className="text-sm font-semibold">Important</p><div className="mt-4 grid gap-3 text-sm text-blue-100"><a href="https://bmc.co.id" target="_blank" rel="noreferrer" className="hover:text-white">Website utama BMC</a><a href="https://www.instagram.com/ptbrajamukticakra/" target="_blank" rel="noreferrer" className="hover:text-white">Instagram BMC</a><a href="https://id.linkedin.com/company/braja-mukti-cakra-pt" target="_blank" rel="noreferrer" className="hover:text-white">LinkedIn BMC</a><a href="#faq" className="hover:text-white">Privacy Policy</a><a href="#top" className="hover:text-white">Terms of Use</a></div></div></div><div className="border-t border-white/20"><div className="mx-auto max-w-[1280px] px-5 py-5 text-xs text-blue-100/80 lg:px-8">© 2026 PT Braja Mukti Cakra. Recruitment content is subject to confirmation by Human Capital.</div></div></footer>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<React.StrictMode><App /></React.StrictMode>);
