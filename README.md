# AzkiVIP Web

Repositori situs portofolio pribadi AzkiVIP dan fondasi ekosistem kreatifnya.

AzkiVIP adalah identitas kreator personal, bukan agensi atau perusahaan. Fokus utama situs adalah karya visual Minecraft; teknologi kreatif, proyek, produk digital, layanan, dan dukungan menjadi bagian pendukung.

**Brand line:** “Crafted to Stand Out.”

## Status saat ini

Repositori masih berada pada tahap fondasi dan dokumentasi. Dokumen arsitektur menjelaskan target sistem, bukan bukti bahwa fitur sudah tersedia.

Belum boleh diasumsikan bahwa situs, dashboard admin, API, database, autentikasi, checkout, payment webhook, atau download entitlement sudah diimplementasikan. Periksa source dan konfigurasi aktual sebelum menjalankan build, test, atau deployment.

## Struktur repositori

```text
/
├── assets/
│   ├── images/
│   └── icons/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── API.md
│   ├── SECURITY.md
│   ├── DEPLOYMENT.md
│   ├── OPERATIONS.md
│   └── DOWNLOAD-DELIVERY.md
├── AGENTS.md
├── DESIGN.md
└── README.md
```

## Dokumentasi

| Dokumen | Isi |
|---|---|
| [DESIGN.md](DESIGN.md) | Brand direction, sistem visual, warna, tipografi, layout, dan acceptance checklist |
| [AGENTS.md](AGENTS.md) | Aturan kerja coding agent |
| [Architecture](docs/ARCHITECTURE.md) | Tujuan produk, target stack, komponen, domain, dan alur sistem |
| [Database](docs/DATABASE.md) | Entitas, relasi, index, migration, dan retensi data |
| [API](docs/API.md) | Kontrak endpoint, checkout, webhook, upload, dan download |
| [Security](docs/SECURITY.md) | Admin access, TOTP, passkey, session, payment, dan file security |
| [Deployment](docs/DEPLOYMENT.md) | Environment Cloudflare, release pipeline, migration, dan rollback |
| [Operations](docs/OPERATIONS.md) | Prosedur admin, backup, monitoring, dan incident response |
| [Download delivery](docs/DOWNLOAD-DELIVERY.md) | Pemisahan distribusi file gratis dan berbayar |
| [Requirements](REQUIREMENTS.md) | ID kebutuhan, status, sumber keputusan, dan acceptance criteria |
| [Glossary](docs/GLOSSARY.md) | Istilah domain dan definisi konsisten |
| [ADRs](docs/adr/) | Catatan keputusan arsitektur yang sudah dikunci dan yang masih terbuka |

## Target arsitektur

- Frontend: React + TypeScript + Vite.
- API/runtime: Cloudflare Workers + Hono.
- Database: Cloudflare D1 + Drizzle ORM.
- File storage: Cloudflare R2.
- Admin perimeter: Cloudflare Access.
- Public free downloads: direct R2 custom domain + CDN, tanpa Worker invocation.
- Paid downloads: entitlement validation lalu temporary signed URL melalui S3-compatible R2 endpoint.

Stack tersebut adalah target yang didokumentasikan, bukan dependency yang sudah terpasang. Sebelum implementasi dimulai, periksa keputusan yang masih TBD di docs/ARCHITECTURE.md.

## Keputusan produk

- Situs menampilkan karya, proyek, produk digital, layanan kreatif, dan dukungan sukarela.
- Pembayaran mencakup produk digital, pemesanan layanan, dan dukungan.
- Admin MFA mendukung TOTP serta passkey/WebAuthn.
- Payment gateway yang dipilih adalah Midtrans.
- Akun pelanggan dibuat otomatis setelah pembayaran produk atau dukungan berhasil dan email diverifikasi.
- Produk yang telah dibeli dapat diakses melalui area akun My Products.
- Akun dinonaktifkan setelah 24 bulan tanpa aktivitas bermakna, dengan pemberitahuan dan opsi perpanjangan; riwayat transaksi dan hak akses produk tetap dipertahankan.
- Download tersedia untuk proyek gratis dan produk berbayar.
- Backup operasional ditargetkan 30 hari dan dapat dikonfigurasi.
- Tidak ada formulir kontak umum.

## Download gratis

File gratis yang telah disetujui dipublikasikan langsung melalui custom domain R2. Request file tidak melewati Worker/API sehingga tidak mengonsumsi kuota Worker invocation. HTTP request tetap terjadi; cache miss masih dapat menggunakan operasi baca R2. Lihat docs/DOWNLOAD-DELIVERY.md.

## Development

Belum ada command development/build/test yang dapat dinyatakan aktif karena source aplikasi dan package manifest belum tersedia. Setelah implementasi ditambahkan, dokumentasikan command yang benar-benar ada di konfigurasi proyek.

## Keputusan yang masih terbuka

Metode autentikasi pelanggan, pilihan produk/API checkout Midtrans, email transaksional provider, domain/hostname, batas upload, aturan refund, kebijakan retensi transaksi/audit, jadwal pemberitahuan akun tidak aktif, SSR/SEO delivery strategy, dan kebijakan legal/privacy masih perlu diputuskan sebelum production launch. Lihat dokumen arsitektur dan deployment.
