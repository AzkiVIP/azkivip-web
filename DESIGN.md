# Arah Desain — AzkiVIP Web

## 1. Produk dan brand

AzkiVIP Web adalah portofolio pribadi sekaligus ruang digital milik **AzkiVIP**, yaitu identitas kreator — bukan situs agensi atau perusahaan.

Situs ini harus menunjukkan:
- **Fokus utama:** produksi visual Minecraft, termasuk render, thumbnail, karya sinematik, ilustrasi, dan poster.
- **Fokus pendukung:** teknologi kreatif seperti tool Blender, mod Minecraft, utilitas, dan aplikasi web kreatif.
- **Karakter:** profesional, kreatif, teliti, terampil, inovatif, mudah didekati, dan mengutamakan kualitas.

**Brand line:** “Crafted to Stand Out.”

Karya itu sendiri harus menjadi bukti kemampuan yang paling kuat. Hindari kesan seperti startup software generik atau agensi dengan banyak layanan.

## 2. Konsep desain

**Arah: Portofolio kreatif sinematik dengan antarmuka digital-editorial yang terkontrol.**

Gunakan layout yang percaya diri dan diarahkan secara artistik (*art-directed*), serta berikan ruang yang cukup untuk karya unggulan. Antarmuka harus terasa matang dan dirancang dengan cermat, sementara karya visual dapat menggunakan warna, pencahayaan, dan atmosfer yang lebih ekspresif.

Bahasa visual:
- Kreatif, sinematik, elegan, dan mengesankan.
- Fondasi antarmuka yang gelap dan minimal.
- Komposisi kuat, hierarki yang terarah, dan ruang kosong yang digunakan dengan sengaja.
- Tipografi khas serta asimetri terkontrol jika membantu penyampaian cerita.
- Detail yang matang, bukan efek dekoratif.

Jangan membuat setiap bagian terasa dramatis. Bagian yang lebih tenang diperlukan sebagai kontras terhadap karya visual unggulan.

## 3. Prinsip visual

1. **Utamakan karya.** Berikan ruang yang cukup agar render dan proyek dapat dilihat serta dipahami. Jangan menenggelamkannya di balik elemen UI yang terlalu besar.
2. **Hierarki sebelum dekorasi.** Selesaikan layout, tipografi, spacing, dan kontras sebelum menambahkan gradient, shadow, atau motion.
3. **Satu sistem yang konsisten.** Gunakan kembali aturan spacing, tipografi, warna, border, dan interaksi yang sama di seluruh halaman.
4. **Variasi yang disengaja.** Setiap bagian boleh memiliki komposisi berbeda, tetapi keseluruhannya harus tetap terasa sebagai satu brand.
5. **Tidak berlebihan.** Hindari glow, blur, gradient, dan animasi kecuali memang membantu menunjukkan kedalaman, fokus, atau state.
6. **Responsif sejak awal.** Susun ulang konten untuk layar sempit; jangan hanya mengecilkan layout desktop.
7. **Performa adalah bagian dari kualitas.** Prioritaskan loading yang cepat, gambar yang dioptimalkan, dan interaksi yang ringan.

## 4. Sistem warna

Gunakan token brand berikut sebagai titik awal:

| Token | Hex | Penggunaan |
|---|---|---|
| Primary accent | `#3B82F6` | Aksen interaktif utama dan penekanan terpilih |
| Secondary accent | `#60A5FA` | Hover, penekanan ringan, dan aksen pendukung |
| Background | `#08090B` | Background utama halaman |
| Surface | `#141518` | Card, permukaan navigasi, dan panel |
| Surface raised | `#1C1D21` | Elemen yang ditinggikan dan permukaan hover |
| Surface elevated hover | `#25272D` | Permukaan hover/active yang lebih kuat |
| Text | `#F8FAFC` | Teks utama |
| Muted text | `#94A3B8` | Teks sekunder dan metadata |
| Border | `#27282C` | Pemisah dan outline standar |
| Strong border | `#353840` | Batas elemen yang perlu lebih terlihat |
| Success | `#22C55E` | Feedback keberhasilan |
| Warning | `#F59E0B` | Feedback peringatan |
| Error | `#EF4444` | Feedback kesalahan |

### Aturan warna

