# BMC Recruitment Public Website — Design Specification

## 1. Tujuan

Website public ini adalah pintu masuk recruitment BMC dan pengalaman kandidat. Versi awal berfokus pada:

1. Memperkenalkan BMC sebagai perusahaan manufaktur.
2. Menampilkan informasi recruitment secara jelas.
3. Mengarahkan kandidat ke pengisian biodata melalui QR Code atau personal link.
4. Menyediakan pengalaman mobile-first yang cepat, ringan, dan mudah dipahami.

Website ini **bukan** dashboard HC dan tidak boleh menampilkan daftar kandidat atau data pelamar lain.

## 2. Referensi desain yang diadaptasi

### Indofood Career — struktur corporate recruitment

Halaman Indofood menempatkan navigasi utama, hero banner, pencarian/filter pekerjaan, featured jobs, About Us, vision & mission, values, company groups, testimonial/gallery, job fair, news, dan CTA di dalam satu perjalanan halaman. Pendekatan ini dipakai sebagai referensi struktur dan storytelling corporate.

Yang diambil untuk BMC:

- Single-page recruitment journey dengan anchor navigation.
- Hero visual yang kuat.
- Section pencarian peluang recruitment.
- Section profil, nilai, dan kehidupan kerja.
- CTA yang jelas menuju aplikasi.
- Footer corporate dengan tautan penting.

Yang tidak disalin:

- Logo, foto, copywriting, aset, atau identitas visual Indofood.
- Struktur backend atau data vacancy milik Indofood.

### Notion Careers — typography dan editorial rhythm

Notion Careers menggunakan headline yang kuat, paragraf pendek, whitespace luas, narasi nilai perusahaan, blok visual, benefits, dan open positions dengan filter. Halaman terasa editorial, manusiawi, dan tidak seperti admin template.

Yang diambil untuk BMC:

- Heading besar tetapi singkat.
- Paragraf dengan lebar baca terbatas.
- Ruang kosong sebagai bagian dari hierarki.
- Section values/benefits berbasis kartu sederhana.
- Filter pekerjaan yang fungsional, bukan dekoratif.
- Tipografi yang menjadi fokus utama.

Yang tidak disalin:

- Copy, ilustrasi, foto, logo, atau layout pixel-per-pixel Notion.

## 3. Konsep visual

**Modern Corporate Editorial** — corporate manufacturing yang terpercaya, dengan presentasi digital yang tenang dan modern.

Prinsip:

- 70% neutral white/slate, 20% light surface, 10% BMC blue accent.
- Foto/visual lingkungan kerja digunakan sebagai bukti, bukan dekorasi berlebihan.
- Tidak menggunakan gradient sebagai identitas utama.
- Border tipis dan shadow minimal.
- Motion halus, tidak mengganggu kandidat saat mengisi form.
- Mobile-first; semua CTA utama tetap mudah dijangkau ibu jari.

## 4. Design tokens

### Warna

| Token | HEX | Penggunaan |
| --- | --- | --- |
| `brand` | `#005BAA` | CTA, link aktif, aksen, fokus |
| `brand-hover` | `#004A8C` | Hover/pressed state |
| `brand-soft` | `#EAF3FC` | Badge, selected state, soft panel |
| `background` | `#F8FAFC` | Latar halaman |
| `surface` | `#FFFFFF` | Card, navbar, form |
| `border` | `#E2E8F0` | Divider, input, card outline |
| `foreground` | `#0F172A` | Heading dan body utama |
| `muted` | `#64748B` | Metadata dan deskripsi pendukung |
| `success` | `#15803D` | Status berhasil |
| `danger` | `#B91C1C` | Error/validasi |

### Typography

Font utama: **Inter**, fallback `ui-sans-serif, system-ui, sans-serif`. Ini menerapkan karakter typography Notion tanpa memakai font proprietary Notion secara langsung. Notion saat ini memuat `NotionInter` dan `DieGrotesk`; keduanya dijadikan referensi visual, bukan dependency project.

| Style | Desktop | Mobile | Weight |
| --- | ---: | ---: | ---: |
| Display | 64px / 1.05 | 40px / 1.08 | 700 |
| H1 | 48px / 1.1 | 32px / 1.15 | 700 |
| H2 | 36px / 1.15 | 28px / 1.2 | 650 |
| H3 | 24px / 1.25 | 22px / 1.3 | 600 |
| Body large | 18px / 1.65 | 16px / 1.6 | 400 |
| Body | 16px / 1.6 | 16px / 1.6 | 400 |
| Small | 14px / 1.45 | 14px / 1.45 | 500 |

### Layout

- Max content width: `1280px`.
- Reading width: `680px`.
- Navbar: `72px` desktop; compact mobile header.
- Section spacing: `96px` desktop, `56px` mobile.
- Card radius: `12px`.
- Button/input radius: `8px`.
- Focus ring: 2px brand with 2px offset.

## 5. Public content decisions

Konten public yang sudah dikonfirmasi:

