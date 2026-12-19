# AzkiVIP Web — Requirements Register

**Status:** baseline kebutuhan yang telah dikonfirmasi dan kebutuhan teknis yang masih terbuka.  
**Tujuan:** menjaga requirement tetap terlacak lintas percakapan dan dokumen; daftar ini bukan bukti implementasi.

## Status

- **Confirmed:** keputusan produk/brand telah dikonfirmasi.
- **Required:** ketentuan teknis/keamanan yang wajib dipenuhi berdasarkan keputusan dan rancangan saat ini.
- **TBD:** belum diputuskan; jangan menganggap rekomendasi sebagai keputusan.
- **Proposed:** usulan yang belum disetujui.

## Product and brand requirements

| ID | Requirement | Status | Source / reference |
|---|---|---|---|
| BR-001 | AzkiVIP adalah personal creator brand, bukan agensi; karya visual Minecraft merupakan fokus utama. | Confirmed | Brand Foundation v2.4; DESIGN.md |
| BR-002 | Public browsing untuk karya, proyek, produk, layanan, dan dukungan tidak memerlukan akun. | Confirmed | docs/ARCHITECTURE.md |
| BR-003 | Tidak ada general contact form. | Confirmed | docs/ARCHITECTURE.md; DESIGN.md |
| BR-004 | Admin dapat mengelola konten dinamis melalui dashboard; publish tidak membutuhkan frontend redeploy. | Confirmed | docs/ARCHITECTURE.md |
| BR-005 | Pembayaran menggunakan Midtrans sebagai payment gateway. | Confirmed | docs/ARCHITECTURE.md; docs/API.md |
| BR-006 | Checkout tidak mewajibkan registrasi manual sebelum transaksi. | Confirmed | docs/ARCHITECTURE.md; AGENTS.md |
| BR-007 | Setelah pembayaran produk atau support/donasi berhasil diverifikasi, sistem membuat atau mengaitkan akun pelanggan secara otomatis. | Confirmed | docs/ARCHITECTURE.md; docs/DATABASE.md |
| BR-008 | Kepemilikan email harus diverifikasi sebelum pelanggan dapat menggunakan akun atau mengklaim order/entitlement. Claim yang belum diverifikasi tetap pending. | Required | docs/SECURITY.md; docs/API.md |
| BR-009 | Produk digital yang telah dibeli tersedia melalui halaman akun My Products. | Confirmed | docs/ARCHITECTURE.md; docs/DOWNLOAD-DELIVERY.md |
| BR-010 | Akun eligible untuk dinonaktifkan setelah 24 bulan tanpa aktivitas akun terautentikasi yang bermakna. | Confirmed | docs/DATABASE.md; docs/OPERATIONS.md |
| BR-011 | Pengguna menerima pemberitahuan sebelum deactivation dan dapat memperpanjang masa aktif melalui tindakan terautentikasi. | Confirmed | docs/DATABASE.md; docs/API.md |
| BR-012 | Deactivation mencabut sesi dan memblokir login normal, tetapi tidak menghapus order, payment records, atau entitlement produk. | Required | docs/SECURITY.md; docs/DATABASE.md |
| BR-013 | Support/donasi tidak otomatis memberikan entitlement produk. | Confirmed | docs/ARCHITECTURE.md |
| BR-014 | Belum ada keputusan bahwa pembayaran layanan otomatis membuat akun pelanggan. | TBD | Perlu keputusan eksplisit; jangan diasumsikan |
| BR-015 | Produk/API Midtrans, metode pembayaran, currency, dan detail checkout masih perlu ditetapkan. | TBD | docs/ARCHITECTURE.md; docs/DEPLOYMENT.md |

## Technical and security requirements

| ID | Requirement | Status | Reference |
|---|---|---|---|
| TR-001 | Pembayaran hanya dianggap valid setelah webhook/notifikasi Midtrans diverifikasi di server; redirect browser bukan bukti pembayaran. | Required | docs/API.md; docs/SECURITY.md |
| TR-002 | Webhook harus idempotent dan memvalidasi order reference, nominal, currency, merchant/account, serta status. | Required | docs/API.md |
| TR-003 | My Products harus memeriksa ownership entitlement di server pada setiap request. | Required | docs/API.md; docs/SECURITY.md |
| TR-004 | File gratis yang disetujui dikirim langsung dari R2 custom domain + CDN tanpa Worker proxy. | Confirmed | docs/DOWNLOAD-DELIVERY.md |
| TR-005 | File berbayar disimpan privat; akses download memerlukan sesi dan entitlement valid sebelum signed URL sementara diterbitkan. | Confirmed | docs/DOWNLOAD-DELIVERY.md |
| TR-006 | Signed URL R2 adalah bearer token, dapat digunakan ulang sampai expiry, dan tidak boleh dianggap langsung dapat dicabut. | Required | docs/DOWNLOAD-DELIVERY.md |
| TR-007 | Admin MFA mendukung TOTP dan passkey/WebAuthn. | Confirmed | docs/SECURITY.md |
| TR-008 | Admin access saat ini ditulis menggunakan Cloudflare Access plus application authorization; apakah Access tetap wajib atau menjadi defense-in-depth harus diputuskan setelah evaluasi kebutuhan/biaya. | TBD | docs/SECURITY.md; docs/DEPLOYMENT.md |
| TR-009 | Metode autentikasi pelanggan dan library auth belum diputuskan. | TBD | docs/SECURITY.md; docs/DATABASE.md |
| TR-010 | Strategi SSR/prerender untuk SEO public pages belum diputuskan. | TBD | docs/ARCHITECTURE.md |

## Change-control rules

1. Requirement ID bersifat stabil. Jangan menggunakan ulang ID untuk requirement berbeda.
2. Ketika keputusan dikonfirmasi, ubah statusnya dan sinkronkan semua dokumen yang terdampak dalam commit yang sama.
3. Requirement yang dihapus atau diganti harus memiliki alasan dan catatan pada ADR/change log.
4. Proposal tidak boleh dipromosikan menjadi Confirmed tanpa persetujuan pengguna atau bukti keputusan yang jelas.
5. Setiap implementasi harus dapat ditelusuri kembali ke requirement dan acceptance test.
6. Sebelum menutup perubahan, cek semua requirement yang terdampak dan catat item yang belum diverifikasi.

## Current unresolved decisions

- SSR/prerender approach untuk public website dan SEO.
- Customer authentication method, session lifetime, dan recovery.
- Better Auth atau alternatif library; belum dipilih.
- Cloudflare Access mandatory vs optional defense-in-depth untuk admin.
- Midtrans product/API checkout dan enabled payment methods.
- Email transactional provider, notification schedule, dan templates.
- Currency, refund, cancellation, dispute, chargeback, and order expiry rules.
- Customer account inactivity reminder schedule and reactivation window.
- Service-order account creation behaviour.
- Data retention/privacy/legal policy.
