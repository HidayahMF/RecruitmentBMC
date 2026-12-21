import React from "react";
import { ArrowLeft, ChevronDown, ChevronUp, Mail, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logoWithText from "../../assets/logobmcbg1.png";

type Question = { question: string; answer: string };

const groups: { title: string; questions: Question[] }[] = [
  {
    title: "Akses dan pengisian biodata",
    questions: [
      { question: "Bagaimana cara mendapatkan link biodata?", answer: "Link biodata diberikan oleh Tim Human Capital melalui kanal komunikasi resmi yang digunakan dalam proses recruitment." },
      { question: "Bagaimana cara menggunakan QR Code?", answer: "Buka kamera ponsel, arahkan ke QR Code recruitment, lalu buka link yang muncul. Pastikan QR Code berasal dari Tim Human Capital BMC." },
      { question: "Apakah biodata bisa disimpan sebagai draft?", answer: "Ya. Simpan draft jika belum selesai, lalu lanjutkan menggunakan link pribadi yang diberikan kepada Anda." },
      { question: "Saya menerima lebih dari satu batch. Batch mana yang harus dipilih?", answer: "Pilih batch yang sesuai dengan informasi recruitment yang diberikan oleh Tim Human Capital. Jika masih ragu, hubungi kontak recruitment sebelum mengirim biodata." },
    ],
  },
  {
    title: "Perubahan dan keamanan data",
    questions: [
      { question: "Apakah biodata bisa diubah setelah dikirim?", answer: "Untuk sementara, biodata yang sudah dikirim belum dapat diubah. Jika ada kesalahan, hubungi Tim Human Capital untuk mendapatkan arahan." },
      { question: "Apa yang dilakukan jika link kedaluwarsa?", answer: "Hubungi Tim Human Capital dan minta link baru. Jangan membagikan link pribadi kepada orang lain." },
      { question: "Apakah kandidat lain bisa melihat data saya?", answer: "Tidak. Akses biodata kandidat dibatasi menggunakan link pribadi dan mekanisme verifikasi." },
      { question: "Bagaimana jika saya salah mengisi biodata?", answer: "Periksa seluruh data pada halaman review sebelum submit. Jika sudah terlanjur dikirim, hubungi Tim Human Capital untuk mendapatkan arahan." },
    ],
  },
  {
    title: "Kendala teknis",
    questions: [
      { question: "Apa yang dilakukan jika QR Code tidak bisa dipindai?", answer: "Pastikan kamera bersih, pencahayaan cukup, dan QR Code terlihat utuh. Jika tetap gagal, gunakan link dari Tim Human Capital atau hubungi kontak bantuan." },
      { question: "Halaman biodata tidak bisa dibuka. Apa yang harus saya lakukan?", answer: "Periksa koneksi internet dan coba buka kembali link menggunakan browser terbaru. Jika kendala berlanjut, simpan screenshot pesan error dan hubungi Tim Human Capital." },
      { question: "Siapa yang bisa dihubungi jika mengalami kendala?", answer: "Kontak layanan recruitment akan diisi oleh Tim Human Capital: [Nama tim] · [Email HC] · [Nomor WhatsApp/telepon] · [Jam layanan]." },
    ],
  },
];

function QuestionGroup({ title, questions }: { title: string; questions: Question[] }) {
  const [openQuestion, setOpenQuestion] = React.useState<number | null>(null);

  return (
    <section className="mb-10 last:mb-0">
      <h2 className="mb-4 text-xl font-semibold tracking-tight text-ink">{title}</h2>
      <div className="divide-y divide-line rounded-xl border border-line bg-white">
        {questions.map((item, index) => {
          const isOpen = openQuestion === index;
          return <div key={item.question}>
            <button className="flex w-full items-center justify-between gap-6 px-5 py-5 text-left text-sm font-semibold transition hover:text-brand" onClick={() => setOpenQuestion(isOpen ? null : index)} aria-expanded={isOpen}>
              <span>{item.question}</span>
              {isOpen ? <ChevronUp size={18} className="shrink-0" /> : <ChevronDown size={18} className="shrink-0" />}
            </button>
            {isOpen && <p className="px-5 pb-5 text-sm leading-7 text-muted">{item.answer}</p>}
          </div>;
        })}
      </div>
    </section>
  );
}

export function TanyaJawabPage() {
  return <div className="min-h-screen bg-canvas text-ink">
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[72px] max-w-[1280px] items-center justify-between px-5 lg:px-8">
        <a href="/" className="flex items-center" aria-label="BMC Recruitment home"><img src={logoWithText} alt="Braja Mukti Cakra" className="h-10 w-auto max-w-[205px] object-contain object-left" /></a>
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation"><a href="/#recruitment" className="px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-brand">Recruitment</a><a href="/#process" className="px-4 py-2 text-sm font-medium text-muted transition-colors hover:text-brand">Cara Pengisian</a><a href="/tanya-jawab" className="px-4 py-2 text-sm font-semibold text-brand">Tanya Jawab</a></nav>
        <Button asChild className="hidden md:inline-flex"><a href="/#recruitment">Apply Now</a></Button>
        <a href="/#recruitment" className="text-sm font-semibold text-brand md:hidden">Apply Now</a>
      </div>
    </header>

    <main>
      <section className="hero-pattern text-white"><div className="mx-auto max-w-[1280px] px-5 py-20 lg:px-8 lg:py-28"><a href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-blue-100 hover:text-white"><ArrowLeft size={16} /> Kembali ke halaman utama</a><p className="text-sm font-semibold uppercase tracking-[.2em] text-blue-100">BMC Recruitment</p><h1 className="editorial-title mt-4 max-w-3xl text-[clamp(2.5rem,6vw,4.5rem)]">Tanya Jawab</h1><p className="editorial-copy mt-6 text-blue-50">Temukan jawaban atas pertanyaan umum seputar link personal, pengisian, dan keamanan biodata recruitment BMC.</p></div></section>
      <section className="mx-auto grid max-w-[1280px] gap-12 px-5 py-16 lg:grid-cols-[.7fr_1.3fr] lg:px-8 lg:py-24"><div><p className="text-sm font-semibold uppercase tracking-[.18em] text-brand">Need help?</p><h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Kami bantu Anda memulai.</h2><p className="mt-4 leading-7 text-muted">Pilih pertanyaan yang sesuai untuk melihat jawabannya. Informasi kontak layanan recruitment akan diperbarui setelah dikonfirmasi oleh Tim Human Capital.</p></div><div>{groups.map((group) => <QuestionGroup key={group.title} {...group} />)}</div></section>
      <section className="border-y border-line bg-white"><div className="mx-auto flex max-w-[1280px] flex-col gap-8 px-5 py-14 lg:flex-row lg:items-center lg:justify-between lg:px-8"><div><h2 className="text-2xl font-bold tracking-tight">Masih memiliki pertanyaan?</h2><p className="mt-2 text-sm leading-7 text-muted">Hubungi Tim Human Capital melalui kontak recruitment resmi yang diberikan kepada Anda.</p></div><div className="flex flex-col gap-3 text-sm text-muted sm:flex-row"><span className="inline-flex items-center gap-2"><Mail size={16} className="text-brand" /> [Email HC]</span><span className="inline-flex items-center gap-2"><Phone size={16} className="text-brand" /> [Nomor layanan]</span></div></div></section>
    </main>

    <footer className="bg-brand text-white"><div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-5 py-8 text-sm sm:flex-row sm:items-center sm:justify-between lg:px-8"><div className="flex items-center gap-3"><img src={logoWithText} alt="Braja Mukti Cakra" className="h-10 w-auto max-w-[200px] object-contain object-left brightness-0 invert" /><span className="text-blue-100">BMC Recruitment</span></div><div className="flex gap-5 text-blue-100"><a href="https://bmc.co.id" target="_blank" rel="noreferrer" className="hover:text-white">Website BMC</a><a href="/" className="hover:text-white">Beranda</a></div></div><div className="border-t border-white/20"><div className="mx-auto max-w-[1280px] px-5 py-4 text-xs text-blue-100/80 lg:px-8">© 2026 PT Braja Mukti Cakra. Recruitment content is subject to confirmation by Human Capital.</div></div></footer>
  </div>;
}
