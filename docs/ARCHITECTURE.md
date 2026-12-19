# Arsitektur AzkiVIP Web

**Status dokumen:** target architecture / belum diimplementasikan.  
**Brand reference:** Brand Foundation v2.4. Dokumen ini tidak menganggap v2.5 tersedia.

## 1. Tujuan produk

AzkiVIP Web adalah situs portofolio kreator pribadi yang menjadi pusat karya, proyek, produk digital, layanan kreatif, dan dukungan sukarela. Fokus utama tetap karya visual Minecraft; teknologi kreatif merupakan fokus pendukung.

Situs memiliki dua area:
- **Public website:** dapat diakses pengunjung tanpa akun untuk melihat karya, proyek, produk, layanan, dan halaman dukungan.
- **Admin dashboard:** area privat untuk mengelola konten, aset, produk, layanan, pesanan, pembayaran, dan pengaturan operasional.

Tidak ada formulir kontak umum. Komunikasi yang berkaitan dengan layanan terjadi melalui alur pemesanan layanan, bukan contact form generik.

## 2. Status implementasi

Repositori saat dokumentasi ini ditulis masih berupa fondasi dokumentasi dan aset. Belum ada aplikasi yang dapat dijalankan, package manifest, database, API, sistem autentikasi, atau deployment produksi.

Semua diagram, endpoint, tabel, dan alur di dokumen ini adalah spesifikasi target. Jangan menyebutnya sebagai fitur aktif sampai implementasi dan pengujiannya selesai.

## 3. Target technology stack

| Lapisan | Pilihan target | Tanggung jawab |
|---|---|---|
| Frontend | React + TypeScript + Vite | Public website dan admin dashboard |
| Runtime/API | Cloudflare Workers + Hono | API, autentikasi aplikasi, validasi, integrasi |
| Database | Cloudflare D1 + Drizzle ORM | Konten terstruktur, pesanan, transaksi, entitlement |
| Object storage | Cloudflare R2 | Gambar, lampiran, arsip, dan file digital |
| Edge/static delivery | Cloudflare CDN + R2 custom domain | Aset publik dan download gratis |
| Admin perimeter | Cloudflare Access | Membatasi akses hostname dashboard |
| Validation | TypeScript, schema validation, automated tests | Validasi request dan regression |

Stack ini merupakan keputusan arsitektur yang disarankan untuk target full-stack. Jika implementasi memilih library atau layanan berbeda, perbarui dokumen terkait sebelum menambah dependency.

## 4. Domain dan routing

Hostname final belum dipilih. Gunakan placeholder berikut sampai domain ditetapkan:

- `www.example.com`: public website.
- `api.example.com`: API aplikasi bila dipisah dari hostname utama.
- `admin.example.com`: admin dashboard, dilindungi Cloudflare Access.
- `downloads.example.com`: custom domain R2 untuk file publik.
- Endpoint S3 R2: digunakan untuk signed URL file privat/berbayar, bukan custom domain publik.

Jangan menganggap placeholder sebagai domain yang sudah dimiliki.

## 5. Komponen dan alur

### Public website
- Mengambil konten yang berstatus published melalui API/cache.
- Menampilkan karya, proyek, produk, layanan, dan halaman dukungan.
- Tidak memerlukan akun untuk browsing.
- Browsing tetap terbuka. Checkout produk dan dukungan tidak memerlukan registrasi manual; setelah pembayaran terverifikasi, sistem membuat akun pelanggan otomatis berdasarkan email yang diverifikasi.
- Pelanggan dapat login ke area akun dan membuka **My Products** untuk mengakses produk yang telah dibeli.

### Admin dashboard
- Hanya admin yang diizinkan dapat masuk.
- Menyediakan CRUD konten, draft/publish, preview, pengelolaan aset, katalog, pesanan, serta audit trail.
- Perubahan konten yang dipublikasikan harus tampil tanpa redeploy frontend.
- Perubahan draft tidak boleh tampil di public API.

### API
- Memeriksa sesi, otorisasi, schema input, status resource, dan batas request.
- Menangani webhook pembayaran secara idempotent.
- Tidak mempercayai status pembayaran dari redirect browser.
- Mengeluarkan entitlement setelah pembayaran diverifikasi.
- Menghasilkan signed URL sementara untuk download privat setelah entitlement lolos.

### Storage
Pisahkan bucket atau setidaknya boundary akses untuk:
1. Public assets dan free downloads.
2. Private paid files.
3. Admin-only/draft uploads.
4. Backup dan export.

Jangan menyimpan file privat di bucket/path yang dapat diakses publik.

## 6. Konten dinamis

Konten dikelola dari dashboard dan disimpan di D1. Draft, publish, unpublish, dan revisi adalah operasi data, bukan perubahan source code. Setelah publish berhasil, public website mengambil versi terbaru melalui API atau cache dengan invalidasi yang jelas.

Istilah “langsung berubah” berarti setelah admin menekan Publish dan server mengonfirmasi keberhasilan; bukan berarti setiap ketikan draft langsung terlihat publik.

## 7. Alur utama