- Pertahankan antarmuka yang sebagian besar netral; biru adalah aksen, bukan treatment background untuk setiap bagian.
- Jangan memaksakan pencahayaan biru, overlay biru, atau gradient biru pada karya portofolio.
- Pertahankan color grading dan tujuan visual asli dari setiap karya.
- Gunakan warna status semantik hanya untuk feedback status yang benar-benar ada.
- Pastikan kontras teks, kontrol, border, dan indikator fokus tetap mudah dibaca.
- Jangan menggunakan ungu sebagai aksen brand sekunder.

## 5. Tipografi

- **Heading dan display:** Space Grotesk.
- **Body, kontrol, dan teks pendukung:** Inter.
- Gunakan skala tipografi yang jelas dengan jumlah ukuran dan weight yang terukur.
- Headline boleh berukuran besar, tetapi jangan sampai bersaing dengan karya visual unggulan.
- Teks body harus nyaman dibaca dengan panjang baris yang terkendali.
- Gunakan sentence case untuk label dan aksi antarmuka.
- Hindari penggunaan banyak font family yang tidak saling berkaitan atau treatment tipografi dekoratif.

Jika file font pilihan tidak tersedia secara lokal, gunakan fallback sans-serif yang sesuai dan pertahankan hierarki yang dimaksud. Jangan menambahkan dependency font sebelum memeriksa batasan proyek.

## 6. Layout dan komposisi

- Gunakan container konten dan skala spacing yang konsisten di seluruh halaman.
- Karya visual unggulan dapat menggunakan komposisi editorial yang lebih besar jika sesuai.
- Gunakan layout asimetris ketika dapat menciptakan focal point yang jelas; jangan menjadikan asimetri sekadar gimmick.
- Gunakan grid untuk koleksi karya dan proyek, dengan proporsi card yang sesuai konten.
- Buat transisi antarbagian tetap jelas melalui spacing, alignment, separator yang halus, atau perubahan background.
- Hindari deretan card identik yang berulang jika terdapat format galeri atau layout unggulan yang lebih sesuai.
- Pastikan navigasi mudah dipahami dan tetap menjadi elemen sekunder dibandingkan konten.

### Perilaku responsif

- **Desktop:** manfaatkan lebar layar untuk komposisi yang kuat dan karya visual berukuran lebih besar.
- **Tablet:** kurangi jumlah kolom dan sesuaikan keseimbangan teks/karya sebelum elemen terasa sesak.
- **Mobile:** prioritaskan konten yang mudah dibaca, kontrol yang nyaman disentuh, dan karya visual yang tetap jelas; susun ulang layout secara sengaja.
- Cegah horizontal overflow pada seluruh ukuran layar yang didukung.
- Hormati preferensi reduced motion.

Breakpoint dan nilai spacing yang pasti ditentukan saat implementasi dibuat. Jangan menciptakan skala token yang kompleks terlalu dini.

## 7. Konten dan arsitektur informasi

Situs ini adalah portofolio kreator. Fokus pengalaman utama pada:

- **Home:** pengenalan singkat, karya pilihan, fokus kreatif, proyek unggulan, tentang kreator, dan aksi kontak yang jelas.
- **Works:** entri portofolio visual, terutama render Minecraft dan karya kreatif lainnya.
- **Projects:** tool, mod, aplikasi, dan eksperimen teknis.
- **Support:** cara yang jelas untuk mendukung kreator, terpisah dari pemesanan produk atau layanan pelanggan.
- **Links:** tujuan yang berguna untuk profil dan platform eksternal; tidak harus menjadi item navigasi utama.

Jangan memberi kesan bahwa fitur, produk, layanan, atau integrasi yang belum selesai sudah tersedia. Gunakan karya nyata jika memungkinkan dan bedakan placeholder dari konten yang telah dipublikasikan.

## 8. Komponen dan gaya interaksi

