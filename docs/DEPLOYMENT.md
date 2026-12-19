# Deployment Guide

**Status:** panduan target; belum ada konfigurasi deployment aktif.

## 1. Target environment

Gunakan environment terpisah:
- **Local:** pengembangan dan test menggunakan Cloudflare local emulation bila memungkinkan.
- **Preview/Staging:** resource dan secret terpisah dari production.
- **Production:** domain publik dan data nyata.

Jangan menggunakan database atau bucket production untuk eksperimen.

## 2. Target Cloudflare resources

Daftar resource yang direncanakan:
- Workers application/API.
- D1 database untuk tiap environment.
- R2 public assets/free downloads.
- R2 private paid files.
- R2 backup/export.
- Cloudflare Access application untuk admin hostname.
- DNS/custom domain untuk website, admin, dan downloads.
- Secrets untuk database/provider/signing credentials.
- Cron Trigger hanya jika diperlukan untuk cleanup/backup.

Nama resource final harus dicatat di environment configuration, bukan di source code.

## 3. Environment variables dan secrets

Konfigurasi non-secret dapat berupa:
- `APP_ENV`
- `PUBLIC_SITE_URL`
- `ADMIN_SITE_URL`
- `DOWNLOADS_PUBLIC_BASE_URL`
- `PAYMENT_PROVIDER`

Secrets/bindings:
- D1 binding.
- R2 bucket bindings.
- Cloudflare Access verification configuration.
- Payment webhook secret.
- Payment provider credentials.
- R2 S3 access key/secret untuk presigned URL.
- Email provider credentials.
- Session encryption/signing secret.
- TOTP encryption key.

Jangan pernah menaruh secret pada `.env.example` dengan nilai nyata atau frontend build variables.

## 4. Build dan release pipeline

Pipeline target:
1. Checkout commit.
2. Install dependency menggunakan lockfile.
3. Jalankan formatting/lint.
4. Jalankan typecheck.
5. Jalankan unit dan integration tests.
6. Build frontend.
7. Deploy preview/staging.
8. Jalankan smoke tests.
9. Jalankan migration database yang telah ditinjau.
10. Deploy production setelah approval.
11. Jalankan production smoke tests dan pantau error.

Perintah aktual belum ditetapkan karena package manifest dan konfigurasi build belum ada. Jangan menyalin command contoh ke README sebagai command aktif sebelum file konfigurasi tersedia.

## 5. Database migration

- Migration tersimpan dalam version control.
- Jalankan pada staging lebih dahulu.
- Backup/restore plan harus tersedia sebelum migration berisiko.
- Jalankan migration produksi dalam urutan release yang terdokumentasi.
- Pastikan aplikasi kompatibel dengan schema selama rollout.
- Hindari destructive migration langsung; gunakan expand-migrate-contract jika diperlukan.

## 6. Cloudflare Access

- Buat Access application khusus untuk `admin.<domain>`.
- Policy hanya mengizinkan identitas admin yang ditunjuk.
- Terapkan metode login yang dipilih dan kebijakan session yang sesuai.
- Pastikan origin tidak dapat diakses langsung tanpa Access.
- Uji login, logout, session expiry, dan denied identity.
- MFA TOTP/passkey aplikasi tetap menjadi persyaratan terpisah yang harus diuji.

## 7. R2 dan custom domains

- Custom domain R2 hanya untuk aset/file publik yang disetujui.
- File paid/private disimpan di bucket privat.
- Jangan menghubungkan private bucket ke public custom domain.
- Uji cache-control, content-type, content-disposition, CORS, dan versi object key.
- File gratis harus dapat diunduh tanpa Worker invocation.
- Signed URL paid file memakai endpoint S3 R2; presigned URL tidak bekerja pada custom domain R2.

## 8. Rollback

- Simpan deployment version/commit yang diketahui stabil.
- Tentukan prosedur rollback Worker dan frontend.
- Rollback aplikasi tidak otomatis me-rollback schema; database perlu strategi kompatibilitas.
- Untuk kerusakan data, gunakan D1 Time Travel atau backup independen yang telah diverifikasi.
- Uji prosedur restore sebelum production launch.

## 9. Pre-launch checklist

- [ ] Domain, DNS, TLS, dan hostname telah dikonfigurasi.
- [ ] Access admin diuji dari sesi browser baru.
- [ ] TOTP dan passkey diuji.
- [ ] D1 migration dan restore diuji.
- [ ] R2 public/private boundaries diuji.
- [ ] Free download tidak memanggil Worker.
- [ ] Paid download signed URL expiry diuji.
- [ ] Payment sandbox dan webhook diuji.
- [ ] Email receipt/delivery diuji.
- [ ] Error monitoring, backup, dan spending/usage alert disiapkan.
- [ ] Privacy policy, terms, refund, dan data retention policy tersedia.
- [ ] Tidak ada fitur yang ditampilkan seolah aktif padahal belum tersedia.
