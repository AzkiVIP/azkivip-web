# Security Baseline

**Status:** persyaratan keamanan target; belum diimplementasikan atau diaudit.

## 1. Threat model ringkas

Aset yang perlu dilindungi:
- Akun dan sesi admin.
- Draft dan konten yang belum dipublikasikan.
- File produk berbayar.
- Order, email pelanggan, transaksi, dan webhook.
- R2 credentials, payment secrets, signing keys, dan deployment secrets.

Ancaman utama:
- Pengambilalihan akun admin.
- Bypass Cloudflare Access atau otorisasi API.
- Kebocoran file privat melalui URL publik/cache.
- Pemalsuan webhook atau replay event.
- Penyalahgunaan upload.
- Kebocoran secret/log dan kesalahan konfigurasi.
- CSRF, XSS, injection, IDOR, brute force, dan abuse endpoint.

## 2. Admin access dan MFA

Lapisan akses:
1. Cloudflare Access membatasi hostname admin ke identitas/email yang diizinkan.
2. Aplikasi memverifikasi identitas Access dari mekanisme yang didukung Cloudflare, bukan header yang dapat dipalsukan dari internet.
3. Aplikasi menerapkan sesi admin dan authorization untuk setiap action.
4. MFA aplikasi wajib mendukung dua metode: TOTP dan passkey/WebAuthn.

Ketentuan:
- Hanya admin yang ditunjuk yang dapat masuk; tidak ada public registration.
- Google login dan email one-time code dapat menjadi metode sign-in sesuai konfigurasi identity provider.
- Email OTP login tidak dianggap sebagai faktor MFA tambahan secara otomatis.
- TOTP secret disimpan terenkripsi dan tidak pernah ditampilkan ulang.
- Passkey/WebAuthn harus memvalidasi origin, RP ID, challenge, signature, dan counter/credential state sesuai standar.
- Recovery code dibuat sekali, ditampilkan sekali, dan disimpan dalam bentuk hash.
- MFA enrollment, reset, dan recovery harus diaudit.
- Perubahan email/identity provider dan penghapusan faktor MFA memerlukan re-authentication.
- Jangan mengunci pemulihan akun hanya pada satu perangkat.

Cloudflare Access dan MFA aplikasi memiliki konfigurasi serta cakupan berbeda. Jangan menganggap Access otomatis menyediakan passkey/TOTP aplikasi tanpa verifikasi kemampuan dan konfigurasi produk yang dipilih.

## 3. Customer account security

- Customer account dibuat otomatis setelah pembayaran produk atau dukungan berhasil; jangan menyediakan public account creation yang memungkinkan klaim order orang lain.
- Verifikasi kepemilikan email sebelum mengaktifkan akses akun atau mengaitkan order/entitlement ke akun yang sudah ada.
- Email yang sama tanpa verifikasi bukan bukti bahwa dua order/identitas boleh digabung.
- Customer sessions harus memakai cookie `HttpOnly`, `Secure`, dan `SameSite` yang sesuai; simpan token sesi dalam bentuk hash bila memakai session token opaque.
- Challenge verifikasi/login harus singkat masa berlakunya, sekali pakai, disimpan sebagai hash, memiliki batas percobaan, dan dilindungi rate limit.
- Authorization untuk My Products harus memeriksa account ownership di server pada setiap request; jangan menerima `customer_account_id` dari client sebagai bukti kepemilikan.
- Customer auth terpisah dari admin auth dan kewajiban MFA admin. Metode autentikasi pelanggan belum diputuskan.
- Setelah 24 bulan tanpa aktivitas akun terautentikasi yang bermakna, akun dapat dinonaktifkan setelah pemberitahuan. Pengguna dapat memperpanjang masa aktif melalui tindakan terautentikasi.
- Deactivation mencabut sesi dan memblokir login normal, tetapi tidak menghapus order, payment records, atau entitlement. Reaktivasi memerlukan verifikasi email.
- Tetapkan jadwal pemberitahuan, prosedur reaktivasi, dan retensi data pribadi sebelum production.

## 4. Session dan authorization

- Gunakan cookie `HttpOnly`, `Secure`, dan `SameSite` yang sesuai.
- Rotasi session ID setelah login dan perubahan privilege.
- Terapkan idle timeout dan absolute lifetime.
- Logout harus mencabut sesi server-side.
- Lindungi state-changing request dari CSRF.
- Cek role/permission pada setiap endpoint admin.
- Jangan mempercayai role atau email dari body request.
- Verifikasi identity header/token Access sesuai dokumentasi resmi.
- Jangan izinkan direct origin bypass yang melewati Access policy.