- Gunakan komponen reusable dari repositori jika tersedia di lingkungan kerja; jangan membuat ulang komponen yang sudah ada hanya untuk menghindari API-nya.
- Jadikan styling komponen sebagai acuan utama tampilan komponen. Styling halaman seharusnya mengatur komposisi dan layout, bukan diam-diam mengganti desain visual komponen.
- Definisikan variant secara eksplisit dan kelola pada komponen yang memilikinya.
- Elemen interaktif memerlukan state hover, focus, active, disabled, dan loading yang terlihat jika relevan.
- Gunakan semantic HTML dan kontrol yang dapat diakses melalui keyboard.
- Buat navigasi dan call to action mudah dikenali tanpa mengubah setiap link menjadi tombol yang terlalu menonjol.
- Hindari corner rounding berlebihan; gunakan radius secara konsisten dan dengan tujuan yang jelas.
- Jangan menjadikan glassmorphism sebagai treatment permukaan default.

Kumpulan komponen yang sebelumnya tersimpan di repositori ini telah dihapus atas permintaan pemilik. Salinan lokal yang telah diunduh hanya boleh digunakan jika tersedia di lingkungan pengembangan saat ini; jangan menganggapnya masih ada di repositori.

## 9. Motion dan efek

- Motion harus membantu menjelaskan hierarki, perubahan state, atau transisi — bukan sekadar dekorasi setiap elemen.
- Utamakan transisi singkat dan halus untuk kontrol serta perubahan kecil pada antarmuka.
- Simpan motion sinematik yang lebih besar untuk momen storytelling tertentu.
- Hindari scroll hijacking, animasi looping terus-menerus, parallax yang berlebihan, dan motion yang menunda akses ke konten.
- Dukung `prefers-reduced-motion`.
- Jangan menggunakan glow atau blur untuk menutupi kontras atau hierarki yang lemah.

## 10. Arah aset

Aset yang tersedia tersimpan di:
- `assets/images/`
- `assets/icons/`

Periksa setiap aset sebelum menentukan perannya. Nama file hanyalah petunjuk, bukan bukti tujuan penggunaannya.

Aturan aset:
- Utamakan karya asli kreator dibandingkan stock image atau ilustrasi generik.
- Pertahankan aspect ratio gambar dan hindari cropping yang merusak komposisi.
- Gunakan format gambar web dengan ukuran yang sesuai dan telah dikompresi.
- Berikan alternative text yang bermakna untuk gambar informatif; gunakan alt text kosong untuk gambar dekoratif murni.
- Gunakan ikon SVG yang tersedia jika sesuai; jangan menggambar ulang brand mark yang sudah ada.
- Crown adalah simbol utama brand. Karakter Minecraft milik kreator dapat membantu pengenalan identitas, tetapi tidak boleh menggantikan karya sebagai fokus utama.

## 11. Hal yang harus dihindari

- Template SaaS atau agensi generik.
- Gradient ungu dan glow biru-ungu generik.
- Glass card di mana-mana, blur berlebihan, dan corner rounding berlebihan.
- Decorative blob, bentuk mengambang acak, dan grid ikon tanpa makna.
- Bagian yang terlalu padat, kumpulan card berlebihan, dan layout identik yang berulang.
- Animasi yang tidak diperlukan atau efek visual yang berat.
- Memaksakan satu color grading atau gaya pencahayaan pada semua karya.
- Membuat situs terlihat seperti perusahaan atau agensi, bukan portofolio kreator individu.

## 12. Checklist penerimaan desain

Sebelum sebuah halaman dianggap siap secara visual, periksa:

- [ ] Halaman dengan jelas merepresentasikan portofolio kreator pribadi.
- [ ] Hierarki visual memudahkan pengunjung menemukan dan melihat karya.
- [ ] Palet warna, tipografi, spacing, dan surface konsisten.
- [ ] Biru digunakan sebagai aksen yang terkontrol, bukan dipaksakan ke setiap visual.
- [ ] Komponen mempertahankan styling dan variant yang dimilikinya.
- [ ] Layout desktop, tablet, dan mobile disusun secara sengaja.
- [ ] Keyboard focus, kontras, dan perilaku reduced motion telah dipertimbangkan.
- [ ] Gambar telah dioptimalkan dan memiliki alternative text yang sesuai.
- [ ] Desain menghindari pola generik yang disebutkan di atas.
- [ ] Halaman telah diperiksa secara visual di browser pada ukuran viewport yang mewakili.

---

Dokumen ini menetapkan arah visual. `ROADMAP.md` tetap menjadi acuan utama untuk tahapan implementasi dan progres teknis.
