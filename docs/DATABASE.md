# Database Specification

**Status:** logical schema proposal; belum ada migration atau database aktif.  
**Target:** Cloudflare D1 + Drizzle ORM.

## 1. Prinsip data

- Gunakan primary key opaque (UUID/ULID) dan foreign key yang konsisten.
- Simpan waktu sebagai UTC Unix milliseconds atau format ISO 8601 yang konsisten; pilih satu saat implementasi.
- Uang disimpan sebagai integer minor units, bukan floating point. Simpan kode mata uang ISO 4217.
- Simpan status sebagai enum/string terbatas yang divalidasi di aplikasi.
- Jangan simpan data kartu pembayaran.
- Akun pelanggan dibuat otomatis setelah pembayaran produk atau dukungan berhasil dan kepemilikan email diverifikasi.
- Jangan menyimpan data autentikasi pelanggan sebelum metode login dipilih; secret/credential harus mengikuti desain keamanan metode tersebut.
- Simpan hanya data pribadi yang diperlukan untuk order, receipt, dan delivery.
- Semua perubahan penting harus memiliki audit trail.

## 2. Entitas inti

### Content dan portfolio

| Tabel | Fungsi | Field utama |
|---|---|---|
| `works` | Karya portofolio | id, slug, status, featured, published_at, sort_order |
| `work_translations` | Konten bahasa | work_id, locale, title, summary, body, alt_text |
| `projects` | Proyek teknologi/produk kreatif | id, slug, status, repository_url, demo_url |
| `project_translations` | Teks proyek per bahasa | project_id, locale, title, description |
| `content_revisions` | Riwayat revisi | id, entity_type, entity_id, revision, snapshot_json, created_at |

Status konten minimal: `draft`, `published`, `archived`. Public query hanya boleh mengembalikan `published`.

### Media dan file

| Tabel | Fungsi | Field utama |
|---|---|---|
| `assets` | Metadata objek R2 | id, object_key, bucket_class, visibility, mime_type, size_bytes, checksum, status |
| `asset_usages` | Relasi aset ke konten | asset_id, entity_type, entity_id, usage_role |

Visibility: `public`, `private`, `staging`. Status: `pending_review`, `approved`, `rejected`, `deleted`.

Jangan simpan URL signed sebagai data permanen. Simpan object key dan metadata; signed URL dibuat saat diperlukan.

### Produk dan layanan

| Tabel | Fungsi | Field utama |
|---|---|---|
| `products` | Katalog produk digital | id, slug, status, price_minor, currency, download_asset_id |
| `product_translations` | Nama/deskripsi produk | product_id, locale, title, description |
| `services` | Katalog layanan kreatif | id, slug, status, pricing_mode, base_price_minor, currency |
| `service_translations` | Deskripsi layanan | service_id, locale, title, description, brief_schema_json |

Harga dan ketersediaan harus divalidasi ulang di server saat order dibuat. Jangan mempercayai harga dari browser.

### Order, pembayaran, dan entitlement

| Tabel | Fungsi | Field utama |
|---|---|---|
| `orders` | Order produk, layanan, atau support | id, order_number, type, customer_account_id (nullable saat awal), customer_email, status, currency, total_minor |
| `order_items` | Snapshot item dan harga | id, order_id, item_type, item_id, title_snapshot, quantity, unit_price_minor, metadata_json |
| `payment_transactions` | Referensi transaksi provider | id, order_id, provider, provider_reference, status, amount_minor, currency |
| `payment_events` | Webhook event untuk idempotency | id, provider, provider_event_id, payload_digest, processed_at |
| `download_entitlements` | Hak akses file berbayar | id, order_item_id, asset_id, status, expires_at, download_limit |
| `download_tokens` | Token akses download | id, entitlement_id, token_hash, expires_at, used_count, revoked_at |

Order type: `product`, `service`, `support`. Order status minimal: `pending`, `paid`, `processing`, `completed`, `cancelled`, `refunded`, `failed`. Definisi transisi final harus ditetapkan bersama payment provider.

