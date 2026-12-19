# API Contract

**Status:** rancangan kontrak; belum ada endpoint yang diimplementasikan.  
**Base path target:** `/api/v1`.

## 1. Aturan umum

- JSON request/response kecuali upload/download.
- Validasi semua input di server menggunakan schema.
- Gunakan status HTTP yang tepat dan response error konsisten.
- Jangan mengirim stack trace, secret, token internal, atau payload provider ke client.
- Public endpoint hanya menyajikan konten published.
- Admin endpoint wajib melewati Cloudflare Access dan pemeriksaan otorisasi aplikasi.
- Terapkan rate limit pada login, token download, checkout, dan endpoint sensitif.
- Gunakan idempotency key untuk pembuatan order/checkout bila provider mendukung.
- Semua waktu API dalam ISO 8601 UTC.

Response error umum:
```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Request tidak valid.",
    "requestId": "opaque-request-id"
  }
}
```

## 2. Public endpoints

| Method | Path | Fungsi |
|---|---|---|
| GET | `/works` | Daftar karya published |
| GET | `/works/:slug` | Detail karya published |
| GET | `/projects` | Daftar proyek published |
| GET | `/projects/:slug` | Detail proyek |
| GET | `/products` | Katalog produk aktif |
| GET | `/products/:slug` | Detail produk |
| GET | `/services` | Katalog layanan aktif |
| GET | `/services/:slug` | Detail layanan |

Query listing mendukung pagination dan filter yang dibatasi allowlist. Jangan menerima arbitrary SQL sort/filter.

## 3. Checkout dan order

| Method | Path | Fungsi |
|---|---|---|
| POST | `/orders` | Membuat order guest |
| GET | `/orders/:orderNumber/status` | Status order melalui secret lookup token |
| POST | `/checkout/session` | Membuat hosted checkout session |

Server wajib:
- Mengambil harga dari database, bukan dari nominal browser.
- Membuat snapshot nama item, quantity, harga, dan currency saat order dibuat.
- Memvalidasi email dan data brief layanan.
- Memastikan item aktif dan dapat dibeli.
- Menggunakan idempotency untuk mencegah order ganda.
- Tidak mengungkap order hanya dengan nomor berurutan; status lookup perlu secret token atau mekanisme setara.

Payment provider belum dipilih. Endpoint final dan signature verification harus mengikuti dokumentasi provider terpilih.

## 4. Payment webhook

| Method | Path | Fungsi |
|---|---|---|
| POST | `/webhooks/payments/:provider` | Menerima event provider |

Aturan wajib:
1. Verifikasi signature sesuai dokumentasi resmi provider.
2. Verifikasi merchant/account, nominal, currency, order reference, dan status.
3. Simpan event ID dengan unique constraint untuk idempotency.
4. Proses transisi order dalam transaksi database bila memungkinkan.
5. Event duplikat harus aman dan tidak membuat entitlement ganda.
6. Event yang tidak dikenal dicatat dan tidak boleh mengubah order menjadi paid.
7. Redirect browser bukan bukti pembayaran.
8. Refund/chargeback harus dapat mencabut entitlement untuk link baru.

Jangan menerima webhook hanya karena request berasal dari URL endpoint yang benar.

## 5. Download endpoints

| Method | Path | Fungsi |
|---|---|---|
| POST | `/downloads/:entitlementId/issue` | Validasi entitlement dan menerbitkan URL sementara |
| GET | `/downloads/free/:slug` | Opsional: metadata/redirect ke URL publik, bukan file proxy |

Untuk file gratis, halaman/API hanya boleh memberikan URL custom domain R2; transfer file tidak boleh diproxy melalui Worker.

Untuk file berbayar:
- Validasi token/entitlement, expiry, status order, revoke, dan batas penerbitan link.
- Buat signed GET URL R2 sementara menggunakan S3-compatible endpoint.
- Signed URL R2 tidak kompatibel dengan custom domain R2.
- Karena signed URL merupakan bearer token dan dapat dipakai ulang sampai expiry, gunakan expiry pendek yang wajar dan jangan mengklaim revocation instan atas URL yang sudah diterbitkan.
- Batas penerbitan link tidak sama dengan batas transfer file: selama signed URL masih berlaku, pemegang URL dapat menggunakannya berulang kali. Jangan menjanjikan hitungan download yang presisi tanpa mekanisme delivery yang mengamati setiap request.
- Jangan mencatat token atau signed URL pada analytics/log.

## 6. Admin endpoints

| Method | Path | Fungsi |
|---|---|---|
| GET/POST | `/admin/works` | List/create karya |
| GET/PATCH/DELETE | `/admin/works/:id` | Kelola karya |
| POST | `/admin/works/:id/publish` | Publish |
| POST | `/admin/works/:id/unpublish` | Unpublish |
| GET/POST | `/admin/projects` | Kelola proyek |
| GET/POST | `/admin/products` | Kelola produk |
| GET/POST | `/admin/services` | Kelola layanan |
| GET | `/admin/orders` | Daftar order |
| GET/PATCH | `/admin/orders/:id` | Detail/perubahan status yang diizinkan |
| POST | `/admin/assets/upload-intent` | Memulai upload aset |
| POST | `/admin/assets/:id/approve` | Menyetujui aset |
| GET | `/admin/audit-logs` | Audit log |

Endpoint ini adalah resource map awal, bukan daftar final. Terapkan authorization per action, bukan hanya karena user telah login.

## 7. Upload

- Dashboard meminta upload intent dari server.
- Server memeriksa admin session, jenis resource, ukuran maksimum, dan allowlist MIME.
- Upload dapat diarahkan ke R2 menggunakan signed PUT URL.
- Setelah upload, server memverifikasi object metadata, checksum, MIME/magic bytes, ukuran, dan status.
- File baru masuk staging/quarantine dan tidak otomatis public.
- Admin harus menyetujui dan menghubungkan file ke konten sebelum publish.
- Jangan percaya nama file atau Content-Type yang dikirim browser.

## 8. Pagination dan caching

- Gunakan cursor pagination untuk koleksi yang dapat berkembang.
- Public published content dapat di-cache dengan TTL dan invalidasi setelah publish.
- Admin/private response harus memakai `Cache-Control: no-store` kecuali desain cache privat telah ditinjau.
- Jangan cache order, status pembayaran, signed URL, token, atau data pribadi pada shared cache.

## 9. API acceptance tests

- [ ] Draft tidak muncul pada public endpoint.
- [ ] Harga yang dimodifikasi di browser ditolak.
- [ ] Webhook invalid/duplikat tidak membuat order paid ganda.
- [ ] Browser redirect tanpa webhook tidak menghasilkan entitlement.
- [ ] Download expired/revoked ditolak saat issue URL.
- [ ] File gratis memberikan direct R2 URL dan tidak mem-proxy file.
- [ ] Admin endpoint menolak request tanpa Access identity dan otorisasi yang valid.
- [ ] Upload file dengan MIME palsu/format tidak diizinkan ditolak.
