# AzkiVIP Web

Repositori fondasi untuk **situs portofolio pribadi AzkiVIP**.

Situs ini dirancang untuk menampilkan karya kreatif AzkiVIP — terutama produksi visual Minecraft — bersama proyek-proyek teknologi kreatif pilihan.

## Isi repositori

```text
/
├── assets/
│   ├── images/       # Karya kreator dan aset visual
│   └── icons/        # Ikon SVG untuk brand dan antarmuka
├── AGENTS.md         # Instruksi untuk coding agent
├── DESIGN.md         # Arah visual dan aturan desain
├── README.md         # Gambaran umum repositori
└── ROADMAP.md        # Tahapan implementasi dan kriteria penerimaan
```

## Dokumentasi proyek

- [DESIGN.md](DESIGN.md) — arah brand, prinsip visual, warna, tipografi, layout, dan checklist penerimaan desain.
- [ROADMAP.md](ROADMAP.md) — tahapan implementasi, cakupan, status, dan kriteria penerimaan teknis.
- [AGENTS.md](AGENTS.md) — instruksi khusus repositori untuk coding agent.

## Arah teknis

Roadmap saat ini menetapkan implementasi tanpa framework menggunakan HTML, CSS, dan Vanilla JavaScript. Pertahankan runtime dependencies seminimal mungkin kecuali pemilik proyek secara eksplisit menyetujui perubahan.

Saat ini repositori belum memiliki entry point situs atau aplikasi yang dapat dijalankan. Jangan menganggap perintah preview lokal, build, atau test sudah tersedia sebelum file implementasi ditambahkan.

## Preview lokal

Belum ada entry point situs yang dapat di-preview. Setelah `index.html` ditambahkan, repositori dapat dijalankan melalui server lokal dengan perintah:

```bash
python -m http.server 8000
```

Kemudian buka `http://localhost:8000/` di browser.

## Cakupan proyek

Repositori ini ditujukan untuk portofolio kreator dan proyek-proyek terkait. Layanan backend, akun, commerce, pemrosesan pembayaran, dan unduhan yang dilindungi belum menjadi bagian dari fondasi ini.
