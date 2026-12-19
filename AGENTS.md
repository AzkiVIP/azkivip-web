# Instruksi untuk Agen

## Cakupan proyek
- Repositori ini merupakan fondasi situs portofolio pribadi AzkiVIP.
- Baca `README.md`, `ROADMAP.md`, dan `DESIGN.md` sebelum melakukan perubahan struktural atau visual.
- `ROADMAP.md` menjadi acuan tahapan implementasi dan progres; `DESIGN.md` menjadi acuan arah visual.
- Jangan menggambarkan AzkiVIP sebagai agensi atau perusahaan.

## Kondisi repositori saat ini
- Pertahankan isi `assets/images/` dan `assets/icons/` kecuali tugas secara eksplisit meminta perubahan.
- Direktori `components/` sebelumnya sengaja dihapus. Jangan menganggap file atau loader di dalamnya masih tersedia.
- Saat ini belum ada entry point halaman, source aplikasi, package manifest, build script, maupun test suite. Periksa isi repositori sebelum menentukan perintah atau arsitektur.

## Batasan implementasi
- Ikuti arah implementasi tanpa framework menggunakan HTML, CSS, dan Vanilla JavaScript sesuai `ROADMAP.md`, kecuali pemilik proyek secara eksplisit mengubahnya.
- Minimalkan runtime dependencies. Jangan menambahkan framework atau library tanpa menjelaskan kebutuhan konkretnya.
- Gunakan kembali komponen yang telah diunduh pemilik hanya jika komponen tersebut benar-benar tersedia di lingkungan kerja; pertahankan API dan styling-nya.
- Pisahkan komposisi halaman dari styling komponen reusable. Jangan menimpa bagian internal komponen menggunakan CSS tingkat halaman.
- Jangan menambahkan backend, commerce, pembayaran, akun, atau fitur hak akses unduhan kecuali cakupan terkait telah disetujui dalam roadmap.

## Desain dan kualitas
- Ikuti `DESIGN.md`; periksa aset yang tersedia alih-alih menebak fungsi atau tujuan penggunaannya.
- Prioritaskan komposisi responsif, aksesibilitas, performa gambar, dan dukungan reduced motion.
- Jangan mengklaim verifikasi visual atau fungsional jika pemeriksaan browser atau pengujian yang relevan belum benar-benar dijalankan.
- Pastikan path yang diubah dan perintah yang digunakan sesuai dengan kondisi repositori sebelum mendokumentasikan atau menjalankannya.
