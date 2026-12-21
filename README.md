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

Endpoint yang tersedia:

- `GET /healthz`
- `GET /readyz`
- `GET /api/v1/opportunities`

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
