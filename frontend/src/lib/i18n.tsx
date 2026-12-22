import React from "react";

export type Language = "id" | "en";

const translations: Record<Language, Record<string, string>> = {
  id: {
    recruitment: "Recruitment",
    faq: "Tanya Jawab",
    howToFill: "Cara Pengisian",
    applyNow: "Apply Now",
    closeMenu: "Tutup menu",
    openMenu: "Buka menu",
    language: "Bahasa",
    homeLabel: "BMC Recruitment home",
    recruitmentYear: "BMC Recruitment 2027",
    heroTitle: "Bangun masa depan di industri manufaktur presisi.",
    heroDescription: "Temukan kesempatan untuk bertumbuh, berinovasi, dan berkontribusi bersama PT Braja Mukti Cakra.",
    facilityAlt: "Fasilitas manufaktur BMC",
    openRecruitment: "OPEN RECRUITMENT",
    careerHeading: "Temukan peluang karier Anda.",
    careerDescription: "Jelajahi peluang karier yang tersedia dan temukan posisi yang sesuai dengan potensi serta keahlian Anda.",
    searchRecruitment: "Cari recruitment",
    searchPlaceholder: "Cari posisi atau recruitment...",
    filter: "Filter",
    filterRecruitment: "Filter recruitment",
    statusRecruitment: "Status recruitment",
    department: "Departemen",
    sortBy: "Urutkan berdasarkan",
    allStatuses: "Semua status",
    allDepartments: "Semua departemen",
    newestRecruitment: "Recruitment terbaru",
    nearestDeadline: "Batas terdekat",
    resetFilter: "Reset filter",
    applyFilter: "Terapkan filter",
    closeFilter: "Tutup filter",
    open: "Open",
    upcoming: "Upcoming",
    closed: "Closed",
    unknownStatus: "Status belum ditentukan",
    unknownPosition: "Belum ditentukan",
    unknownDate: "Belum dijadwalkan",
    recruitmentFound: "recruitment ditemukan",
    recruitmentNotFound: "Recruitment tidak ditemukan",
    noRecruitmentHint: "Coba ubah kata kunci atau filter yang digunakan untuk melihat recruitment lainnya.",
    previous: "Sebelumnya",
    next: "Berikutnya",
    page: "Halaman",
    detail: "Lihat Detail",
    share: "Bagikan",
    shareCopied: "Tautan tersalin",
    position: "Posisi",
    location: "Lokasi",
    recruitmentDate: "Tanggal recruitment",
    applicationDeadline: "Batas pengisian",
    applicationNotOpen: "Pendaftaran belum dibuka.",
    applicationClosed: "Pendaftaran telah ditutup.",
    partners: "OUR PARTNERS",
    strongerTogether: "Stronger Together.",
    partnersDescription: "Building the future of automotive manufacturing.",
    partnersCustomers: "Mitra & pelanggan",
    partnershipCategories: "Kategori kerja sama",
    marketCoverage: "Cakupan pasar",
    office: "Office",
    contact: "Contact",
    precisionValue: "The Precision Value",
    copyright: "© 2026 PT Braja Mukti Cakra. All rights reserved.",
    back: "Kembali",
    backHome: "Kembali ke halaman utama",
    backRecruitment: "Kembali ke recruitment",
    recruitmentNotAvailable: "Detail recruitment yang Anda cari tidak tersedia.",
    jobDescription: "Deskripsi Pekerjaan",
    jobDescriptionUnavailable: "Detail deskripsi pekerjaan belum tersedia.",
    requirements: "Persyaratan",
    requirementsDescription: "Informasi persyaratan akan disampaikan oleh Tim Human Capital BMC pada proses recruitment.",
    aboutCompany: "Tentang Perusahaan",
    companyDescription: "PT Braja Mukti Cakra merupakan perusahaan manufaktur komponen presisi untuk kebutuhan otomotif, heavy equipment, agribisnis, dan general machining.",
    officeAddress: "Alamat Kantor",
    industry: "Industri",
    industryValue: "Manufaktur komponen presisi",
    website: "Website",
    companyContact: "Kontak perusahaan",
    needHelp: "Need help?",
    helpHeading: "Kami bantu Anda memulai.",
    helpDescription: "Pilih pertanyaan yang sesuai untuk melihat jawabannya. Informasi kontak layanan recruitment akan diperbarui setelah dikonfirmasi oleh Tim Human Capital.",
    questionPageTitle: "Tanya Jawab",
    questionPageDescription: "Temukan jawaban atas pertanyaan umum seputar link personal, pengisian, dan keamanan biodata recruitment BMC.",
    stillQuestions: "Masih memiliki pertanyaan?",
    stillQuestionsDescription: "Hubungi Tim Human Capital melalui kontak recruitment resmi yang diberikan kepada Anda.",
    accessGroup: "Akses dan pengisian biodata",
    securityGroup: "Perubahan dan keamanan data",
    technicalGroup: "Kendala teknis",
    qLink: "Bagaimana cara mendapatkan link biodata?",
    aLink: "Link biodata diberikan oleh Tim Human Capital melalui kanal komunikasi resmi yang digunakan dalam proses recruitment.",
    qQr: "Bagaimana cara menggunakan QR Code?",
    aQr: "Buka kamera ponsel, arahkan ke QR Code recruitment, lalu buka link yang muncul. Pastikan QR Code berasal dari Tim Human Capital BMC.",
    qDraft: "Apakah biodata bisa disimpan sebagai draft?",
    aDraft: "Ya. Simpan draft jika belum selesai, lalu lanjutkan menggunakan link pribadi yang diberikan kepada Anda.",
    qBatch: "Saya menerima lebih dari satu batch. Batch mana yang harus dipilih?",
    aBatch: "Pilih batch yang sesuai dengan informasi recruitment yang diberikan oleh Tim Human Capital. Jika masih ragu, hubungi kontak recruitment sebelum mengirim biodata.",
    qEdit: "Apakah biodata bisa diubah setelah dikirim?",
    aEdit: "Untuk sementara, biodata yang sudah dikirim belum dapat diubah. Jika ada kesalahan, hubungi Tim Human Capital untuk mendapatkan arahan.",
    qExpired: "Apa yang dilakukan jika link kedaluwarsa?",
    aExpired: "Hubungi Tim Human Capital dan minta link baru. Jangan membagikan link pribadi kepada orang lain.",
    qPrivacy: "Apakah kandidat lain bisa melihat data saya?",
    aPrivacy: "Tidak. Akses biodata kandidat dibatasi menggunakan link pribadi dan mekanisme verifikasi.",
    qMistake: "Bagaimana jika saya salah mengisi biodata?",
    aMistake: "Periksa seluruh data pada halaman review sebelum submit. Jika sudah terlanjur dikirim, hubungi Tim Human Capital untuk mendapatkan arahan.",
    qScan: "Apa yang dilakukan jika QR Code tidak bisa dipindai?",
    aScan: "Pastikan kamera bersih, pencahayaan cukup, dan QR Code terlihat utuh. Jika tetap gagal, gunakan link dari Tim Human Capital atau hubungi kontak bantuan.",
    qPage: "Halaman biodata tidak bisa dibuka. Apa yang harus saya lakukan?",
    aPage: "Periksa koneksi internet dan coba buka kembali link menggunakan browser terbaru. Jika kendala berlanjut, simpan screenshot pesan error dan hubungi Tim Human Capital.",
    qContact: "Siapa yang bisa dihubungi jika mengalami kendala?",
    aContact: "Kontak layanan recruitment akan diisi oleh Tim Human Capital: [Nama tim] · [Email HC] · [Nomor WhatsApp/telepon] · [Jam layanan].",
  },
  en: {
    recruitment: "Recruitment",
    faq: "FAQ",
    howToFill: "How to Apply",
    applyNow: "Apply Now",
    closeMenu: "Close menu",
    openMenu: "Open menu",
    language: "Language",
    homeLabel: "BMC Recruitment home",
    recruitmentYear: "BMC Recruitment 2027",
    heroTitle: "Build the future of precision manufacturing.",
    heroDescription: "Discover opportunities to grow, innovate, and contribute with PT Braja Mukti Cakra.",
    facilityAlt: "BMC manufacturing facility",
    openRecruitment: "OPEN RECRUITMENT",
    careerHeading: "Discover your career opportunity.",
    careerDescription: "Explore available career opportunities and find a position that matches your potential and expertise.",
    searchRecruitment: "Search recruitment",
    searchPlaceholder: "Search position or recruitment...",
    filter: "Filter",
    filterRecruitment: "Recruitment filters",
    statusRecruitment: "Recruitment status",
    department: "Department",
    sortBy: "Sort by",
    allStatuses: "All statuses",
    allDepartments: "All departments",
    newestRecruitment: "Newest recruitment",
    nearestDeadline: "Nearest deadline",
    resetFilter: "Reset filters",
    applyFilter: "Apply filters",
    closeFilter: "Close filters",
    open: "Open",
    upcoming: "Upcoming",
    closed: "Closed",
    unknownStatus: "Status not specified",
    unknownPosition: "Not specified",
    unknownDate: "Not scheduled",
    recruitmentFound: "recruitment found",
    recruitmentNotFound: "No recruitment found",
    noRecruitmentHint: "Try changing the keyword or filters to find other recruitment opportunities.",
    previous: "Previous",
    next: "Next",
    page: "Page",
    detail: "View Details",
    share: "Share",
    shareCopied: "Link copied",
    position: "Position",
    location: "Location",
    recruitmentDate: "Recruitment date",
    applicationDeadline: "Application deadline",
    applicationNotOpen: "Applications are not open yet.",
    applicationClosed: "Applications are closed.",
    partners: "OUR PARTNERS",
    strongerTogether: "Stronger Together.",
    partnersDescription: "Building the future of automotive manufacturing.",
    partnersCustomers: "Partners & customers",
    partnershipCategories: "Partnership categories",
    marketCoverage: "Market coverage",
    office: "Office",
    contact: "Contact",
    precisionValue: "The Precision Value",
    copyright: "© 2026 PT Braja Mukti Cakra. All rights reserved.",
    back: "Back",
    backHome: "Back to home",
    backRecruitment: "Back to recruitment",
    recruitmentNotAvailable: "The recruitment details you requested are not available.",
    jobDescription: "Job Description",
    jobDescriptionUnavailable: "Job description details are not available yet.",
    requirements: "Requirements",
    requirementsDescription: "Requirement details will be provided by the BMC Human Capital team during the recruitment process.",
    aboutCompany: "About the Company",
    companyDescription: "PT Braja Mukti Cakra is a precision component manufacturing company serving automotive, heavy equipment, agribusiness, and general machining needs.",
    officeAddress: "Office Address",
    industry: "Industry",
    industryValue: "Precision component manufacturing",
    website: "Website",
    companyContact: "Company contact",
    needHelp: "Need help?",
    helpHeading: "We are here to help you get started.",
    helpDescription: "Choose a question to view its answer. Recruitment service contact information will be updated after confirmation by the Human Capital team.",
    questionPageTitle: "FAQ",
    questionPageDescription: "Find answers to common questions about personal links, form completion, and recruitment biodata security at BMC.",
    stillQuestions: "Still have questions?",
    stillQuestionsDescription: "Contact the Human Capital team through the official recruitment contact provided to you.",
    accessGroup: "Biodata access and completion",
    securityGroup: "Data changes and security",
    technicalGroup: "Technical issues",
    qLink: "How do I get the biodata link?",
    aLink: "The biodata link is provided by the Human Capital team through the official communication channel used during recruitment.",
    qQr: "How do I use the QR Code?",
    aQr: "Open your phone camera, point it at the recruitment QR Code, and open the link that appears. Make sure the QR Code comes from the BMC Human Capital team.",
    qDraft: "Can I save my biodata as a draft?",
    aDraft: "Yes. Save a draft if you are not finished, then continue using the personal link provided to you.",
    qBatch: "I received more than one batch. Which batch should I choose?",
    aBatch: "Choose the batch that matches the recruitment information provided by the Human Capital team. If you are unsure, contact recruitment before submitting your biodata.",
    qEdit: "Can I change my biodata after submitting it?",
    aEdit: "For now, submitted biodata cannot be changed. If there is an error, contact the Human Capital team for guidance.",
    qExpired: "What should I do if the link expires?",
    aExpired: "Contact the Human Capital team and request a new link. Do not share your personal link with anyone else.",
    qPrivacy: "Can other candidates see my data?",
    aPrivacy: "No. Candidate biodata access is restricted using personal links and verification mechanisms.",
    qMistake: "What if I entered incorrect biodata?",
    aMistake: "Review all data on the review page before submitting. If it has already been submitted, contact the Human Capital team for guidance.",
    qScan: "What should I do if the QR Code cannot be scanned?",
    aScan: "Make sure the camera is clean, the lighting is sufficient, and the QR Code is fully visible. If it still fails, use the link from the Human Capital team or contact support.",
    qPage: "The biodata page will not open. What should I do?",
    aPage: "Check your internet connection and try opening the link again in a modern browser. If the issue continues, save a screenshot of the error and contact the Human Capital team.",
    qContact: "Who can I contact if I have an issue?",
    aContact: "Recruitment service contacts will be provided by the Human Capital team: [Team name] · [HC email] · [WhatsApp/phone number] · [Service hours].",
  },
};

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = React.createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = React.useState<Language>(() => {
    if (typeof window === "undefined") return "id";
    return window.localStorage.getItem("bmc-language") === "en" ? "en" : "id";
  });

  const setLanguage = (nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem("bmc-language", nextLanguage);
  };

  React.useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const value = React.useMemo(() => ({
    language,
    setLanguage,
    t: (key: string) => translations[language][key] ?? key,
  }), [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = React.useContext(LanguageContext);
  if (!context) throw new Error("useLanguage must be used inside LanguageProvider");
  return context;
}

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className="inline-flex items-center rounded-lg border border-line bg-white p-1" role="group" aria-label={t("language")}>
      {(["id", "en"] as Language[]).map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLanguage(option)}
          aria-pressed={language === option}
          className={`min-h-9 min-w-10 rounded-md px-2.5 text-sm font-bold uppercase transition-colors ${language === option ? "bg-brand text-white" : "text-muted hover:text-brand"}`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
