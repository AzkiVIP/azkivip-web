# ADR 0002: Automatic Customer Account Provisioning

- **Status:** Accepted
- **Tanggal:** 2026-12-19
- **Scope:** Pembelian produk digital dan support/donasi.

## Context

Registrasi manual sebelum checkout menambah friksi. Pemilik proyek memilih akun pelanggan yang dibuat otomatis setelah pembelian produk atau support/donasi berhasil.

## Decision

- Pengunjung dapat browsing dan checkout tanpa membuat akun terlebih dahulu.
- Setelah backend memverifikasi pembayaran produk atau support melalui Midtrans, sistem membuat akun pelanggan baru atau menyiapkan pengaitan ke akun yang sudah ada.
- Kepemilikan email wajib diverifikasi sebelum akun dapat digunakan atau order/entitlement diklaim. Jika belum diverifikasi, simpan account/order claim dalam status pending.
- Email terverifikasi yang sama mengarah ke satu akun pelanggan; jangan menggabungkan akun hanya berdasarkan email yang belum diverifikasi.
- Pembelian produk membuat entitlement yang tampil di My Products.
- Support/donasi membuat atau mengaitkan akun dan mencatat transaksi dukungan, tetapi tidak otomatis memberikan entitlement produk.
- Apakah order layanan juga membuat customer account belum diputuskan.

## Consequences

- Customer account berbeda dari admin identity.
- Customer authentication method dan recovery masih TBD.
- Akun yang telah ada harus dipakai kembali, bukan membuat duplikat.
- Payment success dan email verification adalah dua kondisi berbeda: pembayaran dapat terverifikasi sebelum account claim selesai.
- Email receipt dan recovery tetap tersedia, tetapi bukan satu-satunya tempat menyimpan hak akses produk.

## References

- REQUIREMENTS.md (BR-006–BR-014)
- docs/ARCHITECTURE.md
- docs/DATABASE.md
- docs/API.md
- docs/SECURITY.md