## 5. Data dan secrets

- TLS untuk seluruh koneksi publik.
- Secret hanya melalui Cloudflare secret bindings atau secret manager.
- Pisahkan secret development, staging, dan production.
- Rotasi credential jika ada indikasi kebocoran.
- Redaksi email, token, signed URL, webhook secrets, dan payload sensitif dari log.
- Jangan memasukkan secret ke repository, frontend bundle, atau error message.
- Terapkan minimisasi data pribadi dan kebijakan retensi.
- Gunakan prepared statements/ORM parameterization.

## 6. Payment security

- Gunakan integrasi checkout Midtrans yang dipilih setelah metode/produk Midtrans diverifikasi.
- Verifikasi notifikasi Midtrans sesuai dokumentasi resminya; jangan mengandalkan redirect browser.
- Jangan menangani atau menyimpan data kartu.
- Verifikasi webhook signature dan payload sesuai provider.
- Validasi amount, currency, merchant, order reference, dan status.
- Terapkan unique event ID/idempotency.
- Jangan mengandalkan query parameter atau halaman sukses browser.
- Refund, dispute, dan chargeback harus mengubah status order serta entitlement.
- Catat setiap perubahan status finansial.

## 7. File upload dan storage

- Allowlist extension dan MIME; verifikasi magic bytes.
- Terapkan batas ukuran, rate limit, checksum, dan nama object acak.
- Jangan mengeksekusi file upload atau mengekstrak arsip secara otomatis.
- File masuk staging/quarantine sebelum approved.
- Public bucket/domain hanya untuk file yang memang publik.
- Paid/private objects berada pada bucket privat.
- Cegah path traversal dan overwrite object yang tidak diizinkan.
- Tetapkan Content-Disposition dan Content-Type dengan benar.
- Terapkan CORS sesempit mungkin.
- Signed URL adalah bearer token; expiry pendek dan jangan pernah dicatat.
- Signed URL R2 berlaku sampai expiry dan tidak bisa dianggap langsung revoked setelah diterbitkan.

## 8. Web application security

- Encode output dan sanitasi rich text berdasarkan allowlist.
- Terapkan CSP, HSTS, frame protections, dan content-type protections setelah diuji terhadap aplikasi.
- Hindari `dangerouslySetInnerHTML` kecuali sanitasi tepercaya tersedia.
- Validasi redirect destination agar tidak menjadi open redirect.
- Terapkan rate limit dan abuse monitoring.
- Gunakan dependency lockfile dan audit dependency berkala.
- Hindari menyimpan access token pada localStorage.
- Batasi CORS ke origin yang diperlukan.
- Gunakan request ID untuk tracing tanpa memasukkan data rahasia.

## 9. Audit dan incident response

Audit log minimal mencakup:
- Login, logout, MFA enrollment/reset/recovery.
- Perubahan konten dan publish/unpublish.
- Upload, approval, dan penghapusan aset.
- Perubahan harga/katalog.
- Order status, payment event, refund, dan entitlement revoke.
- Perubahan konfigurasi keamanan.

Jika terjadi insiden:
1. Batasi akses/disable credential yang terdampak.
2. Rotasi secrets dan revoke sesi/token.
3. Pertahankan audit log dan bukti yang relevan.
4. Periksa payment, storage, dan database untuk perubahan tidak sah.
5. Pulihkan dari backup yang diverifikasi bila diperlukan.
6. Dokumentasikan dampak dan tindakan korektif.

## 10. Security release gate

- [ ] MFA TOTP dan passkey diuji pada perangkat/browser yang didukung.
- [ ] Admin tidak dapat diakses tanpa Access policy.
- [ ] API memverifikasi identitas dan authorization per action.
- [ ] CSRF, XSS, IDOR, injection, dan rate-limit checks lulus.
- [ ] Midtrans webhook signature/notification validation dan idempotency diuji.
- [ ] Customer email verification mencegah account/order takeover dan salah-link antar akun.
- [ ] My Products menerapkan ownership check server-side dan diuji terhadap IDOR.
- [ ] Customer login challenge, rate limit, session revocation, dan deactivation flow diuji.
- [ ] Akun 24 bulan tidak aktif dapat diperpanjang; deactivation tidak menghapus entitlement.
- [ ] File privat tidak dapat diakses melalui public custom domain.
- [ ] Upload validation diuji dengan file malformed dan MIME spoofing.
- [ ] Secret tidak muncul di source, bundle, atau log.
- [ ] Backup restore dan session revocation diuji.
