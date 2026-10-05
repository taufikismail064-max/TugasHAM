# CIVICSPACE — Interactive PPKn Learning Platform

> "Belajar PPKn. Berpikir Kritis. Menjadi Warga Negara Aktif."

Prototype platform belajar PPKn interaktif untuk SMP (VII–IX) dan SMA/SMK/MA (X–XII).
Dibuat dengan HTML5, CSS3, dan JavaScript vanilla. Tidak butuh backend atau Node.js.

## Cara menjalankan
Buka `index.html` langsung di browser (klik dua kali). Semua progres disimpan di `localStorage`.

## Struktur
```
civicspace/
├── index.html            Landing page, Tentang, Sumber
├── dashboard.html        Dashboard & Progress (level, XP, badge, streak, learning path)
├── materi.html           Learning path + daftar materi (jalur jenjang / lihat semua)
├── materi-detail.html    01 Explore · 02 Visualize · 03 Real Life · 04 Think · 05 Quiz · 06 Reflect
├── kuis.html             Kuis per kategori, campuran, dan HOTS (5 tipe soal)
├── challenge.html        Today's Challenge + 24 challenge
├── aktivitas.html        Civic Case, Think Like a Citizen, Mini Game, Simulasi, Debat,
│                         Timeline Pancasila, Explore Indonesia, Civic Figures
├── profil.html           My Civic Profile, badge, achievement timeline, jurnal, ekspor/impor/reset
├── css/                  style.css · animation.css · responsive.css
├── js/
│   ├── data.js           Kategori, sumber, timeline, 37 materi (19 SMP, 18 SMA)
│   ├── data-quiz.js      102 soal (mc, tf, match, case, hots)
│   ├── data-activity.js  20 Civic Case, 12 HOTS, 24 challenge, 7 wilayah, 9 tokoh, game, simulasi, debat
│   ├── storage.js        State + localStorage (dengan fallback memori)
│   ├── progress.js       Progres materi, learning path, overall progress, streak, daily challenge
│   ├── gamification.js   XP, 6 level, 10 badge (anti-dobel XP)
│   ├── quiz.js           Mesin kuis yang dapat dipakai ulang
│   ├── app.js            Navbar, footer, pencarian, onboarding, modal, notifikasi XP/badge
│   ├── icons.js          Subset ikon Lucide (ISC) — lokal, bekerja offline
│   └── pages/*.js        Renderer tiap halaman
└── assets/
```

## Menambah konten
- Materi baru: tambahkan objek di `MATERI` (`js/data.js`) dengan `level: "SMP"` atau `"SMA"`.
- Soal: tambahkan di `js/data-quiz.js`; isi `m` dengan id materi agar muncul di mini kuis materi.
- Ikon UI baru: jalankan ulang generator subset Lucide atau ganti `js/icons.js` dengan build Lucide UMD.

Konten diringkas untuk pembelajaran; rujuk sumber resmi (BPIP, MK, DPR, Komnas HAM, KPU, JDIH) untuk teks peraturan lengkap.
