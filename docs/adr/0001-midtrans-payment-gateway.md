# ADR 0001: Midtrans sebagai Payment Gateway

- **Status:** Accepted
- **Tanggal:** 2026-12-19
- **Scope:** Pembayaran produk digital, layanan kreatif, dan support/donasi.

## Context

AzkiVIP Web membutuhkan payment gateway untuk memproses transaksi. Pemilik proyek telah memilih Midtrans.

## Decision

Gunakan Midtrans sebagai payment gateway. Integrasi checkout harus menggunakan produk/API Midtrans yang dipilih setelah kebutuhan dan dokumentasi resmi diverifikasi.

Semua status pembayaran harus diverifikasi di backend melalui notifikasi/webhook Midtrans. Browser redirect atau halaman sukses tidak menjadi bukti pembayaran.

## Consequences

- Payment provider bukan lagi TBD.
- Detail produk/API checkout, metode pembayaran yang diaktifkan, currency, merchant configuration, dan credential tetap TBD sampai dipilih dan diverifikasi.
- Webhook wajib memvalidasi signature sesuai dokumentasi resmi, order reference, nominal, currency, merchant/account, serta status.
- Event processing harus idempotent.
- Jangan menyimpan data kartu atau secret provider di frontend/repository/log.
- Refund, dispute, chargeback, dan expiry perlu dipetakan ke state order dan entitlement.

## References

- docs/ARCHITECTURE.md
- docs/API.md
- docs/SECURITY.md
- docs/DEPLOYMENT.md