Token download disimpan dalam bentuk hash. Token mentah hanya ditampilkan/dikirim satu kali. Jangan mencatat token atau signed URL di log.

### Customer accounts dan access lifecycle

| Tabel | Fungsi | Field utama |
|---|---|---|
| `customer_accounts` | Akun pelanggan otomatis | id, email_normalized, email_verified_at, status, last_activity_at, deactivated_at, created_at, updated_at |
| `customer_auth_challenges` | Tantangan verifikasi/login berumur pendek | id, customer_account_id/email, challenge_hash, purpose, expires_at, consumed_at, attempt_count, created_at |
| `customer_sessions` | Sesi pelanggan | id, customer_account_id, session_token_hash, expires_at, revoked_at, last_seen_at, created_at |

Aturan:
- Satu alamat email terverifikasi mengarah ke satu akun pelanggan; normalisasi email harus konsisten dan tidak boleh menggabungkan akun hanya berdasarkan email yang belum diverifikasi.
- Setelah pembayaran produk atau support berhasil, sistem membuat akun atau mengaitkan order ke akun yang emailnya telah diverifikasi. Jika email belum diverifikasi, akun/claim dapat berada pada status pending dan entitlement tidak boleh ditampilkan kepada sesi yang belum membuktikan kepemilikan email.
- Pembelian produk menghubungkan entitlement ke akun pelanggan agar produk tampil pada My Products. Order support dapat membuat akun tetapi tidak membuat entitlement produk.
- `last_activity_at` diperbarui pada aktivitas akun yang terautentikasi dan bermakna, seperti login berhasil atau tindakan eksplisit Keep My Account. Page view publik dan email terkirim bukan aktivitas akun.
- Setelah 24 bulan sejak `last_activity_at`, akun menjadi eligible untuk dinonaktifkan. Kirim pemberitahuan sebelum penonaktifan; lead time dan frekuensi pengingat ditetapkan sebelum produksi.
- Pengguna dapat memperpanjang masa aktif melalui tindakan terautentikasi; tindakan ini memperbarui `last_activity_at`.
- Penonaktifan mencabut sesi aktif dan memblokir login normal, tetapi tidak menghapus order, payment records, entitlement, atau hak akses produk. Reaktivasi memerlukan verifikasi email.
- Retensi/penghapusan data pribadi di luar status akun mengikuti kebijakan legal dan retensi transaksi yang ditetapkan terpisah.

### Admin identity dan MFA

Identitas utama admin berasal dari Cloudflare Access; aplikasi tetap menyimpan status enrollment faktor MFA dan credential WebAuthn yang dibutuhkan. Customer accounts terpisah dari identitas dan kebijakan MFA admin.

| Tabel | Fungsi | Field utama |
|---|---|---|
| `admin_mfa_factors` | Faktor MFA admin | id, admin_subject, factor_type, secret_ciphertext, credential_id, public_key, sign_count, enabled_at, last_used_at |
| `admin_recovery_codes` | Recovery code sekali pakai | id, admin_subject, code_hash, used_at, created_at |

Satu admin dapat memiliki beberapa passkey. TOTP secret wajib dienkripsi menggunakan key dari secret binding; recovery code hanya disimpan sebagai hash. Credential WebAuthn menyimpan public key dan metadata credential, bukan private key.

### Operasional

| Tabel | Fungsi | Field utama |
|---|---|---|
| `admin_audit_logs` | Aktivitas admin | id, actor, action, entity_type, entity_id, metadata_json, created_at |
| `backup_runs` | Catatan backup terjadwal/manual | id, scope, object_key, status, checksum, created_at |
| `app_settings` | Pengaturan non-secret | key, value_json, updated_at |

Secret provider, API token, dan signing key tidak boleh disimpan dalam `app_settings`; gunakan Cloudflare secrets/environment bindings.

## 3. Relasi penting