### Publish karya
1. Admin membuat draft.
2. Admin mengunggah aset ke area staging/private.
3. Sistem memvalidasi file.
4. Admin mengisi metadata dan preview.
5. Admin menekan Publish.
6. API menyimpan status published dan versi konten.
7. Public API menyajikan versi terbaru.

### Pembelian produk
1. Pengunjung memilih produk, mengisi email, dan memulai checkout.
2. Server membuat order pending dan memulai alur checkout Midtrans yang dipilih.
3. Midtrans mengirim notifikasi pembayaran ke webhook.
4. Server memverifikasi notifikasi sesuai dokumentasi resmi Midtrans, termasuk signature, referensi order, nominal, mata uang, dan status.
5. Server memperbarui order secara idempotent.
6. Setelah pembayaran berhasil diverifikasi, sistem memulai provisioning akun pelanggan. Akun baru dapat digunakan dan order/entitlement dapat diklaim setelah kepemilikan email diverifikasi; jika email belum diverifikasi, simpan claim dalam status pending.
7. Produk tampil pada **My Products**. Email digunakan untuk receipt, verifikasi, dan pemulihan akses; email bukan satu-satunya tempat penyimpanan akses.

### Pemesanan layanan
1. Pengunjung memilih layanan.
2. Pengunjung mengisi brief yang relevan dengan layanan.
3. Server membuat order layanan.
4. Pembayaran mengikuti aturan layanan yang ditentukan.
5. Admin memproses order dari dashboard.
6. Status dan komunikasi order dicatat.

### Dukungan sukarela
1. Pengunjung memilih nominal atau nominal yang disediakan.
2. Server membuat order bertipe support.
3. Pembayaran diverifikasi melalui webhook Midtrans.
4. Setelah pembayaran berhasil diverifikasi, sistem memulai provisioning atau pengaitan akun pelanggan. Akun/claim menunggu verifikasi email sebelum dapat digunakan.
5. Transaksi dicatat sebagai dukungan, bukan pembelian produk; donasi tidak otomatis memberikan entitlement produk.

## 8. Batas arsitektur

- Tidak ada registrasi akun manual sebelum transaksi. Akun pelanggan dibuat otomatis setelah pembayaran produk atau dukungan berhasil dan kepemilikan email diverifikasi.
- Akun pelanggan menyediakan halaman **My Products** untuk mengakses produk yang telah dibeli. Akses produk tidak hanya bergantung pada tautan email.
- Akun dinonaktifkan setelah 24 bulan tanpa aktivitas akun yang memenuhi definisi aktivitas. Pengguna diberi pemberitahuan dan dapat memperpanjang masa aktif. Penonaktifan tidak menghapus riwayat transaksi atau hak akses produk.
- Metode login pelanggan, jadwal pemberitahuan, dan kebijakan penghapusan data pribadi masih harus ditetapkan sebelum produksi. Akun pelanggan dibuat untuk order produk dan dukungan yang pembayarannya terverifikasi; apakah order layanan juga membuat akun masih TBD.
- Tidak ada general contact form.
- Tidak ada upload video pada tahap awal kecuali kebutuhan dan biaya telah dievaluasi.
- Tidak menyimpan nomor kartu atau data pembayaran sensitif; gunakan hosted checkout provider.
- Jangan menambahkan microservices, queue, search engine, atau analytics kompleks sebelum kebutuhan terukur.
- Midtrans telah dipilih sebagai payment gateway. Produk/API checkout, metode pembayaran yang diaktifkan, email transaksional, domain, batas upload, dan aturan pajak/administrasi masih TBD.

## 9. Keputusan yang masih terbuka

| Keputusan | Status |
|---|---|
| Domain dan hostname final | TBD |
| Payment gateway | Midtrans dipilih; produk/API checkout dan konfigurasi metode pembayaran TBD |
| Mata uang | TBD |
| Email transactional provider | TBD |
| Batas ukuran dan allowlist upload | TBD |
| Harga/jenis layanan dan aturan deposit | Dikelola sebagai data; detail TBD |
| Aturan refund, cancel, dan expiry order | Harus ditetapkan sebelum live |
| Retensi backup operasional | Target 30 hari, konfigurabel |
| Analytics dan privacy policy | Harus ditentukan sebelum publikasi |

## 10. Acceptance criteria

- [ ] Public website dan admin dashboard memiliki boundary akses yang jelas.
- [ ] Draft tidak bocor ke public API.
- [ ] Publish mengubah konten tanpa redeploy.
- [ ] Admin dashboard dilindungi Cloudflare Access dan MFA aplikasi.
- [ ] Pembayaran hanya dianggap sukses setelah webhook tervalidasi.
- [ ] File gratis dan berbayar memakai jalur distribusi berbeda.
- [ ] Akun pelanggan dibuat otomatis setelah pembayaran produk/dukungan berhasil dan email diverifikasi.
- [ ] Pelanggan dapat mengakses produk yang dibeli melalui My Products.
- [ ] Akun tidak aktif dinonaktifkan setelah 24 bulan dengan pemberitahuan dan opsi perpanjangan.
- [ ] Tidak ada contact form umum.
- [ ] Seluruh layanan eksternal dan biaya telah dicatat sebelum produksi.
