# BMC Recruitment

Fondasi awal **Public Recruitment Website** PT Braja Mukti Cakra. Project ini mengikuti arah desain:

- Struktur corporate recruitment dari Indofood Career.
- Typography, whitespace, dan editorial rhythm yang terinspirasi dari Notion Careers.
- Identitas warna BMC: biru `#005BAA`, latar `#F8FAFC`, surface putih.

## Struktur project

```text
.
├── docs/
│   └── design.md
├── frontend/            # React + TypeScript + Vite + Tailwind + shadcn-style components
├── backend/             # Node.js + Express public API
├── deploy/
│   ├── docker-compose.yml
│   └── cloudflared-config.example.yml
└── .env.example
```

## Stack

| Komponen | Teknologi |
| --- | --- |
| Backend | Node.js 22 LTS / JavaScript ES Modules |
| API framework | Express.js |
| Frontend | React + TypeScript + Vite |
| Styling | Tailwind CSS |
| UI component | shadcn/ui pattern + Radix primitives |
| Database | Microsoft SQL Server di Server 27 |
| Container | Docker |
| Container management | Portainer |
| Public access | Cloudflare Tunnel |
| Internal access | LAN BMC / FortiClient VPN |

## Menjalankan frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend tersedia di `http://localhost:5173`.

Saat menjalankan frontend dan API secara terpisah pada development, jalankan API di `http://localhost:8080` terlebih dahulu. Vite meneruskan request `/api/*` ke API tersebut melalui proxy development. Target dapat diubah dengan `VITE_API_PROXY_TARGET`, misalnya `VITE_API_PROXY_TARGET=http://127.0.0.1:8080 npm run dev`. Setelah mengubah `vite.config.ts` atau environment proxy, restart proses Vite.

### Human Capital Dashboard

Fondasi dashboard internal tersedia di `http://localhost:5173/hc`, terpisah dari website recruitment publik.

UI yang sudah disiapkan:

- Login HC menggunakan NIP dan tanggal lahir sebagai password `DDMMYY` atau `DD/MM/YY`; akses dibatasi pada `hris_employee.depart_id = '0300'`.
- Layout dashboard responsif dengan sidebar, header, navigasi aktif, informasi sesi, dan tombol logout.
- Overview: ringkasan recruitment, pelamar, biodata, draft, belum mulai, dan batch terbaru.
- Recruitment: tabel, pencarian/filter, pagination placeholder, form, validasi dasar, dan state kosong.
- Batches: tabel, form batch, status, periode, kandidat, dan tempat integrasi QR/personal link.
- Candidates: tabel/filter placeholder, status `Not Started`, `Draft`, `Submitted`, dan `Needs Completion`.
- QR & Personal Links: pemilihan batch/kandidat dan state disabled sampai token backend tersedia.
- Users & Roles: role `Admin HC` dan `Viewer HC` sebagai kontrak UI; pengelolaan user belum aktif.
- Audit Log: state kosong yang jujur sampai backend mencatat aktivitas.

Autentikasi HC sekarang memiliki endpoint login, pemeriksaan session, dan logout. Backend menggunakan signed `HttpOnly` cookie; token/session tidak disimpan di `localStorage`. Nama kolom NIP dan tanggal lahir harus dikonfirmasi melalui environment karena schema `hris_employee` tidak terdokumentasi di repository. Service API terpusat berada di `frontend/src/hc/services/hcApi.ts` dengan kontrak:

- `POST /api/v1/hc/auth/login` — aktif jika DB dan konfigurasi HRIS tersedia
- `GET /api/v1/hc/auth/me` — aktif untuk pemeriksaan session
- `POST /api/v1/hc/auth/logout` — aktif
- `GET /api/v1/hc/users` — `501` sampai schema user HC disetujui; tetap dilindungi authentication

Konfigurasi backend yang perlu diisi pada `backend/.env`:

- `HRIS_HC_DEPARTMENT_ID=0300`
- `HRIS_NIP_COLUMN=<nama kolom NIP pada hris_employee>`
- `HRIS_BIRTH_DATE_COLUMN=<nama kolom tanggal lahir pada hris_employee>`
- `HRIS_NAME_COLUMN=<opsional, nama kolom nama pegawai>`
- `HC_SESSION_SECRET=<secret acak deployment>`

