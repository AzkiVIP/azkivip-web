# Strategi Distribusi dan Download File

**Status:** keputusan arsitektur; implementasi belum tersedia.

## Tujuan

Download proyek gratis tidak boleh melewati Cloudflare Worker atau API aplikasi. Tujuannya menghindari pemakaian kuota request Workers untuk pengiriman file publik.

HTTP request tetap ada. Yang dihindari adalah invokasi Worker. Cache miss dapat menghasilkan operasi baca R2 (Class B); cache hit mengurangi akses ke origin R2.

## 1. Produk/proyek gratis

1. Admin mengunggah file melalui dashboard.
2. Backend memvalidasi file dan menyimpannya di staging R2.
3. Admin menyetujui file dan mempublikasikan resource.
4. Website menampilkan direct URL pada custom domain R2, misalnya https://downloads.example.com/free/<versioned-object-key>.
5. Browser mengunduh langsung dari custom domain R2 melalui Cloudflare CDN.
6. Transfer file tidak melewati Worker, Hono, D1, atau API aplikasi.

Gunakan custom domain R2 yang dikonfigurasi dengan cache. Jangan gunakan r2.dev untuk produksi. Terapkan cache-control/TTL yang sesuai dan gunakan object key baru untuk setiap versi file.

Hanya file yang memang boleh diakses publik yang dapat berada pada domain/bucket publik. Jangan menaruh draft, data pelanggan, atau paid file di sana.

## 2. Produk digital berbayar

File berbayar harus disimpan dalam bucket privat, tanpa public custom domain.

Alur:
1. Pelanggan menyelesaikan checkout Midtrans.
2. Backend memverifikasi notifikasi/webhook Midtrans.
3. Backend membuat order paid, membuat atau mengaitkan akun pelanggan setelah kepemilikan email diverifikasi, lalu membuat entitlement.
4. Produk muncul pada halaman **My Products** milik pelanggan.
5. Saat pelanggan memilih download, Worker memvalidasi sesi akun, ownership entitlement, expiry, order status, revoke state, dan batas issuance/download.
6. Worker membuat signed GET URL menggunakan S3-compatible endpoint R2.
7. Browser diarahkan ke signed URL dan mengambil file langsung dari R2.

**Batasan teknis R2:** presigned URL menggunakan endpoint S3 R2 dan tidak bekerja pada custom domain R2. Worker R2 binding tidak dapat menghasilkan presigned URL secara langsung; implementasi harus menggunakan signer S3-compatible seperti AWS SDK atau aws4fetch dengan R2 credentials.

Signed URL adalah bearer token dan dapat digunakan ulang sampai expiry. Sistem dapat membatasi berapa kali link diterbitkan, tetapi tidak dapat menjamin batas jumlah transfer file setelah signed URL diberikan langsung ke browser. Karena itu:
- Gunakan expiry sesingkat yang masih layak untuk ukuran file dan koneksi pengguna.
- Jangan mengklaim revoke instan terhadap signed URL yang sudah diterbitkan.
- Revoke entitlement mencegah penerbitan link baru, tetapi link lama dapat tetap valid sampai expiry.
- Jangan mencatat token atau signed URL dalam log.
- Jangan pernah membuat paid object publik hanya demi menghindari Worker request.

Jika Worker mem-proxy byte file, download tersebut akan menginvokasi Worker dan mengonsumsi kuota request. Hindari proxy kecuali diperlukan untuk kontrol tambahan dan biaya telah diterima.

## 3. Pembagian jalur

| Jenis file | Jalur | Worker pada transfer file? |
|---|---|---|
| Gambar/aset publik | R2 custom domain + CDN | Tidak |
| ZIP/JAR/PDF proyek gratis | R2 custom domain + CDN | Tidak |
| Paid digital product | Worker validasi lalu signed URL S3 R2 | Tidak pada transfer file; ya pada validasi link |
| Draft/admin-only | R2 private, akses admin | Bergantung pada metode akses; tidak boleh publik |

## 4. Keamanan file

- Allowlist extension dan MIME, verifikasi magic bytes.
- Batas ukuran upload dan checksum.
- File masuk staging/quarantine sebelum approval.
- Jangan mengeksekusi file atau mengekstrak arsip secara otomatis.
- Gunakan object key opaque/versioned.
- Atur Content-Type dan Content-Disposition.
- Konfigurasikan CORS hanya untuk origin yang diperlukan.
- Paid/private file tidak boleh berada pada bucket/path publik.
- Audit upload, approval, publish, dan delete.
- Jangan masukkan data pribadi pada nama object key.

## 5. Kuota dan biaya

- Workers static asset requests tidak dihitung sebagai Worker invocations; request yang menjalankan script mengikuti billing Workers.
- Download langsung dari R2 custom domain tidak memanggil Worker aplikasi.
- R2 memiliki kuota operasi dan storage terpisah dari Workers.
- Cache hit dapat mengurangi operasi baca origin; cache miss masih dapat memicu operasi Class B.
- R2 egress internet gratis menurut pricing Cloudflare yang diperiksa saat dokumentasi ini ditulis.
- Periksa kembali harga/kuota resmi sebelum deployment karena dapat berubah.

Referensi:
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/r2/api/s3/presigned-urls/
- https://developers.cloudflare.com/r2/buckets/public-buckets/
- https://developers.cloudflare.com/cache/interaction-cloudflare-products/r2/
- https://developers.cloudflare.com/r2/pricing/

## 6. Acceptance criteria

- [ ] Download gratis memakai custom domain R2.
- [ ] Download gratis tidak menginvokasi Worker/API.
- [ ] Hanya file approved/published yang public.
- [ ] Cache dan versioned object key telah diuji.
- [ ] Paid file berada di private bucket.
- [ ] Produk berbayar tampil di My Products hanya untuk akun yang memiliki entitlement valid.
- [ ] Signed URL hanya dibuat setelah sesi pelanggan dan ownership entitlement valid.
- [ ] Signed URL expiry, reuse, dan revoke limitation telah diuji/didokumentasikan.
- [ ] Tidak ada paid/private object yang dapat diambil melalui public custom domain.
