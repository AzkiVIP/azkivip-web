# Instruksi untuk Agen

## 1. Sumber kebenaran

Sebelum perubahan struktural, baca README.md, DESIGN.md, dan dokumen terkait di docs/. README menjelaskan status proyek; DESIGN adalah acuan visual; docs menjelaskan spesifikasi target.

Dokumentasi menjelaskan target sistem. Jangan menyimpulkan fitur telah diimplementasikan hanya karena spesifikasinya sudah ada.

## 2. Identitas dan scope

- AzkiVIP adalah identitas kreator personal, bukan agensi/perusahaan.
- Fokus utama: karya visual Minecraft dan visual storytelling.
- Teknologi kreatif, mod, tool, aplikasi, produk digital, layanan, dan dukungan merupakan fokus pendukung.
- Jangan menggeser situs menjadi template SaaS generik.
- Tidak ada general contact form.
- Tidak ada registrasi manual sebagai prasyarat checkout. Akun pelanggan dibuat otomatis setelah pembayaran produk atau dukungan berhasil dan kepemilikan email diverifikasi.
- Pelanggan mengakses produk yang dibeli melalui area akun **My Products**.
- Akun dinonaktifkan setelah 24 bulan tanpa aktivitas akun terautentikasi yang bermakna; beri pemberitahuan dan sediakan opsi memperpanjang. Deactivation tidak menghapus riwayat transaksi atau entitlement.
- Jangan menambah fitur di luar scope tanpa kebutuhan dan persetujuan yang jelas.

## 3. Status repository

Repositori masih berupa fondasi dokumentasi/aset sampai source aplikasi benar-benar ditambahkan. Periksa isi aktual sebelum mengasumsikan entry point, package manager, scripts, framework, database schema, API, test suite, atau deployment configuration.

Jangan mengklaim build, test, browser preview, atau deployment berhasil kecuali benar-benar dijalankan dan hasilnya diperiksa.

## 4. Target architecture

Dokumen target saat ini menggunakan:
- React + TypeScript + Vite untuk frontend.
- Cloudflare Workers + Hono untuk API/runtime.
- Cloudflare D1 + Drizzle ORM untuk data.
- Cloudflare R2 untuk object storage.
- Cloudflare Access untuk membatasi dashboard admin.

Ini adalah target yang terdokumentasi, bukan bukti dependency atau konfigurasi telah tersedia. Jika stack berubah, jelaskan trade-off dan perbarui dokumen terkait secara konsisten.

## 5. Security dan business rules

- Admin dashboard harus dibatasi Cloudflare Access dan otorisasi aplikasi.
- MFA aplikasi wajib mendukung TOTP dan passkey/WebAuthn.
- Tidak ada public admin registration.
- Payment gateway yang dipilih adalah Midtrans; detail integrasi harus mengikuti dokumentasi resmi Midtrans yang diverifikasi saat implementasi.
- Pembayaran hanya dianggap valid setelah notifikasi/webhook Midtrans diverifikasi.
- Redirect browser bukan bukti pembayaran.
- File gratis yang disetujui disajikan langsung dari R2 custom domain; download tidak boleh melewati Worker.
- File berbayar harus berada di private R2 dan hanya diberikan setelah entitlement valid.
- R2 presigned URL menggunakan S3 endpoint dan tidak kompatibel dengan custom domain R2.
- Signed URL adalah bearer token; expiry dan keterbatasan revoke harus dipahami.
- Jangan menyimpan secret, token, atau signed URL pada source, frontend bundle, atau log.
- Upload harus divalidasi berdasarkan allowlist, MIME, magic bytes, ukuran, dan approval.
- Backup database dan backup file R2 merupakan dua hal berbeda.

## 6. Data dan admin operations

- Simpan uang sebagai integer minor units dan kode mata uang.
- Ambil harga dari server/database, bukan dari client.
- Webhook harus idempotent.
- Draft tidak boleh bocor ke public API.
- Publish harus memiliki revision/audit trail.
- Jangan menghapus transaksi/audit record hanya untuk merapikan data.
- Target backup operasional 30 hari dapat dikonfigurasi; jangan menyamakan ini dengan D1 Time Travel.
- Email transaksional, domain, batas upload, konfigurasi produk/API Midtrans, dan aturan refund masih TBD.

## 7. Design implementation

- Ikuti DESIGN.md; periksa aset sebelum menetapkan fungsinya.
- Prioritaskan karya, komposisi, hierarki, aksesibilitas, performa, dan responsive behavior.
- Hindari purple gradients, glow berlebihan, glassmorphism generik, dan rounded UI berlebihan.
- Jangan memaksakan warna biru atau dramatic lighting ke setiap karya.
- Hormati keyboard navigation dan prefers-reduced-motion.
- Jangan menimpa styling internal komponen dari tingkat halaman tanpa alasan jelas.

## 8. Change control dan dokumentasi

- Perlakukan `REQUIREMENTS.md` sebagai indeks kebutuhan lintas dokumen; setiap requirement memiliki ID stabil, status, dan referensi dokumen.
- Keputusan yang telah dikonfirmasi pengguna harus langsung diterapkan pada seluruh dokumen terdampak dalam perubahan yang sama, bukan dibiarkan hanya di chat.
- Sebelum mengedit, fetch versi terbaru file dan SHA dari branch target. Jangan menimpa perubahan baru dengan salinan lama.
- Pertahankan requirement dan keputusan yang sudah ada. Jangan menghapus, mengganti, atau melemahkan requirement tanpa alasan dan catatan perubahan yang jelas.
- Jika satu perubahan memengaruhi arsitektur, schema, API, security, deployment, atau operations, perbarui semua dokumen yang terdampak dan cek konsistensinya.
- Simpan keputusan arsitektur yang telah disepakati dalam `docs/adr/`; proposal atau opsi yang belum disetujui harus tetap diberi status proposed/TBD, bukan dicatat sebagai keputusan final.
- Gunakan `docs/GLOSSARY.md` untuk istilah domain agar istilah seperti account, order, payment, entitlement, download issuance, dan file transfer tidak tertukar.
- Tandai hal yang belum diputuskan sebagai TBD dan jangan mengubah TBD menjadi fakta hanya karena ada rekomendasi.
- Setelah perubahan, periksa diff, link/path dokumen, konflik antar dokumen, dan requirement traceability. Laporkan apa yang benar-benar berubah dan apa yang belum diverifikasi.

## 9. Engineering quality

- Validasi input di server.
- Gunakan prepared statements/ORM parameterization.
- Tambahkan tests untuk business rules dan security-sensitive flows.
- Gunakan migration versioned untuk perubahan database.
- Pisahkan environment local, staging, dan production.
- Jangan menambahkan dependency tanpa kebutuhan konkret.
- Perbarui dokumentasi saat behavior, schema, endpoint, atau deployment berubah.
- Tandai keputusan belum pasti sebagai TBD; jangan mengarang provider, limit, URL, atau command.