Login sengaja mengembalikan status konfigurasi belum lengkap jika nama kolom tanggal lahir atau secret session belum diisi; aplikasi tidak menebak nama kolom dan tidak menerima kredensial palsu. Role Admin HC ditentukan oleh `HC_ADMIN_NIPS`, sedangkan pegawai HC lain mendapat Viewer HC. Pembatasan Admin HC juga ditegakkan di backend.

Sebelum dashboard diaktifkan untuk penggunaan internal, HC/IT perlu mengonfirmasi schema recruitment, batch, kandidat, field biodata, kebijakan token dan expiry, PDF, session/authentication, serta matrix authorization Admin HC dan Viewer HC. Pembatasan Admin HC harus ditegakkan di backend, bukan hanya melalui UI.

## Menjalankan API

```bash
cd backend
npm install
npm run dev
```

API tersedia di `http://localhost:8080` dan health check di `GET /healthz`.

API belum menjalankan query database secara default. Setelah credential SQL Server 27 tersedia, salin `backend/.env.example` menjadi `backend/.env`, lalu isi nilainya. Untuk Docker Compose, gunakan `.env` di root project sebagai environment file Compose. Pool SQL Server Node.js menggunakan `mssql`, connection pooling, timeout, encryption, dan parameterized request API. Jangan commit credential ke repository.

Untuk menjalankan production API:

```bash
cd backend
npm install
npm start
```

Untuk menjalankan test:

```bash
cd backend
npm test
```

Endpoint public yang tersedia:

- `GET /healthz`
- `GET /readyz`
- `GET /api/v1/opportunities`
- `POST /api/v1/auth/google`
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`

### Applicant Google Sign-In

Public applicants use Google Sign-In and a separate authentication domain from the HC account and role system. The existing public recruitment routes remain unchanged. `/login` contains a `Lanjutkan dengan Google` button; after a successful Google login, the backend creates or safely links an applicant account and sets its own `HttpOnly` session cookie.

Applicant auth API endpoints:

- `POST /api/v1/auth/google` — accepts a Google ID token credential from the Google Identity Services button
- `POST /api/v1/auth/logout`
- `GET /api/v1/auth/me`

Applicant application endpoints:

- `GET /api/v1/applications` — returns a bounded, newest-first summary list of the authenticated applicant's own applications; it does not include biodata
- `GET /api/v1/applications/:recruitmentId` — returns the authenticated applicant's own application and recruitment availability
- `PUT /api/v1/applications/:recruitmentId/draft` — creates or updates that applicant's draft
- `POST /api/v1/applications/:recruitmentId/submit` — submits once; repeated submits return the existing submitted application

The applicant dashboard is available at `/dashboard`. A direct login without a recruitment target returns to `/dashboard`; the dashboard verifies the applicant session through `GET /api/v1/auth/me` before rendering. The public Apply buttons use `/apply/:recruitmentId`. If no applicant session is present, the browser first uses `/login?returnTo=/apply/:recruitmentId`; after Google authentication it returns to the selected form. The backend, not frontend state, validates the applicant cookie on every application request. A unique database constraint on `(applicant_id, recruitment_id)` prevents duplicate applications.

The frontend never sends an email or Google user ID as the identity claim. The backend verifies the Google ID token using `google-auth-library`, including signature, issuer, audience/client ID, expiry, subject, and `email_verified`. Only the verified Google subject, verified email, display name, and local session are stored. Google access/refresh tokens are not requested or stored. An existing Google-linked account is resolved by its provider subject. A legacy local account with a password credential is **not** automatically linked by email; it returns a review-required conflict to prevent account takeover. A fresh account may be created from the verified Google identity, and a conflicting provider identity is rejected.

The SQL Server schema is provided for review at `backend/migrations/001_applicant_google_auth.sql`. It is not executed by the application, startup command, or tests. Apply it only manually to an explicitly configured development/test database after review. Do not run it against production from this repository. The migration keeps a nullable legacy `password_hash` marker and legacy token tables only for controlled cleanup/migration review; the Google implementation never reads or writes a password. It does not guess provider identities for existing rows.

For the local applicant MVP, apply the reviewed SQL Server migrations in this order: `001_applicant_google_auth.sql`, `002_applicant_applications.sql`, then `003_development_recruitment_seed.sql`. The third file is a development/test seed only and is not executed automatically; do not run it against production. Verify recruitment data with `SELECT id, title, status, application_start_at, application_end_at FROM dbo.public_recruitments;` and confirm at least one `active` row whose application period contains the current time.

The provisional application schema is provided separately at `backend/migrations/002_applicant_applications.sql`. It adds a minimal recruitment availability table and an applicant application table with a unique applicant/recruitment key. Because no approved HC biodata schema is present in this repository, the five-step UI currently stores a size-limited, validated JSON draft grouped as `dataDiri`, `alamatKontak`, `pendidikan`, and `pengalamanKerja`. This is explicitly provisional and must be replaced or mapped to HC-approved biodata columns/tables after review; the migration is not run automatically.

Required backend environment variables:

```env
GOOGLE_CLIENT_ID=<Google OAuth Web client ID>
APPLICANT_SESSION_TTL_SECONDS=28800
APPLICANT_COOKIE_SECURE=false
```

Required frontend environment variable in `frontend/.env`:

```env
VITE_GOOGLE_CLIENT_ID=<same Google OAuth Web client ID>
VITE_API_PROXY_TARGET=http://localhost:8080
```

For local development, copy the values into the already ignored files `backend/.env` and `frontend/.env`. Put the same Web OAuth Client ID in `backend/.env` as `GOOGLE_CLIENT_ID` and in `frontend/.env` as `VITE_GOOGLE_CLIENT_ID`. `backend/.env` may contain an empty `GOOGLE_CLIENT_SECRET` entry for clarity, but the current Google Identity Services ID-token flow does not use a client secret.

`APPLICANT_COOKIE_SECURE` must be true behind HTTPS; it defaults to true when `APP_ENV=production`. The Google auth rate limit is currently in-memory and per API process. Configure `AUTH_RATE_LIMIT_WINDOW_SECONDS` and `AUTH_LOGIN_RATE_LIMIT_MAX`; a multi-instance deployment needs a shared rate-limit store or upstream limiter before production use.

#### Google Cloud Console setup

1. Open Google Cloud Console and create/select the approved BMC project.
2. Configure the OAuth consent screen, application name, support contact, authorized domains, and production privacy/terms links as required by Google.
3. Create an OAuth Client ID with application type **Web application**.
4. Add these **Authorized JavaScript origins** for local development:
   - `http://localhost:5173`
   - `http://127.0.0.1:5173` if that host is used
5. Add the production web origin, for example `https://recruitment.example.bmc.co.id`.
6. This implementation uses Google Identity Services in the browser and sends the ID token to `/api/v1/auth/google`; it does not use a server-side redirect callback. Therefore no Google redirect URI is required for this button flow. If a future server-side authorization-code flow is introduced, register the exact callback URI and add `GOOGLE_CLIENT_SECRET` only then.
7. Copy the generated Web Client ID into `backend/.env` as `GOOGLE_CLIENT_ID` and `frontend/.env` as `VITE_GOOGLE_CLIENT_ID`. This client ID is public configuration but must match on both sides. Do not invent a value or commit credentials.

Audit dan mapping migrasi Go ke Express tersedia di `docs/migration-mapping.md`.

## Docker

```bash
docker compose -f deploy/docker-compose.yml up --build
```

Compose ini hanya menjalankan frontend dan API. SQL Server tetap berada di Server 27. Cloudflare Tunnel diarahkan hanya ke public web/API setelah konfigurasi jaringan dan domain disetujui IT.

## Catatan keamanan

- Jangan expose port SQL Server ke internet.
- Jangan memasukkan password database ke image Docker atau source code.
- Portainer dan endpoint internal tidak boleh diarahkan oleh Cloudflare Tunnel public.
- Form biodata dan personal token belum diaktifkan pada landing page ini; endpoint publik akan ditambahkan setelah kontrak field dari HC final.
