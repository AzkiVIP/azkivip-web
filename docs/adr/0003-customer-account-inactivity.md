# ADR 0003: Customer Account Inactivity Lifecycle

- **Status:** Accepted
- **Tanggal:** 2026-12-19
- **Scope:** Akun pelanggan.

## Context

Akun pelanggan yang tidak digunakan dalam waktu lama perlu memiliki kebijakan lifecycle. Pemilik proyek menetapkan periode 24 bulan dan ingin pengguna dapat memperpanjang masa aktif.

## Decision

- Akun menjadi eligible untuk deactivation setelah 24 bulan tanpa aktivitas akun terautentikasi yang bermakna.
- Aktivitas yang memperbarui last_activity_at mencakup login berhasil dan tindakan eksplisit Keep My Account. Page view publik dan email terkirim bukan aktivitas.
- Kirim pemberitahuan sebelum deactivation. Lead time, frekuensi pengingat, dan kanal pemberitahuan masih TBD.
- Pengguna dapat memperpanjang masa aktif melalui tindakan terautentikasi Keep My Account.
- Deactivation mencabut sesi aktif dan memblokir login normal.
- Deactivation tidak menghapus order, payment records, atau entitlement produk.
- Reactivation memerlukan verifikasi email.
- Penghapusan/anonymization data pribadi diatur terpisah berdasarkan kebijakan retensi dan kewajiban hukum; 24 bulan bukan perintah untuk menghapus seluruh data transaksi.

## Consequences

- Implementasi memerlukan pencatatan last_activity_at dan job terjadwal untuk mendeteksi akun eligible.
- Sistem harus mengirim reminder dan mendukung Keep My Account.
- Operasional harus menyediakan reactivation flow yang diaudit.
- Data transaksi dan hak akses tidak boleh hilang hanya karena inactivity.

## References

- REQUIREMENTS.md (BR-010–BR-012)
- docs/DATABASE.md
- docs/API.md
- docs/SECURITY.md
- docs/OPERATIONS.md