- Brand: `BMC Recruitment`.
- Company: `PT Braja Mukti Cakra`.
- Recruitment site: `recruitment.bmc.co.id`.
- Company site: `https://bmc.co.id`.
- Main recruitment title: `BMC Recruitment 2027`.
- Candidate receives a personal link from HC and may select an available batch on the public site.
- Main CTA label: `Apply Now`.
- Public language: Indonesian and English where useful.
- Tone: professional but friendly.
- Candidate may save a draft; after submit, editing is disabled for now.
- Documents are not collected on this public site; document upload belongs to the internal/offline flow.

Konten yang masih menjadi editable placeholder:

- Batch position, location, dates, deadline, status, and description.
- HC service team, email, phone/WhatsApp, and service hours.
- General candidate requirements.
- Retention period and final privacy consent copy.
- Official recruitment photography.

Company snapshot sourced from the public BMC site:

- BMC is a precision component manufacturer serving automotive OEM and Replacement Market customers.
- BMC also serves Heavy Equipment, Agribusiness, and General Machining industries.
- BMC states more than 25 years of experience, with focus on consistent quality, competitive pricing, and on-time delivery.
- Public office contact shown on the BMC site: Jl. Desa Harapan Kita No. 4, Harapan Jaya, Bekasi Utara, Jawa Barat, Indonesia; `marketing@bmc.co.id`; `(62-21) 8871836`.

## 6. Information architecture

```text
/
├── Hero
├── Recruitment search / featured opportunities
├── About BMC
├── Values & culture
├── Life at BMC / benefits
├── Recruitment process
├── FAQ / contact
├── Final CTA
└── Footer

/apply/:token
├── Token verification
├── Biodata multi-step form
├── Review
├── Submit
└── Confirmation
```

### Navbar

- BMC logo/wordmark.
- `About BMC` anchor.
- `Opportunities` anchor.
- `Life at BMC` anchor.
- `How to Apply` anchor.
- Primary CTA: `Apply Now`.

Pada mobile, menu menjadi drawer/sheet dan CTA tetap terlihat.

### Hero

Headline yang singkat, bukan paragraf panjang. Contoh dummy:

> Build what moves tomorrow.

Subheadline menjelaskan BMC dan tujuan halaman. CTA utama menuju peluang/pengisian biodata; CTA sekunder menuju About BMC.

Visual hero harus memakai foto resmi BMC setelah tersedia. Untuk skeleton development digunakan panel visual netral; jangan memakai asset pihak ketiga sebagai asset produksi tanpa lisensi.

### Opportunities

Gunakan search field dan filter sederhana:

- Kata kunci/posisi.
- Lokasi.
- Batch recruitment.
- Status pendaftaran.

Job card menampilkan posisi, batch, lokasi, deadline, dan CTA. Detail sensitif kandidat tidak pernah ditampilkan.

### About, values, life at BMC

Section berbasis narasi pendek dan grid card sederhana. Isi final menunggu materi resmi HC/Corporate Communication.

### Candidate application

Flow dibuat mobile-first dan tidak bercampur dengan landing page:

1. Token/QR access.
2. Verifikasi.
3. Form multi-step.
4. Save draft.
5. Review.
6. Consent dan submit.
7. Confirmation.

## 7. UI component inventory

- `Button`: primary, secondary, ghost, link.
- `Badge`: batch/status.
- `Input` dan `Select` dengan label selalu terlihat.
- `SearchBar`.
- `OpportunityCard`.
- `SectionHeading`.
- `ValueCard`.
- `Accordion` untuk FAQ.
- `Progress` untuk biodata.
- `Toast` untuk feedback.
- `Skeleton` untuk loading.

Semua komponen harus memiliki keyboard state, focus state, error state, dan mobile state.

## 8. Accessibility dan content rules

- Kontras teks normal minimal WCAG AA.
- Jangan memakai warna sebagai satu-satunya penanda status.
- Semua gambar memiliki alt text.
- Heading mengikuti urutan semantik.
- Form menggunakan label, helper text, dan error message yang terhubung.
- Hindari lorem ipsum pada halaman yang dipresentasikan ke stakeholder.
- Copy final, logo, foto, benefit, dan informasi lowongan harus disahkan BMC.

## 9. Responsive behavior

| Area | Desktop | Mobile |
| --- | --- | --- |
| Navbar | Full links + CTA | Menu sheet + CTA |
| Hero | Two-column visual/text | Single column |
| Opportunity list | Grid/list with filters | Stacked cards, filter sheet |
| Values | 3–4 columns | 1 column |
| Form | Centered card, progress side/top | Full-width step form |
| Footer | Multi-column | Stacked accordion/columns |

## 10. Security boundary

Public frontend hanya berkomunikasi dengan public API. Frontend tidak boleh memegang SQL credential. API public menggunakan database account khusus dan permission minimum; dashboard internal memakai API/account yang berbeda. Cloudflare Tunnel hanya diarahkan ke public frontend/API, bukan Portainer, SQL Server, atau internal dashboard.

## 11. Definition of done untuk design phase

- Landing page dapat dipreview di mobile dan desktop.
- Design tokens terpusat.
- CTA dan anchor navigation berfungsi.
- Loading, empty, error, dan focus states tersedia.
- Copy dummy diberi penanda dan mudah diganti.
- Tidak ada asset/brand pihak lain yang dicopy.
- Kandidat dapat diarahkan ke `/apply/:token` tanpa membuka data kandidat lain.