- `works` 1:N `work_translations`
- `projects` 1:N `project_translations`
- `assets` N:M konten melalui `asset_usages`
- `products` 1:N `product_translations`
- `services` 1:N `service_translations`
- `orders` 1:N `order_items`
- `orders` 1:N `payment_transactions`
- `payment_events` memiliki unique constraint pada pasangan provider + provider_event_id
- `order_items` 1:N `download_entitlements` bila produk memiliki lebih dari satu file

## 4. Index dan constraint

Implementasi minimal perlu:
- Unique index untuk slug pada masing-masing resource.
- Unique index untuk `(entity_type, entity_id, revision)`.
- Unique index untuk `(provider, provider_event_id)`.
- Index untuk order status + created_at.
- Index untuk customer_email + created_at bila pencarian admin membutuhkannya.
- Index untuk token_hash dan entitlement status/expiry.
- Foreign key dengan aturan delete yang eksplisit; hindari cascade delete pada transaksi dan audit log.
- Constraint amount/quantity tidak negatif dan currency tidak kosong.

## 5. Draft, publish, dan revision

- Draft dapat diedit tanpa mengubah konten publik.
- Publish menyimpan revision baru dan timestamp.
- Unpublish menghapus resource dari public query, bukan menghapus riwayat.
- Perubahan kritis harus memiliki actor dan audit log.
- Gunakan optimistic concurrency (revision/version) agar dua sesi admin tidak diam-diam saling menimpa.
- Preview harus memakai endpoint admin terautentikasi atau preview token berumur pendek.

## 6. Backup dan retensi

Target retensi backup operasional adalah **30 hari dan dapat dikonfigurasi**.

- D1 Time Travel menyediakan point-in-time recovery selama 7 hari pada Workers Free dan 30 hari pada Workers Paid menurut dokumentasi Cloudflare yang diperiksa pada Desember 2026. Jangan menyamakan Time Travel dengan backup independen yang dapat dipindahkan.
- Jika target retensi 30 hari harus dipenuhi pada Workers Free, jadwalkan backup independen/export D1 ke R2; Time Travel Free saja tidak cukup.
- Untuk backup yang independen, jadwalkan export/snapshot D1 ke R2 dan verifikasi restore secara berkala.
- File R2 perlu strategi backup/versioning tersendiri; backup database tidak mencadangkan byte objek.
- Backup harus mencatat checksum, timestamp, scope, status, dan hasil verifikasi.
- Jangan menghapus backup terakhir yang diketahui valid sebelum pengganti diverifikasi.
- Uji pemulihan setidaknya sebelum peluncuran dan setelah perubahan skema besar.

## 7. Data minimization dan lifecycle

- Simpan email pelanggan hanya untuk pemrosesan order, receipt, dan delivery.
- Jangan mengumpulkan alamat fisik jika produk digital/layanan tidak membutuhkannya.
- Tetapkan kebijakan retensi untuk order, transaksi, webhook payload, dan audit log sebelum produksi.
- Hapus atau redaksi data pribadi sesuai kewajiban hukum yang berlaku, tanpa merusak catatan transaksi yang wajib dipertahankan.
- Jangan menganggap backup 30 hari sebagai retensi semua data bisnis.

## 8. Migration

- Semua perubahan skema melalui migration yang tersimpan di version control.
- Uji migration pada database lokal/staging sebelum produksi.
- Migration produksi harus memiliki rencana rollback/restore.
- Jangan mengedit schema produksi secara manual tanpa migration.
- Simpan generated SQL dan schema source secara konsisten.

Referensi D1 Time Travel: https://developers.cloudflare.com/d1/reference/time-travel/\n\n## 9. Belum diputuskan

- Format ID final.
- Zona waktu/format timestamp final.
- Lama retensi order, payment event, dan audit log.
- Kebijakan refund dan entitlement revoke.
- Batas unduhan per order.
- Apakah satu produk dapat memiliki beberapa file/versi.
- Metode autentikasi pelanggan (password, email OTP, passkey, atau kombinasi) dan masa berlaku sesi.
- Jadwal notifikasi sebelum deactivation dan periode reaktivasi.
- Kebijakan retensi/penghapusan data pribadi pelanggan.
