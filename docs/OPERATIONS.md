# Operations Runbook

**Status:** prosedur operasional target; perlu disesuaikan setelah aplikasi berjalan.

## 1. Peran admin

Tahap awal menggunakan satu admin utama. Jangan menambahkan role/team system sebelum ada kebutuhan nyata. Semua operasi sensitif harus tercatat di audit log.

## 2. Content publishing

1. Buat atau edit draft.
2. Periksa judul, slug, bahasa, metadata, dan alt text.
3. Pastikan aset telah lolos validasi dan disetujui.
4. Preview desktop dan mobile.
5. Pastikan link eksternal benar.
6. Publish.
7. Verifikasi halaman publik dan cache.
8. Jika salah, unpublish atau buat revisi korektif; jangan menghapus histori.

## 3. Asset management

- Upload ke staging/private.
- Verifikasi ukuran, MIME, magic bytes, checksum, dan preview.
- Tolak file yang tidak sesuai allowlist atau batas ukuran.
- Tandai visibility hanya setelah tujuan file dipastikan.
- File public boleh dipakai langsung dari R2 custom domain.
- File paid harus private dan terhubung dengan produk/entitlement.
- Jangan mengubah object key file publik saat overwrite; buat versi baru untuk menghindari cache lama.
- Catat penghapusan dan lakukan cache purge bila diperlukan.

## 4. Orders dan payments

Admin memeriksa:
- Order number dan jenis order.
- Item snapshot, amount, currency.
- Payment provider reference dan status webhook.
- Status fulfillment.
- Riwayat refund/cancel/dispute.

Jangan mengubah order menjadi paid secara manual hanya berdasarkan screenshot atau klaim pelanggan. Jika perlu koreksi manual, verifikasi transaksi pada dashboard provider, catat alasan, actor, dan bukti referensi.

### Customer account lifecycle

- Akun pelanggan dibuat otomatis setelah pembayaran produk atau dukungan berhasil dan kepemilikan email diverifikasi.
- Pantau kegagalan verifikasi email, pengaitan order ke akun, dan akses My Products.
- Sistem menandai akun yang tidak memiliki aktivitas akun terautentikasi yang bermakna selama 24 bulan sebagai eligible untuk deactivation.
- Sebelum deactivation, kirim pemberitahuan sesuai jadwal yang ditetapkan. Pengguna dapat memilih Keep My Account setelah autentikasi.
- Deactivation mencabut sesi dan memblokir login normal; jangan menghapus order, transaksi, atau entitlement.
- Untuk reaktivasi, verifikasi kembali kepemilikan email, aktifkan akun, dan catat peristiwa pada audit log.
- Jangan menghapus atau menganonimkan data transaksi tanpa memeriksa kebijakan retensi dan kewajiban yang berlaku.

## 5. Service orders

- Baca brief dan ruang lingkup.
- Konfirmasi detail, deliverable, revisi, timeline, dan biaya melalui kanal komunikasi yang ditetapkan.
- Ubah status order sesuai progres.
- Catat keputusan penting pada order.
- Jangan menjanjikan jadwal atau deliverable yang belum disepakati.

## 6. Backup dan restore

Target retensi backup operasional: **30 hari, dapat dikonfigurasi**.

- D1 Time Travel menyediakan point-in-time recovery selama 7 hari pada Workers Free dan 30 hari pada Workers Paid menurut dokumentasi Cloudflare yang diperiksa pada Desember 2026.
- Jika menggunakan Workers Free tetapi membutuhkan retensi 30 hari, backup independen D1 ke R2 harus dijadwalkan dan diverifikasi; Time Travel Free saja hanya mencakup 7 hari.
- File R2 perlu backup/versioning terpisah.
- Backup database tidak mencadangkan file R2.
- Pantau keberhasilan backup, ukuran, checksum, dan umur backup terakhir.
- Lakukan restore drill berkala ke environment non-production.
- Jangan menghapus backup valid terakhir sebelum backup pengganti berhasil diverifikasi.

Referensi D1 Time Travel: https://developers.cloudflare.com/d1/reference/time-travel/\n\n## 7. Monitoring

Pantau minimal:
- Worker requests, errors, CPU, dan subrequests.
- D1 rows read/written, storage, query latency, dan errors.
- R2 storage, Class A/Class B operations, cache hit ratio.
- Payment webhook failure/duplicate.
- Email delivery failure.
- Failed login, MFA reset, dan unusual admin activity.
- Download issuance dan failed entitlement validation.

Buat alert untuk lonjakan biaya/usage, error rate, backup failure, dan payment webhook backlog. Threshold harus ditentukan dari baseline setelah traffic nyata tersedia.

## 8. Incident response

### Admin account suspected compromised
1. Batasi/disable Access identity.
2. Cabut sesi aktif.
3. Reset faktor MFA melalui prosedur recovery yang diaudit.
4. Rotasi secret jika ada indikasi akses ke secret.
5. Tinjau audit log dan perubahan konten/order.

### Private file leaked
1. Nonaktifkan penerbitan link baru.
2. Cabut entitlement/token terkait.
3. Hapus atau ganti object jika diperlukan.
4. Ingat signed URL yang sudah diterbitkan tetap dapat berlaku sampai expiry.
5. Evaluasi cakupan, log, dan komunikasi kepada pihak terdampak.

### Payment webhook issue
1. Jangan menandai order paid secara spekulatif.
2. Periksa provider event log dan signature validation.
3. Replay event secara aman setelah memperbaiki penyebab.
4. Pastikan idempotency mencegah entitlement ganda.

### Data corruption
1. Hentikan operasi berisiko.
2. Tentukan rentang waktu dampak.
3. Pilih D1 Time Travel atau backup independen yang tervalidasi.
4. Restore ke environment terpisah bila memungkinkan.
5. Verifikasi integritas sebelum kembali live.

## 9. Routine checklist

### Setiap minggu
- Tinjau failed webhook dan email delivery.
- Tinjau audit log admin yang tidak biasa.
- Periksa backup terakhir.
- Periksa pemakaian Workers, D1, R2.

### Setiap bulan
- Uji restore backup.
- Tinjau admin access dan MFA recovery readiness.
- Tinjau dependency/security updates.
- Tinjau biaya dan kebutuhan kapasitas.
- Hapus data yang melewati kebijakan retensi, jika aman dan diizinkan.

## 10. Operational decisions still required

- Kanal komunikasi order layanan.
- Provider email transaksional.
- Threshold alert.
- Retensi audit/payment records.
- Prosedur refund dan dispute.
- Jadwal backup independen dan restore drill.
