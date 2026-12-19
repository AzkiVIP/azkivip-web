# Strategi Distribusi dan Download File

**Status:** Keputusan arsitektur yang disetujui. Implementasi belum tersedia.

## Tujuan

Download proyek gratis tidak boleh melewati Cloudflare Worker atau API aplikasi. Tujuannya adalah menghindari pemakaian kuota request harian Workers untuk pengiriman file yang tidak memerlukan autentikasi atau pemeriksaan transaksi.

Penting: HTTP request tetap ada. Yang dihindari adalah invokasi Worker. Request file pada cache miss masih dapat menghasilkan operasi baca R2 (Class B).

## 1. Produk/proyek gratis

Alur wajib:
1. Admin mengunggah file melalui dashboard admin.
2. Backend memvalidasi file dan menyimpannya di R2.
3. Setelah disetujui dan dipublikasikan, file gratis ditandai `public`.
4. Website menampilkan direct download URL pada custom domain R2, misalnya `https://downloads.example.com/free/<opaque-object-key>`.
5. Browser mengunduh langsung dari custom domain R2 melalui Cloudflare CDN.
6. Request download tidak melewati Worker, Hono, D1, atau API aplikasi.

Gunakan custom domain R2 yang dikonfigurasi dengan Cloudflare Cache. Jangan gunakan `r2.dev` untuk produksi. Konfigurasikan cache policy yang sesuai untuk file unduhan, termasuk cache key dan TTL. File yang berubah harus memakai object key versi baru agar cache lama tidak menyajikan file yang sudah diganti.

File publik harus memang dimaksudkan untuk akses publik. Jangan menaruh file privat, draft, atau produk berbayar pada path publik.

## 2. Produk digital berbayar

File berbayar tidak boleh memakai URL publik permanen yang bisa dibagikan tanpa kontrol.

Alur:
1. Pelanggan menyelesaikan hosted checkout.
2. Backend memverifikasi webhook pembayaran dan membuat entitlement.
3. Pelanggan membuka tautan download dengan token acak berumur terbatas.
4. Backend memvalidasi token, expiry, batas download, status refund/revoke, dan entitlement.
5. Setelah lolos, backend mengarahkan browser ke URL unduhan sementara yang tidak mengekspos object key privat secara permanen, atau menggunakan mekanisme akses privat lain yang telah diuji.

Jangan mengirim file berbayar sebelum pembayaran terverifikasi. Jangan mengandalkan redirect sukses dari browser sebagai bukti pembayaran.

Catatan implementasi: pilih mekanisme signed URL yang kompatibel dengan endpoint/domain R2 yang digunakan dan uji expiry serta revocation. Jika alur harus mem-proxy byte file melalui Worker, request tersebut akan memanggil Worker dan mengonsumsi kuota Workers. Jangan mengklaim download berbayar bebas kuota Worker sebelum desain signed URL final terbukti berjalan.

## 3. Pembagian jalur

| Jenis file | Jalur distribusi | Memanggil Worker saat download? |
|---|---|---|
| Gambar dan aset publik | R2 custom domain + Cloudflare Cache | Tidak |
| ZIP/JAR/PDF proyek gratis | R2 custom domain + Cloudflare Cache | Tidak |
| File produk digital berbayar | Entitlement check lalu signed/private delivery | Hanya pada validasi akses; hindari proxy file |
| Draft/admin-only | R2 private, akses admin | Ya, melalui jalur admin yang terautentikasi |

## 4. Keamanan file publik

- Hanya file yang disetujui admin dan berstatus published/public yang boleh memiliki URL publik.
- Gunakan object key acak/opaque; jangan menyertakan email, nama pelanggan, atau informasi sensitif.
- Validasi extension, MIME, magic bytes, ukuran, dan checksum saat upload.
- ZIP/JAR/PDF tidak dieksekusi atau diekstrak di server.
- Atur `Content-Disposition: attachment` untuk file yang harus diunduh.
- Tetapkan batas ukuran upload dan allowlist format.
- Untuk file yang diganti, unggah dengan object key versi baru dan ubah referensi konten; jangan menimpa objek yang sama bila cache bisa menyajikan versi lama.
- Penghapusan file publik harus menghapus referensi konten dan object sesuai prosedur, serta melakukan purge cache jika diperlukan.
- File berbayar tidak boleh diletakkan di bucket/path publik.

## 5. Kuota dan biaya

- Cloudflare Workers: request ke static assets dapat gratis dan unlimited, sedangkan request yang menginvokasi Worker masuk hitungan Workers.
- R2 Standard: free tier yang dipublikasikan mencakup 10 GB-month storage, 1 juta Class A operations, 10 juta Class B operations per bulan, dan egress internet gratis.
- Cache hit mengurangi request yang sampai ke origin R2; cache miss dapat tetap menghasilkan operasi baca R2.
- Kuota R2 dan Workers terpisah. Menghindari Worker invocation bukan berarti tidak ada request HTTP atau tidak ada pemakaian R2.

Pantau pemakaian R2, cache hit ratio, bandwidth, dan Workers. Periksa harga/kuota resmi saat deployment karena dapat berubah:
- https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/r2/buckets/public-buckets/
- https://developers.cloudflare.com/cache/interaction-cloudflare-products/r2/
- https://developers.cloudflare.com/r2/pricing/

## 6. Acceptance criteria

- [ ] Download proyek gratis menggunakan custom domain R2.
- [ ] Request download gratis tidak memanggil Worker/API aplikasi.
- [ ] File publik hanya berisi file yang disetujui dan dipublikasikan.
- [ ] Cache policy dan invalidasi versi file diuji.
- [ ] File privat/berbayar tidak dapat diakses melalui URL publik.
- [ ] Pembayaran harus terverifikasi sebelum entitlement dibuat.
- [ ] Signed/private delivery berbayar diuji untuk expiry, revoke, dan batas unduhan.
- [ ] Dashboard dapat menampilkan URL download publik yang benar tanpa mengekspos object key privat.
