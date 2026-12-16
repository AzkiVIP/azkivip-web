# AzkiVIP Web — Implementation Roadmap

Dokumen ini adalah satu-satunya sumber urutan teknis, status tahap, daftar komponen, dan acceptance criteria untuk repository component library AzkiVIP Web.

**Scope saat ini:** component catalog dan reusable UI components. Dokumen ini bukan klaim bahwa website portofolio lengkap, backend, commerce, atau payment integration sudah diimplementasikan.

## Aturan pengelolaan

- Ubah status hanya setelah memeriksa kode yang benar-benar ada.
- Jangan menandai tahap selesai hanya karena komponen sudah memiliki preview; verifikasi API, interaksi, aksesibilitas, dan acceptance criteria.
- Perubahan urutan harus disertai alasan dan dicatat pada Change Log.
- Brand tokens mengikuti `references/AzkiVIP-Brand-Foundation-v2.5.md` pada repository dokumentasi.
- Frontend component library menggunakan HTML, CSS, dan Vanilla JavaScript tanpa framework.

## Stage 0 — Repository foundation

**Scope**
- Struktur repository dan component catalog.
- Entry showcase.
- Pemisahan CSS dan JavaScript.
- Design tokens dan base styles.
- Mekanisme load/render komponen.

**Acceptance**
- Komponen memiliki file dan struktur yang konsisten.
- Preview dapat dimuat melalui HTTP.
- Loader memvalidasi template/style yang diperlukan.
- Tidak ada framework frontend.

## Stage 1 — Core UI

**Components**
- Design tokens, reset/base styles.
- Container dan Section/layout primitives.
- SectionHeading.
- Button dan IconButton.
- Badge dan Divider.
- Navbar dan MobileNavbar.
- Footer.
- Breadcrumb bila dibutuhkan pada pola halaman awal.

**Acceptance**
- API komponen terdokumentasi.
- Variants/sizes hanya tersedia bila relevan.
- Navigasi desktop/mobile memakai sumber item yang konsisten.
- Fokus keyboard terlihat dan interaksi dasar berfungsi.
- Tidak ada framework.

## Stage 2 — Home components

**Components**
- HeroSection dan CharacterVisual.
- WorkCard.
- FocusCard dan FocusConnector.
- ProjectCard.
- CTASection.
- SocialLinks dan BrandLogo bila belum tercakup pada Stage 1.

**Acceptance**
- Komponen mengikuti desain Home yang diberikan pengguna.
- Konten nyata dan placeholder dapat dibedakan.
- Layout responsif.
- Jangan membangun seluruh halaman Home pada tahap component-only ini.

## Stage 3 — Content components

**Components**
- Gallery / MediaFrame.
- ProductCard dan ProductPreview.
- Tabs dan Accordion.
- Komponen listing/detail yang benar-benar diperlukan.

**Acceptance**
- Komponen memiliki API sesuai fungsi.
- Empty, loading, dan error state ditambahkan bila memang relevan.
- Komponen tidak memperkenalkan fitur di luar kebutuhan yang disetujui.

### Shared listing utilities

**Components**
- Pagination — previous/numbered/next controls with an emitted page-change event; data fetching remains the responsibility of the consuming page.
- EmptyState — reusable empty/no-results presentation with optional action link.

**Acceptance**
- Pagination exposes the selected page accessibly and emits a bubbling `paginationchange` event.
- EmptyState supports title, description, and an optional action link.
- Neither component assumes a specific data source or route.

## Stage 4 — Commerce components

**Components**
- PriceDisplay.
- FormField.
- OrderSummary.
- CheckoutForm dan PaymentMethod.
- PurchaseStatus dan DownloadButton.
- CartItem/QuantitySelector hanya jika keputusan cart mendukungnya.

**Acceptance dan batas keamanan**
- UI tidak memproses pembayaran atau menentukan hak download.
- Validasi pembayaran, entitlement, dan akses file harus dilakukan melalui backend aman.
- Jangan aktifkan transaksi nyata sebelum provider, merchant eligibility, backend, dan verifikasi keamanan dipastikan.

## Stage 5 — Page assembly

**Pages**
- Home.
- Works.
- Projects listing dan project detail.
- Support.
- Store dan Product detail.
- Links.
- Account, Checkout, dan Legal hanya sesuai kesiapan fitur serta keputusan yang telah dikunci.

**Acceptance**
- Halaman dirakit dari komponen yang sudah diverifikasi.
- Navigasi mengikuti keputusan produk: Home, Projects, Works, Support.
- Links dapat tersedia sebagai halaman tanpa menjadi item navigasi utama.
- Support tetap terpisah dari order produk dan customer service.

## Stage 6 — Quality pass

**Scope**
- Responsive desktop/tablet/mobile.
- Accessibility dan keyboard interaction.
- Hover, focus, disabled, loading, error, dan empty states sesuai fungsi.
- Verifikasi visual terhadap desain referensi.
- Pengecekan konsistensi dan regresi komponen.

**Acceptance**
- Tidak ada layout overflow yang diketahui pada breakpoint yang diuji.
- Interaksi utama dapat digunakan dengan keyboard.
- Reduced-motion dihormati.
- Hasil diuji pada browser yang ditargetkan dan temuan dicatat.

## Stage 7 — Backend, commerce, and deployment

**Scope**
- Putuskan dan implementasikan API, database, payment provider, webhook, entitlement, private storage, hosting, dan monitoring.
- Pengujian keamanan dan end-to-end.
- Deployment dan production verification.

**Acceptance**
- Secret hanya berada di server.
- Status pembayaran diverifikasi melalui sumber resmi/provider notification.
- Akses produk premium dilindungi oleh entitlement dan signed URL yang sesuai.
- Uji end-to-end dan security checks lulus sebelum transaksi nyata diaktifkan.

## Status pengerjaan

Status tiap stage belum ditetapkan dalam dokumen ini. Tandai progress setelah audit kode terhadap acceptance criteria; jangan menyimpulkan status hanya dari keberadaan file atau preview.

## Change Log

### 2026-12-16
- Membuat roadmap teknis sebagai sumber tunggal Stage 0–7 setelah referensi sebelumnya menunjuk ke file yang belum tersedia.
- Menyelaraskan urutan dengan spesifikasi component library dan keputusan navigasi yang berlaku.
