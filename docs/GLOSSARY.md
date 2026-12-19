# Domain Glossary

Definisi berikut digunakan konsisten di seluruh spesifikasi AzkiVIP Web.

| Term | Definition | Distinction / rule |
|---|---|---|
| Visitor | Pengunjung public website yang belum login. | Dapat browsing dan memulai checkout tanpa registrasi manual. |
| Customer | Orang yang membeli produk, memesan layanan, atau memberi dukungan. | Bukan berarti selalu memiliki akun aktif. |
| Customer account | Akun pelanggan yang dibuat/di-link otomatis setelah pembayaran produk atau support berhasil diverifikasi. | Terpisah dari admin identity. |
| Email verification | Pembuktian bahwa pengguna menguasai alamat email yang dipakai untuk akun/order. | Email yang sama tanpa verifikasi bukan bukti ownership. |
| Pending account claim | Proses pengaitan order/akun yang menunggu verifikasi email. | Tidak boleh membuka akses My Products sebelum verifikasi. |
| Order | Catatan permintaan transaksi untuk produk, layanan, atau support. | Order bukan bukti bahwa pembayaran sudah berhasil. |
| Payment | Transaksi pembayaran yang diproses melalui Midtrans. | Payment status dan order status adalah state berbeda yang harus dipetakan. |
| Payment notification / webhook | Notifikasi server-to-server dari Midtrans tentang perubahan transaksi. | Sumber untuk verifikasi status pembayaran; browser redirect bukan bukti. |
| Entitlement | Hak akun untuk mengakses produk/file tertentu setelah pembelian tervalidasi. | Bukan URL download dan bukan token bearer. |
| My Products | Area akun yang menampilkan produk digital dengan entitlement valid milik pelanggan. | Ownership harus diverifikasi di server. |
| Account inactivity | Tidak adanya aktivitas akun terautentikasi yang bermakna. | Public page view dan email terkirim tidak memperpanjang masa aktif. |
| Deactivation | Penonaktifan akun setelah 24 bulan inactivity dan proses pemberitahuan. | Mencabut sesi/memblokir login normal; tidak menghapus transaksi atau entitlement. |
| Keep My Account | Tindakan terautentikasi untuk memperpanjang masa aktif akun. | Memperbarui last_activity_at. |
| Reactivation | Mengaktifkan kembali akun nonaktif setelah verifikasi email. | Tidak membuat order atau entitlement baru. |
| Asset | Objek file di R2 beserta metadata-nya. | Bukan sama dengan produk katalog. |
| Product | Item digital yang ditawarkan di katalog. | Dapat mengacu pada satu atau lebih asset/version. |
| Free download | File publik yang disetujui dan disajikan melalui R2 custom domain + CDN. | Transfer file tidak melewati Worker. |
| Paid download | File privat yang diakses setelah entitlement divalidasi. | Worker menerbitkan signed URL sementara; transfer file langsung dari R2. |
| Download issuance | Penerbitan signed URL untuk sebuah entitlement. | Tidak sama dengan transfer file atau jumlah unduhan aktual. |
| File transfer | Pengambilan byte file oleh browser melalui URL yang diberikan. | Signed URL dapat dipakai ulang sampai expiry; jumlah transfer tidak otomatis terukur oleh issuance count. |
| Admin identity | Identitas personel yang diizinkan mengelola dashboard. | Terpisah dari customer account. |
| Admin MFA | Faktor autentikasi tambahan admin. | Wajib mendukung TOTP dan passkey/WebAuthn. |
| Published content | Konten yang disetujui dan boleh muncul di public API. | Draft tidak boleh bocor ke publik. |

## Naming conventions

- Use **Customer account** for customer-facing account records.
- Use **Admin** only for privileged dashboard operators.
- Use **Order** for commercial intent/record and **Payment** for provider transaction.
- Use **Entitlement** for access rights; never use it as a synonym for signed URL.
- Use **Download issuance** when counting links generated, and **File transfer** when referring to bytes served.
- Use **Deactivation** rather than deletion for the 24-month inactivity lifecycle.
