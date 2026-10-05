/* =========================================================
   CIVICSPACE — data.js
   Kategori, sumber belajar, timeline, dan seluruh data materi.
   Setiap materi memiliki level "SMP" atau "SMA" sehingga
   pengalaman belajar kedua jenjang berbeda.
   ========================================================= */
(function (CS) {
  "use strict";

  const CATEGORIES = [
    { id: "pancasila", name: "Pancasila", short: "Pancasila", icon: "⭐", color: "#C99A06",
      desc: "Dasar negara, ideologi, dan pandangan hidup bangsa Indonesia." },
    { id: "konstitusi", name: "UUD 1945 & Konstitusi", short: "Konstitusi", icon: "📜", color: "#2563EB",
      desc: "Hukum dasar yang mengatur negara serta hak dan kewajiban warga." },
    { id: "ham", name: "Hak Asasi Manusia", short: "HAM", icon: "🤝", color: "#0F766E",
      desc: "Hak yang melekat pada setiap manusia beserta kewajiban menghormatinya." },
    { id: "demokrasi", name: "Demokrasi", short: "Demokrasi", icon: "🗳️", color: "#7C3AED",
      desc: "Pemerintahan dari, oleh, dan untuk rakyat — termasuk pemilu dan partisipasi." },
    { id: "bhinneka", name: "Bhinneka Tunggal Ika", short: "Bhinneka", icon: "🌏", color: "#EA580C",
      desc: "Berbeda-beda tetapi tetap satu: keberagaman, toleransi, dan persatuan." },
    { id: "nkri", name: "NKRI", short: "NKRI", icon: "🛡️", color: "#B91C1C",
      desc: "Negara Kesatuan Republik Indonesia, bela negara, dan peran generasi muda." },
    { id: "digital", name: "Kewarganegaraan Digital", short: "Digital", icon: "💻", color: "#0891B2",
      desc: "Menjadi warga negara yang cerdas, etis, dan aman di ruang digital." }
  ];

  const SOURCES = {
    bpip: { name: "BPIP — Badan Pembinaan Ideologi Pancasila", url: "https://bpip.go.id" },
    jdih: { name: "JDIH BPK — Database Peraturan Perundang-undangan", url: "https://peraturan.bpk.go.id" },
    mpr: { name: "MPR RI — Naskah UUD NRI Tahun 1945", url: "https://www.mpr.go.id" },
    mk: { name: "Mahkamah Konstitusi RI", url: "https://www.mkri.id" },
    dpr: { name: "DPR RI", url: "https://www.dpr.go.id" },
    komnasham: { name: "Komnas HAM", url: "https://www.komnasham.go.id" },
    kpu: { name: "KPU — Komisi Pemilihan Umum", url: "https://www.kpu.go.id" },
    bawaslu: { name: "Bawaslu RI", url: "https://www.bawaslu.go.id" },
    sibi: { name: "SIBI — Buku Teks Pendidikan Pancasila (Kementerian Pendidikan)", url: "https://buku.kemdikbud.go.id" },
    badanbahasa: { name: "Badan Pengembangan dan Pembinaan Bahasa", url: "https://badanbahasa.kemdikbud.go.id" },
    bps: { name: "Badan Pusat Statistik", url: "https://www.bps.go.id" },
    warisan: { name: "Warisan Budaya Takbenda Indonesia", url: "https://warisanbudaya.kemdikbud.go.id" },
    kemhan: { name: "Kementerian Pertahanan RI", url: "https://www.kemhan.go.id" },
    komdigi: { name: "Kementerian Komunikasi dan Digital", url: "https://www.komdigi.go.id" },
    turnbackhoax: { name: "TurnBackHoax — MAFINDO", url: "https://turnbackhoax.id" },
    kpai: { name: "KPAI — Komisi Perlindungan Anak Indonesia", url: "https://www.kpai.go.id" }
  };

  /* Timeline interaktif Sejarah Pancasila */
  const TIMELINE = [
    { date: "1 Maret 1945", title: "Pembentukan BPUPKI",
      short: "BPUPKI",
      text: "Pemerintah pendudukan Jepang mengumumkan pembentukan BPUPKI (Dokuritsu Junbi Cosakai). Badan ini diketuai dr. K.R.T. Radjiman Wedyodiningrat dan dilantik pada 28 Mei 1945.",
      detail: "Tugas BPUPKI adalah menyelidiki dan mempersiapkan hal-hal penting bagi pembentukan negara Indonesia merdeka, termasuk dasar negara." },
    { date: "29 Mei – 1 Juni 1945", title: "Sidang Pertama BPUPKI",
      short: "Sidang I BPUPKI",
      text: "Sidang membahas dasar negara. Gagasan disampaikan antara lain oleh Mr. Muhammad Yamin (29 Mei), Mr. Soepomo (31 Mei), dan Ir. Soekarno (1 Juni).",
      detail: "Pada 1 Juni 1945 Soekarno memperkenalkan istilah “Pancasila”. Tanggal ini kemudian ditetapkan sebagai Hari Lahir Pancasila melalui Keputusan Presiden Nomor 24 Tahun 2016." },
    { date: "22 Juni 1945", title: "Piagam Jakarta",
      short: "Piagam Jakarta",
      text: "Panitia Sembilan yang diketuai Soekarno merumuskan rancangan pembukaan undang-undang dasar yang dikenal sebagai Piagam Jakarta.",
      detail: "Rumusan sila pertama dalam Piagam Jakarta berbunyi “Ketuhanan dengan kewajiban menjalankan syariat Islam bagi pemeluk-pemeluknya”. Rumusan ini adalah hasil kompromi berbagai golongan." },
    { date: "10 – 17 Juli 1945", title: "Sidang Kedua BPUPKI",
      short: "Sidang II BPUPKI",
      text: "BPUPKI membahas rancangan undang-undang dasar, termasuk bentuk negara, wilayah, dan kewarganegaraan.",
      detail: "Panitia Perancang UUD yang diketuai Soekarno membentuk panitia kecil yang diketuai Soepomo untuk menyusun rancangan batang tubuh UUD." },
    { date: "7 Agustus 1945", title: "Pembentukan PPKI",
      short: "PPKI",
      text: "PPKI (Dokuritsu Junbi Inkai) dibentuk sebagai pengganti BPUPKI, diketuai Soekarno dengan wakil ketua Mohammad Hatta.",
      detail: "PPKI beranggotakan wakil dari berbagai daerah di Indonesia sehingga lebih mencerminkan keterwakilan seluruh wilayah." },
    { date: "17 Agustus 1945", title: "Proklamasi Kemerdekaan",
      short: "Proklamasi",
      text: "Soekarno dan Hatta memproklamasikan kemerdekaan Indonesia di Jalan Pegangsaan Timur 56, Jakarta.",
      detail: "Setelah proklamasi, Indonesia membutuhkan dasar negara dan undang-undang dasar yang sah sebagai landasan penyelenggaraan negara." },
    { date: "18 Agustus 1945", title: "Pengesahan UUD 1945",
      short: "18 Agustus 1945",
      text: "Sidang PPKI mengesahkan UUD 1945. Rumusan Pancasila tercantum dalam Pembukaan UUD 1945 alinea keempat.",
      detail: "Sila pertama diubah menjadi “Ketuhanan Yang Maha Esa” setelah Mohammad Hatta menyampaikan keberatan dari wakil Indonesia bagian timur dan berdiskusi dengan tokoh-tokoh Islam. Perubahan ini menunjukkan semangat persatuan di atas kepentingan golongan." },
    { date: "Hingga kini", title: "Pancasila sebagai Dasar Negara",
      short: "Dasar Negara",
      text: "Pancasila menjadi dasar negara, ideologi, dan pandangan hidup bangsa Indonesia.",
      detail: "UU Nomor 12 Tahun 2011 Pasal 2 menegaskan bahwa Pancasila merupakan sumber segala sumber hukum negara. Setiap peraturan tidak boleh bertentangan dengan nilai-nilai Pancasila." }
  ];

  const REFLECTION_QUESTIONS = [
    "Hal apa yang paling kamu pahami dari materi ini?",
    "Bagaimana kamu dapat menerapkannya dalam kehidupan sehari-hari?"
  ];

  /* ===================== MATERI ===================== */
  const MATERI = [
    /* ---------- PANCASILA ---------- */
    {
      id: "sejarah-pancasila", cat: "pancasila", level: "SMP", duration: 15,
      title: "Sejarah Pancasila",
      desc: "Perjalanan para pendiri bangsa merumuskan dasar negara: dari BPUPKI sampai 18 Agustus 1945.",
      objectives: ["Menjelaskan urutan peristiwa perumusan Pancasila", "Menyebutkan tokoh yang berperan dalam perumusan Pancasila", "Menghargai semangat musyawarah para pendiri bangsa"],
      hook: "Pancasila tidak lahir dalam semalam. Ia adalah hasil diskusi panjang, perbedaan pendapat, dan kesepakatan para pendiri bangsa.",
      explore: [
        "Menjelang kemerdekaan, Indonesia membutuhkan dasar negara. Untuk itu dibentuk BPUPKI yang bersidang pada 29 Mei – 1 Juni 1945.",
        "Pada 1 Juni 1945, Soekarno menyampaikan pidato yang memperkenalkan istilah “Pancasila”. Karena itu, 1 Juni diperingati sebagai Hari Lahir Pancasila.",
        "Panitia Sembilan kemudian merumuskan Piagam Jakarta (22 Juni 1945). Pada 18 Agustus 1945, PPKI mengesahkan UUD 1945 dan rumusan Pancasila yang kita kenal sekarang."
      ],
      terms: [["BPUPKI", "Badan Penyelidik Usaha-usaha Persiapan Kemerdekaan Indonesia"], ["PPKI", "Panitia Persiapan Kemerdekaan Indonesia"], ["Panitia Sembilan", "Sembilan tokoh yang merumuskan Piagam Jakarta"]],
      visual: { type: "timeline", title: "Timeline Perumusan Pancasila — klik setiap peristiwa" },
      reallife: [
        { title: "Musyawarah di kelas", text: "Seperti para pendiri bangsa, kelasmu juga sering berbeda pendapat — misalnya saat menentukan tema pentas seni. Kesepakatan tercapai kalau semua mau mendengar." },
        { title: "Upacara 1 Juni", text: "Setiap 1 Juni, sekolah dan instansi pemerintah memperingati Hari Lahir Pancasila sebagai pengingat sejarah dasar negara kita." }
      ],
      think: {
        q: "Pada 18 Agustus 1945, rumusan sila pertama diubah demi persatuan seluruh rakyat Indonesia. Pelajaran apa yang paling tepat dari peristiwa ini?",
        options: [
          { t: "Pendapat kelompok besar selalu harus diikuti", ok: false, fb: "Kurang tepat. Perubahan itu justru menunjukkan bahwa suara dari wilayah lain juga didengar, bukan sekadar mengikuti kelompok besar." },
          { t: "Kepentingan persatuan bangsa ditempatkan di atas kepentingan golongan", ok: true, fb: "Tepat! Para tokoh bersedia berkompromi agar seluruh rakyat Indonesia merasa memiliki negara ini." },
          { t: "Sejarah bisa diubah sesuai keinginan siapa saja", ok: false, fb: "Kurang tepat. Perubahan dilakukan melalui musyawarah resmi dalam sidang PPKI, bukan sesuka hati." },
          { t: "Perbedaan pendapat sebaiknya dihindari", ok: false, fb: "Kurang tepat. Perbedaan pendapat itu wajar. Yang penting adalah cara menyelesaikannya dengan musyawarah." }
        ]
      },
      src: ["bpip", "sibi", "jdih"]
    },
    {
      id: "kedudukan-pancasila", cat: "pancasila", level: "SMA", duration: 20,
      title: "Kedudukan dan Fungsi Pancasila",
      desc: "Pancasila sebagai dasar negara, ideologi terbuka, pandangan hidup, dan sumber segala sumber hukum.",
      objectives: ["Menganalisis kedudukan Pancasila dalam sistem ketatanegaraan", "Membedakan Pancasila sebagai dasar negara dan pandangan hidup", "Mengevaluasi kebijakan publik berdasarkan nilai Pancasila"],
      hook: "Jika UUD 1945 adalah ‘aturan main’ bernegara, Pancasila adalah fondasi yang menentukan arah permainan itu.",
      explore: [
        "Sebagai dasar negara, Pancasila tercantum dalam Pembukaan UUD 1945 alinea keempat dan menjadi landasan penyelenggaraan negara.",
        "UU Nomor 12 Tahun 2011 Pasal 2 menegaskan Pancasila sebagai sumber segala sumber hukum negara. Artinya, peraturan perundang-undangan tidak boleh bertentangan dengan nilai Pancasila.",
        "Pancasila juga merupakan ideologi terbuka: nilai dasarnya tetap, tetapi nilai instrumental dan praktisnya dapat berkembang mengikuti zaman — termasuk era digital.",
        "Sebagai pandangan hidup bangsa, Pancasila menjadi pedoman bersikap dan berperilaku dalam kehidupan sehari-hari."
      ],
      terms: [["Nilai dasar", "Nilai yang tetap dan tidak berubah, yaitu kelima sila"], ["Nilai instrumental", "Penjabaran nilai dasar dalam bentuk UU, kebijakan, dan program"], ["Nilai praksis", "Penerapan nilai dalam tindakan nyata sehari-hari"]],
      visual: { type: "grid", title: "Empat Kedudukan Utama Pancasila", items: [
        { icon: "🏛️", title: "Dasar Negara", text: "Landasan penyelenggaraan negara (Pembukaan UUD 1945 alinea IV)." },
        { icon: "⚖️", title: "Sumber Segala Sumber Hukum", text: "Ukuran bagi seluruh peraturan perundang-undangan (UU 12/2011 Pasal 2)." },
        { icon: "🧭", title: "Ideologi Terbuka", text: "Nilai dasar tetap, penjabarannya dinamis mengikuti perkembangan zaman." },
        { icon: "🌱", title: "Pandangan Hidup", text: "Pedoman sikap dan perilaku warga negara dalam kehidupan sehari-hari." }
      ] },
      reallife: [
        { title: "Uji materi undang-undang", text: "Warga dapat mengajukan pengujian undang-undang ke Mahkamah Konstitusi jika menilai sebuah UU bertentangan dengan UUD 1945 yang memuat nilai Pancasila." },
        { title: "Kebijakan publik", text: "Program bantuan sosial yang tepat sasaran adalah contoh nilai instrumental dari sila kelima: keadilan sosial." }
      ],
      think: {
        q: "Sebuah peraturan daerah dinilai mendiskriminasi kelompok agama tertentu dalam pelayanan publik. Bagaimana menganalisisnya dari kedudukan Pancasila?",
        options: [
          { t: "Tidak masalah karena perda dibuat oleh lembaga yang sah", ok: false, fb: "Keabsahan pembuat tidak otomatis membuat isinya sah. Isi peraturan tetap harus sesuai Pancasila dan UUD 1945." },
          { t: "Perda tersebut patut diuji karena bertentangan dengan Pancasila sebagai sumber segala sumber hukum", ok: true, fb: "Tepat. Peraturan yang diskriminatif bertentangan dengan sila pertama, kedua, dan kelima. Mekanismenya bisa melalui pengujian ke Mahkamah Agung (untuk peraturan di bawah UU)." },
          { t: "Pancasila hanya simbol, jadi tidak relevan untuk menilai perda", ok: false, fb: "Keliru. Pancasila memiliki kedudukan yuridis sebagai sumber segala sumber hukum negara." },
          { t: "Warga sebaiknya tidak ikut campur urusan pemerintah daerah", ok: false, fb: "Kurang tepat. Partisipasi warga dalam mengawasi kebijakan justru bagian dari demokrasi Pancasila." }
        ]
      },
      src: ["bpip", "jdih", "mk"]
    },
    {
      id: "nilai-pancasila", cat: "pancasila", level: "SMP", duration: 15,
      title: "Nilai-nilai Pancasila",
      desc: "Mengenal lima sila, lambangnya, dan nilai-nilai yang terkandung di dalamnya.",
      objectives: ["Menyebutkan bunyi dan lambang kelima sila", "Menjelaskan nilai utama setiap sila", "Memberi contoh perilaku sesuai setiap sila"],
      hook: "Lima sila, lima nilai, satu tujuan: hidup bersama dengan rukun, adil, dan bermartabat.",
      explore: [
        "Pancasila terdiri atas lima sila. Setiap sila punya lambang di perisai Garuda Pancasila.",
        "Nilai-nilai Pancasila: ketuhanan, kemanusiaan, persatuan, kerakyatan, dan keadilan.",
        "Kelima sila saling berkaitan. Kita tidak bisa hanya memilih satu sila dan mengabaikan sila lainnya."
      ],
      terms: [["Sila", "Dasar atau asas"], ["Garuda Pancasila", "Lambang negara Indonesia"]],
      visual: { type: "grid", title: "Lima Sila dan Lambangnya", items: [
        { icon: "⭐", title: "Sila 1 — Bintang", text: "Ketuhanan Yang Maha Esa. Nilai: beriman dan menghormati kebebasan beragama." },
        { icon: "⛓️", title: "Sila 2 — Rantai", text: "Kemanusiaan yang Adil dan Beradab. Nilai: menghargai martabat manusia." },
        { icon: "🌳", title: "Sila 3 — Pohon Beringin", text: "Persatuan Indonesia. Nilai: cinta tanah air dan menjaga persatuan." },
        { icon: "🐂", title: "Sila 4 — Kepala Banteng", text: "Kerakyatan yang Dipimpin oleh Hikmat Kebijaksanaan dalam Permusyawaratan/Perwakilan. Nilai: musyawarah." },
        { icon: "🌾", title: "Sila 5 — Padi dan Kapas", text: "Keadilan Sosial bagi Seluruh Rakyat Indonesia. Nilai: adil dan peduli sesama." }
      ] },
      reallife: [
        { title: "Di sekolah", text: "Berdoa sebelum belajar (sila 1), membantu teman yang kesulitan (sila 2), dan memilih ketua kelas dengan musyawarah (sila 4)." },
        { title: "Di rumah", text: "Membagi tugas rumah secara adil dengan saudara adalah contoh sila 5." }
      ],
      think: {
        q: "Rina melihat teman sekelasnya yang berbeda agama sedang beribadah di mushola sekolah, lalu beberapa teman lain bercanda dengan suara keras di dekatnya. Apa yang sebaiknya Rina lakukan?",
        options: [
          { t: "Ikut bercanda supaya tidak dianggap sok", ok: false, fb: "Kurang tepat. Ikut mengganggu berarti tidak menghormati orang yang beribadah." },
          { t: "Mengingatkan teman-temannya dengan sopan agar tidak mengganggu", ok: true, fb: "Tepat! Ini wujud sila pertama: menghormati kebebasan beribadah orang lain." },
          { t: "Diam saja karena bukan urusannya", ok: false, fb: "Diam memang tidak salah, tetapi mengingatkan dengan sopan lebih menunjukkan kepedulian." },
          { t: "Melapor sambil memarahi teman-temannya", ok: false, fb: "Niatnya baik, tetapi memarahi bisa memicu konflik. Cobalah mengingatkan dengan sopan terlebih dahulu." }
        ]
      },
      src: ["bpip", "sibi"]
    },
    {
      id: "pancasila-sehari-hari", cat: "pancasila", level: "SMP", duration: 12,
      title: "Pancasila dalam Kehidupan Sehari-hari",
      desc: "Bagaimana cara menerapkan Pancasila di sekolah, di rumah, dan di masyarakat?",
      objectives: ["Mengidentifikasi perilaku sesuai Pancasila di lingkungan sekitar", "Membedakan perilaku yang sesuai dan tidak sesuai Pancasila", "Merencanakan satu aksi nyata penerapan Pancasila"],
      hook: "Pancasila bukan hanya dihafal saat upacara. Pancasila terlihat dari cara kita memperlakukan orang lain setiap hari.",
      explore: [
        "Menerapkan Pancasila bisa dimulai dari hal kecil: jujur saat ujian, antre di kantin, dan menghargai pendapat teman.",
        "Lingkungan sekolah adalah tempat latihan terbaik karena kita bertemu teman dari latar belakang berbeda.",
        "Perilaku yang sesuai Pancasila membuat lingkungan menjadi aman, nyaman, dan adil untuk semua."
      ],
      terms: [["Pembiasaan", "Melakukan perilaku baik secara rutin hingga menjadi kebiasaan"]],
      visual: { type: "compare", title: "Sesuai vs Tidak Sesuai Pancasila di Sekolah",
        left: { title: "✓ Sesuai Pancasila", items: ["Antre dengan tertib di kantin", "Mengajak teman baru bergabung", "Musyawarah saat kerja kelompok", "Menjaga kebersihan kelas bersama"] },
        right: { title: "✗ Tidak Sesuai", items: ["Menyerobot antrean", "Mengejek teman karena logat daerahnya", "Memaksakan pendapat sendiri", "Membiarkan teman piket sendirian"] } },
      reallife: [
        { title: "Kantin kejujuran", text: "Beberapa sekolah membuat kantin tanpa penjaga. Siswa mengambil barang dan membayar sendiri — latihan jujur dan bertanggung jawab." },
        { title: "Kerja bakti kampung", text: "Ikut membersihkan selokan bersama warga adalah wujud gotong royong yang sesuai sila ketiga dan kelima." }
      ],
      think: {
        q: "Kelompokmu sedang mengerjakan tugas. Ada satu anggota yang pendiam dan belum menyampaikan ide. Apa yang paling sesuai dengan nilai Pancasila?",
        options: [
          { t: "Membiarkannya karena yang penting tugas selesai", ok: false, fb: "Tugas memang penting, tetapi setiap anggota berhak ikut berpendapat." },
          { t: "Mengajaknya berpendapat dan menghargai idenya", ok: true, fb: "Tepat! Ini mencerminkan sila ke-2 dan ke-4: menghargai setiap orang dan bermusyawarah." },
          { t: "Melaporkannya ke guru karena tidak aktif", ok: false, fb: "Kurang tepat. Cobalah ajak dia terlebih dahulu. Mungkin dia hanya malu." },
          { t: "Memberinya tugas paling berat sebagai hukuman", ok: false, fb: "Ini tidak adil dan tidak sesuai sila ke-5." }
        ]
      },
      src: ["bpip", "sibi"]
    },
    {
      id: "pancasila-digital", cat: "pancasila", level: "SMA", duration: 20,
      title: "Pancasila di Era Digital",
      desc: "Menafsirkan nilai Pancasila di ruang digital: dari kolom komentar hingga algoritma media sosial.",
      objectives: ["Menganalisis tantangan ideologi Pancasila di era digital", "Mengevaluasi perilaku warganet berdasarkan nilai Pancasila", "Merancang kampanye digital yang mencerminkan Pancasila"],
      hook: "Ruang digital adalah ‘ruang publik’ baru. Di sanalah nilai Pancasila diuji setiap hari, satu unggahan demi satu unggahan.",
      explore: [
        "Sebagai ideologi terbuka, Pancasila perlu diterjemahkan ke dalam perilaku digital: cara berkomentar, berbagi informasi, dan berdebat.",
        "Tantangan nyata: ujaran kebencian bernuansa SARA, polarisasi, hoaks, cyberbullying, dan kesenjangan akses digital.",
        "Algoritma media sosial cenderung menampilkan konten yang sesuai minat kita (filter bubble). Akibatnya, kita bisa makin sulit memahami sudut pandang orang lain — padahal sila ke-4 menekankan musyawarah."
      ],
      terms: [["Filter bubble", "Kondisi ketika algoritma hanya menampilkan informasi yang sesuai preferensi pengguna"], ["Polarisasi", "Masyarakat terbelah menjadi kubu-kubu yang saling berlawanan"]],
      visual: { type: "grid", title: "Pancasila di Ruang Digital", items: [
        { icon: "⭐", title: "Ketuhanan", text: "Tidak menghina keyakinan orang lain di media sosial." },
        { icon: "⛓️", title: "Kemanusiaan", text: "Menolak cyberbullying dan doxing; memperlakukan orang lain secara bermartabat." },
        { icon: "🌳", title: "Persatuan", text: "Tidak menyebarkan konten provokatif yang memecah belah." },
        { icon: "🐂", title: "Kerakyatan", text: "Berdebat dengan argumen dan data, bukan serangan pribadi." },
        { icon: "🌾", title: "Keadilan Sosial", text: "Mendukung akses internet dan literasi digital yang merata." }
      ] },
      reallife: [
        { title: "Debat viral", text: "Saat isu kebijakan viral, banyak warganet berkomentar tanpa membaca isi kebijakannya. Warganet Pancasilais membaca sumber resmi sebelum berpendapat." },
        { title: "Kesenjangan digital", text: "Siswa di daerah dengan sinyal terbatas kesulitan belajar daring. Ini isu keadilan sosial di era digital." }
      ],
      think: {
        q: "Sebuah akun besar mengunggah meme yang merendahkan suku tertentu dengan dalih ‘hanya bercanda’. Unggahan itu mendapat ribuan like. Respons mana yang paling mencerminkan Pancasila?",
        options: [
          { t: "Ikut membagikan karena lucu dan semua orang melakukannya", ok: false, fb: "Popularitas tidak membenarkan konten yang merendahkan martabat kelompok tertentu." },
          { t: "Membalas dengan meme yang merendahkan suku si pembuat", ok: false, fb: "Membalas dengan cara serupa justru memperparah polarisasi." },
          { t: "Tidak ikut menyebarkan, melaporkan konten, dan bila perlu memberi tanggapan yang edukatif dengan santun", ok: true, fb: "Tepat. Sikap ini mencerminkan sila ke-2 dan ke-3: menjaga martabat manusia dan persatuan tanpa menambah kebencian." },
          { t: "Mengabaikan karena bercanda itu hak setiap orang", ok: false, fb: "Kebebasan berekspresi dibatasi oleh penghormatan terhadap hak dan martabat orang lain (Pasal 28J UUD 1945)." }
        ]
      },
      src: ["bpip", "komdigi", "sibi"]
    },

    /* ---------- KONSTITUSI ---------- */
    {
      id: "pengertian-konstitusi", cat: "konstitusi", level: "SMA", duration: 18,
      title: "Pengertian dan Fungsi Konstitusi",
      desc: "Konstitusi sebagai hukum dasar yang membatasi kekuasaan dan menjamin hak warga negara.",
      objectives: ["Menjelaskan pengertian konstitusi tertulis dan tidak tertulis", "Menganalisis fungsi konstitusi dalam negara demokrasi", "Mengaitkan konstitusionalisme dengan pembatasan kekuasaan"],
      hook: "Kekuasaan tanpa batas cenderung disalahgunakan. Konstitusi hadir untuk memberi batas itu.",
      explore: [
        "Konstitusi adalah hukum dasar yang menjadi pedoman penyelenggaraan negara. Konstitusi tertulis disebut undang-undang dasar (UUD), sedangkan yang tidak tertulis disebut konvensi ketatanegaraan.",
        "Paham konstitusionalisme menekankan bahwa kekuasaan pemerintah harus dibatasi oleh konstitusi agar tidak sewenang-wenang.",
        "Konstitusi umumnya memuat: jaminan hak asasi warga negara, susunan ketatanegaraan, serta pembagian dan pembatasan tugas lembaga negara."
      ],
      terms: [["Konvensi", "Kebiasaan ketatanegaraan yang dipraktikkan dan diterima meski tidak tertulis"], ["Konstitusionalisme", "Gagasan bahwa kekuasaan negara harus dibatasi oleh konstitusi"]],
      visual: { type: "grid", title: "Fungsi Konstitusi", items: [
        { icon: "🚧", title: "Membatasi Kekuasaan", text: "Mencegah penguasa bertindak sewenang-wenang." },
        { icon: "🛡️", title: "Menjamin Hak Warga", text: "Memuat hak asasi dan hak warga negara." },
        { icon: "🏗️", title: "Mengatur Struktur Negara", text: "Menentukan lembaga negara dan hubungan antarlembaga." },
        { icon: "🧾", title: "Sumber Legitimasi", text: "Menjadi dasar sahnya kekuasaan pemerintah." }
      ] },
      reallife: [
        { title: "Pembatasan masa jabatan", text: "Pasal 7 UUD 1945 hasil perubahan membatasi masa jabatan Presiden dan Wakil Presiden: lima tahun dan dapat dipilih kembali dalam jabatan yang sama hanya untuk satu kali masa jabatan." },
        { title: "Pengujian undang-undang", text: "Mahkamah Konstitusi berwenang menguji undang-undang terhadap UUD 1945. Ini contoh nyata konstitusi sebagai ‘pagar’ bagi pembuat undang-undang." }
      ],
      think: {
        q: "Muncul wacana memperpanjang masa jabatan presiden tanpa melalui perubahan UUD dengan alasan ‘stabilitas ekonomi’. Bagaimana analisismu dari sudut konstitusionalisme?",
        options: [
          { t: "Boleh, karena stabilitas ekonomi lebih penting dari aturan", ok: false, fb: "Alasan pragmatis tidak dapat mengesampingkan konstitusi. Inilah inti konstitusionalisme." },
          { t: "Tidak sah, karena masa jabatan diatur tegas dalam UUD; perubahan hanya dapat dilakukan melalui prosedur Pasal 37 UUD 1945", ok: true, fb: "Tepat. Konstitusi membatasi kekuasaan, dan perubahan UUD punya prosedur yang ketat melalui MPR." },
          { t: "Cukup diputuskan presiden melalui keputusan presiden", ok: false, fb: "Keputusan presiden kedudukannya jauh di bawah UUD dan tidak dapat mengubahnya." },
          { t: "Cukup dengan survei kepuasan publik", ok: false, fb: "Survei bisa menjadi aspirasi, tetapi bukan dasar hukum untuk mengubah ketentuan konstitusi." }
        ]
      },
      src: ["mk", "mpr", "jdih"]
    },
    {
      id: "uud-1945", cat: "konstitusi", level: "SMP", duration: 15,
      title: "Mengenal UUD 1945",
      desc: "Struktur, sejarah singkat, dan perubahan (amandemen) Undang-Undang Dasar 1945.",
      objectives: ["Menjelaskan kapan dan oleh siapa UUD 1945 disahkan", "Menyebutkan bagian-bagian UUD 1945", "Menjelaskan perubahan UUD 1945 pada 1999–2002"],
      hook: "UUD 1945 adalah ‘buku aturan utama’ negara kita. Semua aturan lain harus sejalan dengannya.",
      explore: [
        "UUD 1945 disahkan oleh PPKI pada 18 Agustus 1945, sehari setelah proklamasi kemerdekaan.",
        "UUD 1945 terdiri atas Pembukaan (4 alinea) dan Pasal-pasal. Pembukaan memuat tujuan negara dan rumusan Pancasila.",
        "UUD 1945 telah diubah (diamandemen) sebanyak empat kali oleh MPR pada tahun 1999, 2000, 2001, dan 2002. Pembukaannya tidak diubah."
      ],
      terms: [["Amandemen", "Perubahan terhadap isi undang-undang dasar"], ["Pembukaan", "Bagian awal UUD 1945 yang memuat cita-cita dan dasar negara"]],
      visual: { type: "timeline-simple", title: "Perjalanan Konstitusi Indonesia", items: [
        { label: "1945", title: "UUD 1945", text: "Disahkan PPKI pada 18 Agustus 1945." },
        { label: "1949", title: "Konstitusi RIS", text: "Berlaku saat Indonesia menjadi Republik Indonesia Serikat." },
        { label: "1950", title: "UUDS 1950", text: "Undang-Undang Dasar Sementara saat kembali ke negara kesatuan." },
        { label: "1959", title: "Dekrit Presiden", text: "5 Juli 1959: Indonesia kembali ke UUD 1945." },
        { label: "1999–2002", title: "Empat Kali Perubahan", text: "MPR mengubah UUD 1945 dalam empat tahap." }
      ] },
      reallife: [
        { title: "Hak belajar", text: "Kamu bisa bersekolah karena Pasal 31 UUD 1945 menjamin setiap warga negara berhak mendapat pendidikan." },
        { title: "Kemerdekaan beragama", text: "Pasal 29 ayat (2) menjamin kemerdekaan setiap penduduk untuk memeluk agamanya dan beribadat menurut agamanya." }
      ],
      think: {
        q: "Mengapa menurutmu Pembukaan UUD 1945 tidak diubah ketika MPR melakukan amandemen?",
        options: [
          { t: "Karena MPR lupa mengubahnya", ok: false, fb: "Bukan karena lupa. Ada kesepakatan sadar untuk tidak mengubah Pembukaan." },
          { t: "Karena Pembukaan memuat dasar negara dan tujuan negara yang menjadi fondasi Indonesia", ok: true, fb: "Tepat! Pembukaan memuat Pancasila dan cita-cita negara sehingga disepakati untuk tetap dipertahankan." },
          { t: "Karena Pembukaan terlalu pendek", ok: false, fb: "Panjang-pendek teks bukan alasannya." },
          { t: "Karena Pembukaan ditulis dalam bahasa lama", ok: false, fb: "Bahasa bukan alasan. Pembukaan dipertahankan karena isinya fundamental." }
        ]
      },
      src: ["mpr", "mk", "sibi"]
    },
    {
      id: "hak-kewajiban-wn", cat: "konstitusi", level: "SMP", duration: 15,
      title: "Hak dan Kewajiban Warga Negara",
      desc: "Apa saja hak dan kewajiban kita sebagai warga negara menurut UUD 1945?",
      objectives: ["Menyebutkan hak warga negara dalam UUD 1945", "Menyebutkan kewajiban warga negara dalam UUD 1945", "Menjelaskan pentingnya keseimbangan hak dan kewajiban"],
      hook: "Hak tanpa kewajiban membuat kita egois. Kewajiban tanpa hak membuat kita tertindas. Keduanya harus seimbang.",
      explore: [
        "Hak adalah sesuatu yang patut kita terima, misalnya hak mendapat pendidikan. Kewajiban adalah sesuatu yang harus kita lakukan, misalnya menaati hukum.",
        "UUD 1945 mengatur hak dan kewajiban warga negara, antara lain di Pasal 27, 28, 29, 30, dan 31.",
        "Saat kita menuntut hak, kita juga harus menghormati hak orang lain (Pasal 28J)."
      ],
      terms: [["Warga negara", "Penduduk yang secara hukum diakui sebagai anggota suatu negara"]],
      visual: { type: "compare", title: "Contoh Hak dan Kewajiban dalam UUD 1945",
        left: { title: "Hak Warga Negara", items: ["Mendapat pendidikan — Pasal 31 ayat (1)", "Pekerjaan dan penghidupan yang layak — Pasal 27 ayat (2)", "Kedudukan yang sama di depan hukum — Pasal 27 ayat (1)", "Memeluk agama dan beribadat — Pasal 29 ayat (2)"] },
        right: { title: "Kewajiban Warga Negara", items: ["Menjunjung hukum dan pemerintahan — Pasal 27 ayat (1)", "Ikut serta dalam upaya pembelaan negara — Pasal 27 ayat (3)", "Mengikuti pendidikan dasar — Pasal 31 ayat (2)", "Menghormati hak asasi orang lain — Pasal 28J ayat (1)"] } },
      reallife: [
        { title: "Wajib belajar", text: "Pasal 31 ayat (2): setiap warga negara wajib mengikuti pendidikan dasar dan pemerintah wajib membiayainya." },
        { title: "Taat aturan lalu lintas", text: "Memakai helm dan tidak melanggar lampu merah adalah contoh kewajiban menaati hukum." }
      ],
      think: {
        q: "Doni ingin bermain musik keras-keras di rumahnya pada pukul 23.00 karena merasa itu haknya. Tetangganya terganggu. Bagaimana pendapatmu?",
        options: [
          { t: "Doni benar, itu rumahnya sendiri", ok: false, fb: "Hak Doni dibatasi oleh hak tetangganya untuk beristirahat." },
          { t: "Doni boleh bermain musik, tetapi harus menghormati hak tetangga untuk beristirahat", ok: true, fb: "Tepat! Menggunakan hak harus disertai kewajiban menghormati hak orang lain." },
          { t: "Tetangga harus pindah rumah", ok: false, fb: "Ini tidak adil. Masalah sebaiknya diselesaikan dengan saling menghormati." },
          { t: "Doni tidak boleh bermain musik sama sekali", ok: false, fb: "Terlalu berlebihan. Doni tetap berhak bermain musik di waktu dan volume yang wajar." }
        ]
      },
      src: ["mpr", "sibi"]
    },
    {
      id: "lembaga-negara", cat: "konstitusi", level: "SMA", duration: 22,
      title: "Lembaga Negara dan Checks and Balances",
      desc: "Peran MPR, DPR, DPD, Presiden, MA, MK, KY, dan BPK setelah perubahan UUD 1945.",
      objectives: ["Menjelaskan tugas dan wewenang lembaga negara utama", "Menganalisis mekanisme checks and balances", "Mengevaluasi peran lembaga negara dalam kasus aktual"],
      hook: "Tidak ada lagi ‘lembaga tertinggi negara’. Setelah amandemen, lembaga negara saling mengawasi dan mengimbangi.",
      explore: [
        "Setelah perubahan UUD 1945, MPR tidak lagi menjadi lembaga tertinggi negara. Lembaga-lembaga negara berkedudukan sejajar sesuai fungsinya.",
        "Kekuasaan dibagi: legislatif (DPR, DPD, dan MPR), eksekutif (Presiden), yudikatif (MA dan MK), serta lembaga pendukung seperti BPK dan Komisi Yudisial.",
        "Prinsip checks and balances memungkinkan satu lembaga mengawasi lembaga lain. Contoh: DPR mengawasi pemerintah, MK dapat menguji undang-undang buatan DPR dan Presiden."
      ],
      terms: [["Checks and balances", "Sistem saling mengawasi dan mengimbangi antarlembaga negara"], ["Judicial review", "Pengujian peraturan oleh lembaga peradilan"]],
      visual: { type: "grid", title: "Lembaga Negara dalam UUD 1945", items: [
        { icon: "🏛️", title: "MPR", text: "Mengubah dan menetapkan UUD; melantik Presiden dan/atau Wakil Presiden." },
        { icon: "📣", title: "DPR", text: "Fungsi legislasi, anggaran, dan pengawasan." },
        { icon: "🗺️", title: "DPD", text: "Mengajukan dan ikut membahas RUU terkait otonomi daerah dan hubungan pusat-daerah." },
        { icon: "👤", title: "Presiden", text: "Memegang kekuasaan pemerintahan menurut UUD." },
        { icon: "⚖️", title: "Mahkamah Agung", text: "Mengadili pada tingkat kasasi; menguji peraturan di bawah UU terhadap UU." },
        { icon: "📘", title: "Mahkamah Konstitusi", text: "Menguji UU terhadap UUD, memutus sengketa kewenangan lembaga negara, pembubaran parpol, dan perselisihan hasil pemilu." },
        { icon: "🔍", title: "Komisi Yudisial", text: "Mengusulkan pengangkatan hakim agung dan menjaga kehormatan hakim." },
        { icon: "💰", title: "BPK", text: "Memeriksa pengelolaan dan tanggung jawab keuangan negara." }
      ] },
      reallife: [
        { title: "Rapat kerja DPR", text: "Menteri dipanggil DPR untuk menjelaskan penggunaan anggaran — wujud fungsi pengawasan." },
        { title: "Sengketa hasil pemilu", text: "Peserta pemilu yang keberatan dengan hasil penghitungan suara nasional dapat mengajukan permohonan ke Mahkamah Konstitusi." }
      ],
      think: {
        q: "Sebuah undang-undang baru disahkan DPR dan Presiden, tetapi sekelompok mahasiswa menilai UU itu melanggar hak konstitusional warga. Jalur apa yang paling tepat dan konstitusional?",
        options: [
          { t: "Mengajukan pengujian undang-undang ke Mahkamah Konstitusi", ok: true, fb: "Tepat. MK berwenang menguji UU terhadap UUD 1945, dan warga negara dapat menjadi pemohon jika hak konstitusionalnya dirugikan." },
          { t: "Mengajukan gugatan ke Mahkamah Agung", ok: false, fb: "MA menguji peraturan di bawah UU terhadap UU, bukan UU terhadap UUD." },
          { t: "Meminta MPR membatalkan UU tersebut", ok: false, fb: "MPR tidak berwenang membatalkan undang-undang." },
          { t: "Meminta BPK memeriksa UU tersebut", ok: false, fb: "BPK memeriksa keuangan negara, bukan isi undang-undang." }
        ]
      },
      src: ["mk", "mpr", "dpr"]
    },
    {
      id: "konstitusi-masyarakat", cat: "konstitusi", level: "SMA", duration: 18,
      title: "Konstitusi dalam Kehidupan Masyarakat",
      desc: "Melihat bagaimana pasal-pasal UUD 1945 hadir dalam layanan publik dan kehidupan sehari-hari.",
      objectives: ["Mengidentifikasi pasal UUD 1945 dalam kehidupan sehari-hari", "Menganalisis pemenuhan hak konstitusional warga", "Menyusun langkah advokasi sederhana berbasis konstitusi"],
      hook: "Konstitusi bukan dokumen yang hanya tersimpan di perpustakaan. Ia hadir di ruang kelas, puskesmas, hingga kolom komentar.",
      explore: [
        "Banyak layanan publik berakar dari UUD 1945: pendidikan (Pasal 31), jaminan sosial (Pasal 34 ayat 2), dan lingkungan hidup yang baik dan sehat (Pasal 28H ayat 1).",
        "Pasal 31 ayat (4) mewajibkan negara memprioritaskan anggaran pendidikan sekurang-kurangnya 20% dari APBN dan APBD.",
        "Warga yang memahami konstitusi dapat menuntut haknya secara tepat: melalui pengaduan layanan publik, partisipasi kebijakan, hingga pengujian undang-undang."
      ],
      terms: [["Hak konstitusional", "Hak yang dijamin oleh UUD 1945"], ["Advokasi", "Upaya terencana memengaruhi kebijakan publik"]],
      visual: { type: "flow", title: "Dari Pasal ke Kehidupan Nyata", items: [
        { title: "Pasal 28E ayat (3)", text: "Kebebasan berserikat, berkumpul, dan mengeluarkan pendapat." },
        { title: "Kehidupan nyata", text: "Siswa membentuk organisasi, menyampaikan aspirasi OSIS, menulis opini." },
        { title: "Batasnya — Pasal 28J", text: "Menghormati hak orang lain, moral, nilai agama, keamanan, dan ketertiban umum." },
        { title: "Sikap warga", text: "Berpendapat secara bebas, bertanggung jawab, dan berbasis data." }
      ] },
      reallife: [
        { title: "Layanan kesehatan", text: "Program jaminan kesehatan nasional adalah pelaksanaan Pasal 28H ayat (1) dan Pasal 34 ayat (2) dan (3)." },
        { title: "Lingkungan sehat", text: "Warga yang terdampak pencemaran dapat menuntut hak atas lingkungan hidup yang baik dan sehat melalui jalur hukum." }
      ],
      think: {
        q: "Di desamu, sekolah dasar rusak berat dan belum diperbaiki bertahun-tahun. Sebagai warga muda, langkah konstitusional apa yang paling efektif?",
        options: [
          { t: "Menyebarkan foto sekolah dengan narasi kebencian terhadap pejabat", ok: false, fb: "Narasi kebencian tidak menyelesaikan masalah dan bisa melanggar hukum." },
          { t: "Mendokumentasikan kondisi, menyusun aspirasi bersama warga, lalu menyampaikannya ke dinas pendidikan, DPRD, atau forum musrenbang", ok: true, fb: "Tepat. Ini advokasi berbasis hak konstitusional (Pasal 31) yang disampaikan melalui saluran resmi dan berbasis data." },
          { t: "Menunggu saja karena itu urusan pemerintah", ok: false, fb: "Warga punya hak dan peran untuk berpartisipasi dalam memperjuangkan pemenuhan hak publik." },
          { t: "Meminta siswa berhenti sekolah sampai gedung diperbaiki", ok: false, fb: "Ini justru merugikan hak anak atas pendidikan." }
        ]
      },
      src: ["mpr", "mk", "jdih"]
    },

    /* ---------- HAM ---------- */
    {
      id: "pengertian-ham", cat: "ham", level: "SMP", duration: 14,
      title: "Pengertian dan Ciri HAM",
      desc: "Apa itu hak asasi manusia dan mengapa setiap orang memilikinya sejak lahir?",
      objectives: ["Menjelaskan pengertian HAM menurut UU No. 39 Tahun 1999", "Menyebutkan ciri-ciri HAM", "Memberi contoh HAM dalam kehidupan sehari-hari"],
      hook: "Kamu punya hak asasi bukan karena diberi oleh seseorang, tetapi karena kamu adalah manusia.",
      explore: [
        "Menurut UU Nomor 39 Tahun 1999, HAM adalah seperangkat hak yang melekat pada hakikat dan keberadaan manusia sebagai makhluk Tuhan Yang Maha Esa, yang wajib dihormati dan dilindungi oleh negara, hukum, pemerintah, dan setiap orang.",
        "Deklarasi Universal Hak Asasi Manusia (DUHAM) disahkan PBB pada 10 Desember 1948. Tanggal ini diperingati sebagai Hari HAM Sedunia.",
        "Di Indonesia, HAM dijamin dalam UUD 1945 Bab XA, yaitu Pasal 28A sampai 28J."
      ],
      terms: [["DUHAM", "Deklarasi Universal Hak Asasi Manusia"], ["Kodrati", "Dimiliki sejak lahir sebagai manusia"]],
      visual: { type: "grid", title: "Ciri-ciri HAM", items: [
        { icon: "🌍", title: "Universal", text: "Berlaku untuk semua orang tanpa membedakan suku, agama, atau status." },
        { icon: "🧬", title: "Melekat (Kodrati)", text: "Dimiliki sejak manusia lahir, bukan pemberian penguasa." },
        { icon: "🔒", title: "Tidak Dapat Dicabut", text: "Tidak boleh dirampas secara sewenang-wenang." },
        { icon: "🧩", title: "Tidak Dapat Dibagi", text: "Semua hak saling terkait dan sama pentingnya." }
      ] },
      reallife: [
        { title: "Hak hidup", text: "Pasal 28A UUD 1945: setiap orang berhak untuk hidup serta berhak mempertahankan hidup dan kehidupannya." },
        { title: "Hak anak", text: "Pasal 28B ayat (2): setiap anak berhak atas kelangsungan hidup, tumbuh, dan berkembang serta perlindungan dari kekerasan dan diskriminasi." }
      ],
      think: {
        q: "Seorang siswa baru berkata, “Karena aku miskin, aku tidak punya hak yang sama dengan teman-teman.” Bagaimana tanggapanmu?",
        options: [
          { t: "Benar, hak tergantung kekayaan", ok: false, fb: "Keliru. HAM bersifat universal dan tidak bergantung pada status ekonomi." },
          { t: "Keliru, karena HAM melekat pada setiap manusia tanpa memandang status ekonomi", ok: true, fb: "Tepat! HAM berlaku untuk semua orang dan tidak dapat dibeli atau dicabut." },
          { t: "Benar, hak hanya untuk yang berprestasi", ok: false, fb: "Keliru. Prestasi tidak menentukan hak asasi seseorang." },
          { t: "Tergantung keputusan kepala sekolah", ok: false, fb: "HAM bukan pemberian siapa pun, termasuk pimpinan sekolah." }
        ]
      },
      src: ["komnasham", "jdih", "sibi"]
    },
    {
      id: "hak-kewajiban-asasi", cat: "ham", level: "SMP", duration: 12,
      title: "Hak dan Kewajiban Asasi",
      desc: "Setiap hak asasi selalu berjalan berdampingan dengan kewajiban asasi.",
      objectives: ["Menjelaskan hubungan hak asasi dan kewajiban asasi", "Menjelaskan isi Pasal 28J UUD 1945", "Menerapkan keseimbangan hak dan kewajiban"],
      hook: "Hakku berakhir ketika mulai melanggar hak orang lain.",
      explore: [
        "Kewajiban asasi adalah kewajiban dasar yang harus dilakukan setiap orang, misalnya menghormati hak orang lain dan menaati hukum.",
        "Pasal 28J ayat (1): setiap orang wajib menghormati hak asasi manusia orang lain.",
        "Pasal 28J ayat (2): dalam menjalankan hak dan kebebasannya, setiap orang wajib tunduk pada pembatasan yang ditetapkan dengan undang-undang."
      ],
      terms: [["Kewajiban asasi", "Kewajiban dasar setiap manusia, seperti menghormati hak orang lain"]],
      visual: { type: "compare", title: "Hak Asasi ↔ Kewajiban Asasi",
        left: { title: "Hak yang aku punya", items: ["Hak menyampaikan pendapat", "Hak belajar dengan nyaman", "Hak beribadah", "Hak bermain dan beristirahat"] },
        right: { title: "Kewajiban yang menyertainya", items: ["Berpendapat dengan sopan, tanpa menghina", "Tidak mengganggu teman yang belajar", "Menghormati ibadah orang lain", "Tetap menyelesaikan tugas dan menjaga ketertiban"] } },
      reallife: [
        { title: "Diskusi kelas", text: "Kamu berhak berpendapat, tetapi wajib memberi kesempatan teman lain berbicara." },
        { title: "Media sosial", text: "Kamu berhak mengunggah foto, tetapi wajib meminta izin jika ada wajah teman di foto itu." }
      ],
      think: {
        q: "Saat istirahat, Sari ingin menonton video dengan suara keras di kelas, sementara beberapa teman sedang belajar untuk ulangan. Apa yang seharusnya dilakukan Sari?",
        options: [
          { t: "Tetap menonton keras-keras karena ini jam istirahat", ok: false, fb: "Sari memang berhak bersantai, tetapi juga wajib menghormati hak teman untuk belajar." },
          { t: "Memakai earphone atau menonton di tempat lain", ok: true, fb: "Tepat! Sari tetap menikmati haknya tanpa melanggar hak orang lain." },
          { t: "Menyuruh teman-temannya belajar di luar kelas", ok: false, fb: "Kurang adil. Mengapa orang lain yang harus mengalah?" },
          { t: "Tidak boleh menonton video sama sekali", ok: false, fb: "Berlebihan. Sari tetap boleh menonton dengan cara yang tidak mengganggu." }
        ]
      },
      src: ["komnasham", "mpr"]
    },
    {
      id: "pelanggaran-ham", cat: "ham", level: "SMA", duration: 22,
      title: "Pelanggaran HAM",
      desc: "Bentuk, penyebab, dan mekanisme penanganan pelanggaran HAM, termasuk pelanggaran HAM berat.",
      objectives: ["Membedakan pelanggaran HAM dan pelanggaran HAM berat", "Menganalisis faktor penyebab pelanggaran HAM", "Mengevaluasi mekanisme penyelesaian pelanggaran HAM di Indonesia"],
      hook: "Pelanggaran HAM tidak selalu berupa kekerasan besar. Diskriminasi dan pembiaran juga dapat menjadi pelanggaran HAM.",
      explore: [
        "UU Nomor 39 Tahun 1999 mendefinisikan pelanggaran HAM sebagai perbuatan seseorang atau kelompok, termasuk aparat negara, baik sengaja maupun tidak, yang mengurangi, menghalangi, membatasi, atau mencabut HAM seseorang secara melawan hukum.",
        "UU Nomor 26 Tahun 2000 tentang Pengadilan HAM menyebut dua jenis pelanggaran HAM berat: genosida dan kejahatan terhadap kemanusiaan.",
        "Penyebab pelanggaran HAM antara lain: penyalahgunaan kekuasaan, sikap intoleran, ketidaktahuan tentang HAM, dan lemahnya penegakan hukum.",
        "Pada Januari 2023, pemerintah secara resmi mengakui terjadinya 12 peristiwa pelanggaran HAM berat pada masa lalu dan menyatakan komitmen pemulihan hak korban."
      ],
      terms: [["Genosida", "Perbuatan untuk menghancurkan seluruh atau sebagian kelompok bangsa, ras, etnis, atau agama"], ["Kejahatan terhadap kemanusiaan", "Serangan meluas atau sistematis yang ditujukan kepada penduduk sipil"]],
      visual: { type: "flow", title: "Alur Penanganan Pelanggaran HAM Berat", items: [
        { title: "Penyelidikan", text: "Dilakukan oleh Komnas HAM." },
        { title: "Penyidikan & Penuntutan", text: "Dilakukan oleh Jaksa Agung." },
        { title: "Pengadilan HAM", text: "Memeriksa dan memutus perkara pelanggaran HAM berat." },
        { title: "Pemulihan Korban", text: "Kompensasi, restitusi, dan rehabilitasi bagi korban." }
      ] },
      reallife: [
        { title: "Diskriminasi layanan", text: "Penolakan layanan publik karena latar belakang agama atau etnis adalah bentuk pelanggaran hak atas perlakuan yang sama." },
        { title: "Kekerasan oleh aparat", text: "Penggunaan kekuatan berlebihan terhadap warga sipil dapat diadukan ke Komnas HAM untuk dipantau dan diselidiki." }
      ],
      think: {
        q: "Mengapa penyelesaian pelanggaran HAM berat masa lalu tetap penting meskipun peristiwanya terjadi puluhan tahun lalu?",
        options: [
          { t: "Tidak penting, sebaiknya dilupakan agar tidak memecah belah", ok: false, fb: "Melupakan tanpa penyelesaian dapat mengabaikan hak korban atas keadilan dan kebenaran." },
          { t: "Penting untuk memenuhi hak korban atas kebenaran, keadilan, dan pemulihan, serta mencegah peristiwa serupa terulang", ok: true, fb: "Tepat. Prinsip ini menempatkan korban sebagai pusat penyelesaian dan membangun jaminan ketidakberulangan." },
          { t: "Penting hanya untuk menghukum pihak tertentu", ok: false, fb: "Penegakan hukum penting, tetapi tujuan penyelesaian lebih luas: kebenaran, pemulihan, dan pencegahan." },
          { t: "Hanya penting bagi keluarga korban", ok: false, fb: "Penyelesaian pelanggaran HAM berat adalah kepentingan seluruh bangsa sebagai negara hukum." }
        ]
      },
      src: ["komnasham", "jdih"]
    },
    {
      id: "perlindungan-ham", cat: "ham", level: "SMA", duration: 18,
      title: "Perlindungan dan Penegakan HAM",
      desc: "Instrumen hukum dan lembaga yang melindungi HAM di Indonesia.",
      objectives: ["Mengidentifikasi instrumen hukum HAM nasional dan internasional", "Menjelaskan peran lembaga perlindungan HAM", "Merancang langkah pengaduan pelanggaran hak"],
      hook: "Hak yang tertulis di atas kertas perlu lembaga dan warga yang aktif agar benar-benar terlindungi.",
      explore: [
        "Instrumen HAM nasional: UUD 1945 Pasal 28A–28J, UU No. 39 Tahun 1999 tentang HAM, dan UU No. 26 Tahun 2000 tentang Pengadilan HAM.",
        "Indonesia juga meratifikasi kovenan internasional, antara lain Kovenan Hak Ekonomi, Sosial, dan Budaya (UU No. 11 Tahun 2005) serta Kovenan Hak Sipil dan Politik (UU No. 12 Tahun 2005).",
        "Pasal 28I ayat (4): perlindungan, pemajuan, penegakan, dan pemenuhan HAM adalah tanggung jawab negara, terutama pemerintah."
      ],
      terms: [["Ratifikasi", "Pengesahan perjanjian internasional menjadi bagian dari hukum nasional"], ["Ombudsman", "Lembaga pengawas pelayanan publik"]],
      visual: { type: "grid", title: "Lembaga Perlindungan HAM", items: [
        { icon: "🕊️", title: "Komnas HAM", text: "Pengkajian, penelitian, penyuluhan, pemantauan, dan mediasi HAM." },
        { icon: "👩", title: "Komnas Perempuan", text: "Menghapus segala bentuk kekerasan terhadap perempuan." },
        { icon: "🧒", title: "KPAI", text: "Mengawasi penyelenggaraan perlindungan anak." },
        { icon: "🛡️", title: "LPSK", text: "Melindungi saksi dan korban tindak pidana." },
        { icon: "⚖️", title: "Pengadilan HAM", text: "Mengadili pelanggaran HAM berat." },
        { icon: "📮", title: "Ombudsman RI", text: "Menerima pengaduan maladministrasi layanan publik." }
      ] },
      reallife: [
        { title: "Kekerasan terhadap anak", text: "Kasus kekerasan terhadap anak dapat dilaporkan ke KPAI, unit layanan perlindungan perempuan dan anak di daerah, atau kepolisian." },
        { title: "Layanan publik yang buruk", text: "Pungutan liar atau penundaan layanan tanpa alasan dapat diadukan ke Ombudsman." }
      ],
      think: {
        q: "Temanmu mengalami kekerasan fisik dari orang dewasa di lingkungannya dan takut melapor. Apa langkah paling bertanggung jawab?",
        options: [
          { t: "Menyebarkan ceritanya di media sosial agar viral", ok: false, fb: "Viral bisa membahayakan privasi dan keselamatan korban. Utamakan keselamatan dan persetujuan korban." },
          { t: "Mendampingi teman bercerita kepada guru BK/orang dewasa tepercaya lalu melapor ke lembaga yang berwenang", ok: true, fb: "Tepat. Prioritaskan keselamatan korban, hormati privasinya, dan gunakan jalur resmi seperti KPAI, unit layanan perlindungan anak, atau polisi." },
          { t: "Menyuruh teman membalas", ok: false, fb: "Membalas berisiko membahayakan korban dan tidak menyelesaikan masalah." },
          { t: "Diam saja karena bukan urusan kita", ok: false, fb: "Membiarkan kekerasan berarti membiarkan hak teman terus dilanggar." }
        ]
      },
      src: ["komnasham", "kpai", "jdih"]
    },
    {
      id: "ham-sehari-hari", cat: "ham", level: "SMP", duration: 12,
      title: "HAM dalam Kehidupan Sehari-hari",
      desc: "Menemukan dan menghormati HAM di sekolah, rumah, dan media sosial.",
      objectives: ["Mengidentifikasi contoh penghormatan HAM di sekitar", "Mengenali perilaku yang melanggar hak orang lain", "Menunjukkan sikap menghormati hak sesama"],
      hook: "HAM bukan hanya urusan negara. Menghormati privasi teman juga termasuk menghormati HAM.",
      explore: [
        "Di sekolah, setiap siswa berhak belajar dengan aman, tanpa ejekan atau kekerasan.",
        "Di rumah, anak berhak mendapat kasih sayang, istirahat, dan perlindungan.",
        "Di media sosial, setiap orang berhak atas privasi. Menyebarkan foto atau data teman tanpa izin dapat melanggar haknya."
      ],
      terms: [["Privasi", "Hak seseorang untuk menjaga informasi pribadinya"]],
      visual: { type: "grid", title: "HAM di Sekitarmu", items: [
        { icon: "🏫", title: "Sekolah", text: "Hak belajar dengan aman, hak berpendapat di kelas, hak diperlakukan adil." },
        { icon: "🏠", title: "Rumah", text: "Hak mendapat kasih sayang, istirahat, dan perlindungan dari kekerasan." },
        { icon: "📱", title: "Media Sosial", text: "Hak atas privasi dan bebas dari perundungan daring." },
        { icon: "🏘️", title: "Masyarakat", text: "Hak beribadah dan mendapat layanan umum yang sama." }
      ] },
      reallife: [
        { title: "Izin sebelum mengunggah", text: "Sebelum mengunggah foto bersama, tanyakan dulu: “Boleh aku posting foto ini?”" },
        { title: "Teman berkebutuhan khusus", text: "Membantu teman berkebutuhan khusus mendapat akses yang sama untuk belajar adalah bentuk menghormati HAM." }
      ],
      think: {
        q: "Kamu menemukan buku harian teman yang tertinggal di kelas. Beberapa teman ingin membacanya beramai-ramai. Apa yang kamu lakukan?",
        options: [
          { t: "Ikut membaca karena penasaran", ok: false, fb: "Membaca buku harian tanpa izin melanggar privasi teman." },
          { t: "Menolak membaca dan mengembalikannya kepada pemiliknya", ok: true, fb: "Tepat! Kamu menghormati hak privasi temanmu." },
          { t: "Memotret isinya untuk dikirim ke grup", ok: false, fb: "Ini pelanggaran privasi yang serius dan dapat menjadi perundungan." },
          { t: "Membiarkan teman lain membaca asal kamu tidak ikut", ok: false, fb: "Lebih baik cegah dengan sopan dan amankan buku itu." }
        ]
      },
      src: ["komnasham", "kpai"]
    },

    /* ---------- DEMOKRASI ---------- */
    {
      id: "pengertian-demokrasi", cat: "demokrasi", level: "SMP", duration: 12,
      title: "Pengertian Demokrasi",
      desc: "Demokrasi berarti kekuasaan ada di tangan rakyat. Seperti apa wujudnya?",
      objectives: ["Menjelaskan arti kata demokrasi", "Membedakan demokrasi langsung dan perwakilan", "Memberi contoh demokrasi di sekolah"],
      hook: "Pemilihan ketua OSIS adalah latihan demokrasi pertamamu.",
      explore: [
        "Kata demokrasi berasal dari bahasa Yunani: demos (rakyat) dan kratos (kekuasaan/pemerintahan). Jadi, demokrasi berarti pemerintahan oleh rakyat.",
        "Abraham Lincoln menyebut demokrasi sebagai pemerintahan dari rakyat, oleh rakyat, dan untuk rakyat.",
        "Pasal 1 ayat (2) UUD 1945: kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar."
      ],
      terms: [["Kedaulatan", "Kekuasaan tertinggi"], ["Aspirasi", "Harapan atau keinginan yang disampaikan"]],
      visual: { type: "compare", title: "Dua Bentuk Demokrasi",
        left: { title: "Demokrasi Langsung", items: ["Rakyat memutuskan sendiri secara langsung", "Contoh: pemilihan presiden dan wakil presiden oleh rakyat", "Contoh di sekolah: semua siswa memilih ketua OSIS"] },
        right: { title: "Demokrasi Perwakilan", items: ["Rakyat memilih wakil untuk mengambil keputusan", "Contoh: DPR membuat undang-undang bersama Presiden", "Contoh di sekolah: ketua kelas mewakili kelas dalam rapat"] } },
      reallife: [
        { title: "Pemilihan ketua kelas", text: "Calon menyampaikan visi, teman-teman memilih secara bebas dan rahasia, lalu hasilnya diterima bersama." },
        { title: "Kotak saran", text: "Kotak saran sekolah adalah saluran aspirasi siswa — bagian kecil dari demokrasi." }
      ],
      think: {
        q: "Calon ketua kelas yang kamu dukung kalah tipis. Apa sikap demokratis yang tepat?",
        options: [
          { t: "Meminta pemilihan diulang sampai calonku menang", ok: false, fb: "Ini tidak adil. Hasil pemilihan yang jujur harus dihormati." },
          { t: "Menerima hasilnya dan tetap mendukung program ketua kelas yang terpilih", ok: true, fb: "Tepat! Menerima hasil pemilihan yang jujur adalah ciri sikap demokratis." },
          { t: "Tidak mau ikut kegiatan kelas lagi", ok: false, fb: "Kurang tepat. Kelas tetap membutuhkan partisipasimu." },
          { t: "Menyebarkan gosip tentang ketua kelas terpilih", ok: false, fb: "Ini merugikan orang lain dan merusak kebersamaan kelas." }
        ]
      },
      src: ["sibi", "mpr"]
    },
    {
      id: "demokrasi-pancasila", cat: "demokrasi", level: "SMP", duration: 15,
      title: "Demokrasi Pancasila",
      desc: "Demokrasi khas Indonesia yang mengutamakan musyawarah untuk mufakat.",
      objectives: ["Menjelaskan pengertian demokrasi Pancasila", "Menjelaskan langkah musyawarah untuk mufakat", "Menunjukkan sikap menghargai keputusan bersama"],
      hook: "Demokrasi bukan hanya tentang pemilu. Demokrasi juga berarti bagaimana kita menghargai pendapat orang lain.",
      explore: [
        "Demokrasi Pancasila adalah demokrasi yang dijiwai nilai-nilai Pancasila, terutama sila keempat: kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan.",
        "Keputusan diusahakan melalui musyawarah untuk mufakat. Jika mufakat tidak tercapai, keputusan dapat diambil dengan suara terbanyak (voting).",
        "Keputusan bersama harus diterima dan dilaksanakan dengan penuh tanggung jawab, termasuk oleh pihak yang pendapatnya tidak terpilih."
      ],
      terms: [["Musyawarah", "Pembahasan bersama untuk mencapai keputusan"], ["Mufakat", "Kesepakatan bulat yang diterima semua pihak"], ["Voting", "Pemungutan suara"]],
      visual: { type: "flow", title: "Langkah Musyawarah untuk Mufakat", items: [
        { title: "1. Sampaikan masalah", text: "Pemimpin rapat menjelaskan hal yang perlu diputuskan." },
        { title: "2. Dengarkan semua pendapat", text: "Setiap anggota boleh berpendapat dengan alasan yang jelas." },
        { title: "3. Cari titik temu", text: "Pendapat dibandingkan, digabungkan, dan dipertimbangkan bersama." },
        { title: "4. Ambil keputusan", text: "Mufakat; jika tidak tercapai, dilakukan voting." },
        { title: "5. Laksanakan bersama", text: "Semua menjalankan keputusan dengan tanggung jawab." }
      ] },
      reallife: [
        { title: "Rapat kelas", text: "Menentukan tujuan karyawisata dengan musyawarah, bukan ditentukan oleh siswa yang paling berpengaruh." },
        { title: "Rapat RT", text: "Warga bermusyawarah menentukan jadwal ronda dan iuran kebersihan." }
      ],
      think: {
        q: "Jika kamu berada dalam diskusi kelas dan pendapatmu ditolak oleh mayoritas, apa yang akan kamu lakukan?",
        options: [
          { t: "A. Marah", ok: false, fb: "Marah wajar dirasakan, tetapi tidak menyelesaikan masalah dan bisa merusak suasana musyawarah." },
          { t: "B. Keluar dari diskusi", ok: false, fb: "Keluar dari diskusi berarti kamu kehilangan kesempatan berpartisipasi." },
          { t: "C. Menghargai keputusan dan tetap menyampaikan alasan secara baik", ok: true, fb: "Tepat sekali! Inilah sikap demokratis: menerima keputusan bersama sambil tetap menyampaikan pendapat dengan santun." },
          { t: "D. Mengajak teman menolak keputusan", ok: false, fb: "Mengajak menolak keputusan yang sudah disepakati dapat memecah belah kelas." }
        ]
      },
      src: ["bpip", "sibi"]
    },
    {
      id: "pemilu", cat: "demokrasi", level: "SMA", duration: 22,
      title: "Pemilu: Asas, Penyelenggara, dan Tahapan",
      desc: "Pemilihan umum sebagai sarana kedaulatan rakyat — termasuk tantangan disinformasi menjelang pemilu.",
      objectives: ["Menjelaskan asas pemilu LUBER JURDIL", "Menganalisis peran KPU, Bawaslu, dan DKPP", "Mengevaluasi ancaman disinformasi terhadap kualitas pemilu"],
      hook: "Satu suara memang kecil. Namun jutaan suara yang diberikan secara cerdas menentukan arah bangsa lima tahun ke depan.",
      explore: [
        "Pasal 22E ayat (1) UUD 1945: pemilihan umum dilaksanakan secara langsung, umum, bebas, rahasia, jujur, dan adil setiap lima tahun sekali.",
        "Pemilu memilih anggota DPR, DPD, Presiden dan Wakil Presiden, serta DPRD. Kepala daerah dipilih melalui pemilihan kepala daerah (pilkada).",
        "Menurut UU No. 7 Tahun 2017, penyelenggara pemilu terdiri atas KPU (pelaksana), Bawaslu (pengawas), dan DKPP (penegak kode etik penyelenggara).",
        "Warga negara yang sudah berusia 17 tahun atau sudah/pernah kawin mempunyai hak memilih."
      ],
      terms: [["LUBER JURDIL", "Langsung, Umum, Bebas, Rahasia, Jujur, dan Adil"], ["Pemilih pemula", "Warga yang baru pertama kali memiliki hak pilih"]],
      visual: { type: "flow", title: "Garis Besar Tahapan Pemilu", items: [
        { title: "Pemutakhiran data pemilih", text: "Memastikan warga yang berhak terdaftar." },
        { title: "Pendaftaran & penetapan peserta", text: "Partai politik dan calon diverifikasi." },
        { title: "Kampanye", text: "Peserta menyampaikan visi, misi, dan program." },
        { title: "Masa tenang", text: "Tidak boleh ada kegiatan kampanye." },
        { title: "Pemungutan & penghitungan suara", text: "Pemilih mencoblos di TPS, suara dihitung terbuka." },
        { title: "Rekapitulasi & penetapan", text: "Hasil direkap berjenjang lalu ditetapkan KPU." }
      ] },
      reallife: [
        { title: "Cek DPT", text: "Pemilih pemula dapat memastikan namanya terdaftar dalam Daftar Pemilih Tetap melalui layanan cek data pemilih KPU." },
        { title: "Lapor pelanggaran", text: "Politik uang atau kampanye di masa tenang dapat dilaporkan ke Bawaslu." }
      ],
      think: {
        q: "Bagaimana seharusnya generasi muda menyikapi penyebaran disinformasi politik menjelang pemilu?",
        options: [
          { t: "Membagikan semua informasi agar orang lain bisa menilai sendiri", ok: false, fb: "Membagikan tanpa verifikasi ikut memperluas disinformasi." },
          { t: "Memverifikasi informasi melalui sumber resmi dan kanal cek fakta, tidak menyebarkan yang belum terbukti, serta membantu meluruskan dengan santun", ok: true, fb: "Tepat. Sikap kritis dan bertanggung jawab ini menjaga kualitas pemilu dan hak pemilih atas informasi yang benar." },
          { t: "Berhenti mengikuti berita politik sama sekali", ok: false, fb: "Menghindar total membuat kita kurang informasi untuk memilih secara cerdas." },
          { t: "Hanya percaya informasi dari kubu yang didukung", ok: false, fb: "Ini bias konfirmasi. Informasi tetap perlu diuji, dari mana pun asalnya." }
        ]
      },
      src: ["kpu", "bawaslu", "jdih"]
    },
    {
      id: "partisipasi-politik", cat: "demokrasi", level: "SMA", duration: 18,
      title: "Partisipasi Politik Warga Negara",
      desc: "Bentuk-bentuk partisipasi politik, dari memilih hingga advokasi kebijakan.",
      objectives: ["Mengklasifikasikan bentuk partisipasi politik", "Menganalisis penyebab apatisme politik", "Merancang bentuk partisipasi politik yang bermakna bagi pelajar"],
      hook: "Partisipasi politik tidak menunggu usia 17 tahun. Menyampaikan aspirasi tentang kebijakan sekolah pun sudah termasuk partisipasi.",
      explore: [
        "Partisipasi politik adalah kegiatan warga negara untuk ikut memengaruhi pengambilan keputusan publik.",
        "Bentuk konvensional: memberikan suara, diskusi politik, ikut kampanye, bergabung dengan organisasi, dan menghubungi pejabat publik. Bentuk nonkonvensional: petisi, unjuk rasa damai, dan advokasi digital.",
        "Sikap politik warga sering dikelompokkan menjadi aktif, pasif, dan apatis. Apatisme bisa muncul karena kecewa, merasa suaranya tidak berpengaruh, atau kurang informasi."
      ],
      terms: [["Apatis", "Tidak peduli atau acuh terhadap urusan politik"], ["Golput", "Golongan putih — tidak menggunakan hak pilih"]],
      visual: { type: "grid", title: "Ragam Partisipasi Politik Pelajar", items: [
        { icon: "🗳️", title: "Memilih", text: "Menggunakan hak pilih secara cerdas saat sudah memenuhi syarat." },
        { icon: "🗣️", title: "Menyampaikan Aspirasi", text: "Melalui OSIS, forum anak, atau reses anggota DPRD." },
        { icon: "✍️", title: "Menulis Opini", text: "Opini berbasis data di media sekolah atau media massa." },
        { icon: "📋", title: "Musrenbang", text: "Ikut forum perencanaan pembangunan di desa/kelurahan." },
        { icon: "📲", title: "Advokasi Digital", text: "Kampanye isu publik secara bertanggung jawab." },
        { icon: "👀", title: "Pemantauan", text: "Menjadi pemantau atau relawan pengawasan partisipatif." }
      ] },
      reallife: [
        { title: "Forum anak", text: "Banyak daerah memiliki forum anak yang dilibatkan dalam penyusunan kebijakan ramah anak." },
        { title: "Relawan demokrasi", text: "Pelajar dapat terlibat sebagai relawan sosialisasi pemilu atau pengawas partisipatif." }
      ],
      think: {
        q: "Seorang kakak kelasmu berkata, “Golput saja, satu suara tidak akan mengubah apa-apa.” Evaluasi pernyataan tersebut!",
        options: [
          { t: "Setuju, suara individu memang tidak berarti", ok: false, fb: "Hasil pemilu adalah akumulasi suara individu. Bahkan selisih tipis dapat menentukan hasil." },
          { t: "Kurang tepat; memilih adalah hak, dan suara yang diberikan secara cerdas ikut menentukan legitimasi serta arah kebijakan", ok: true, fb: "Tepat. Memilih memang hak, bukan kewajiban hukum, tetapi partisipasi yang cerdas memperkuat kualitas demokrasi." },
          { t: "Setuju, karena semua calon sama saja", ok: false, fb: "Generalisasi seperti ini perlu diuji dengan membandingkan rekam jejak dan program para calon." },
          { t: "Golput harus dihukum pidana", ok: false, fb: "Tidak menggunakan hak pilih bukan tindak pidana. Yang dilarang adalah mengajak orang golput dengan imbalan atau menghalangi orang memilih." }
        ]
      },
      src: ["kpu", "bawaslu", "sibi"]
    },
    {
      id: "demokrasi-digital", cat: "demokrasi", level: "SMA", duration: 18,
      title: "Demokrasi Digital",
      desc: "Peluang dan tantangan demokrasi di era media sosial, algoritma, dan buzzer.",
      objectives: ["Menganalisis peluang partisipasi digital", "Mengidentifikasi ancaman manipulasi opini daring", "Mengevaluasi kualitas diskursus publik di media sosial"],
      hook: "Hari ini, ruang publik demokrasi tidak hanya ada di gedung parlemen, tetapi juga di linimasa ponselmu.",
      explore: [
        "Teknologi digital membuka peluang partisipasi: petisi daring, konsultasi publik, keterbukaan informasi, dan kampanye isu sosial.",
        "Ada juga ancaman: pendengung (buzzer) bayaran, akun palsu, manipulasi trending topic, deepfake, serta echo chamber yang memperkuat polarisasi.",
        "Demokrasi digital yang sehat membutuhkan warga yang kritis, platform yang transparan, dan regulasi yang melindungi kebebasan berekspresi sekaligus mencegah penyalahgunaan."
      ],
      terms: [["Echo chamber", "Ruang gema: kita hanya mendengar pendapat yang sejalan"], ["Buzzer", "Akun yang digerakkan untuk memengaruhi opini publik"], ["Deepfake", "Video/audio palsu hasil rekayasa AI yang tampak nyata"]],
      visual: { type: "compare", title: "Peluang vs Tantangan Demokrasi Digital",
        left: { title: "Peluang", items: ["Akses informasi kebijakan lebih cepat", "Saluran aspirasi langsung ke pejabat publik", "Petisi dan konsultasi publik daring", "Gerakan sosial lebih mudah terorganisasi"] },
        right: { title: "Tantangan", items: ["Disinformasi dan deepfake", "Buzzer dan manipulasi trending topic", "Echo chamber dan polarisasi", "Perundungan terhadap pengkritik"] } },
      reallife: [
        { title: "Konsultasi publik", text: "Beberapa rancangan peraturan dibuka untuk masukan publik secara daring sebelum disahkan." },
        { title: "Trending topic", text: "Tagar yang trending belum tentu mencerminkan opini mayoritas; bisa saja didorong oleh jaringan akun terkoordinasi." }
      ],
      think: {
        q: "Sebuah tagar mendukung kebijakan tertentu tiba-tiba menjadi trending. Banyak akun mengunggah kalimat yang persis sama. Apa analisis paling kritis?",
        options: [
          { t: "Berarti mayoritas rakyat mendukung kebijakan itu", ok: false, fb: "Trending tidak sama dengan opini mayoritas, apalagi jika polanya seragam." },
          { t: "Ada indikasi gerakan terkoordinasi; perlu dicek pola akun dan isi kebijakannya sebelum menyimpulkan", ok: true, fb: "Tepat. Teks yang identik dan serentak adalah tanda kemungkinan kampanye terkoordinasi. Kritis bukan berarti menolak, tetapi menguji." },
          { t: "Pasti hoaks, abaikan saja", ok: false, fb: "Langsung menyimpulkan hoaks juga tidak kritis. Uji dulu buktinya." },
          { t: "Ikut meramaikan agar tidak ketinggalan", ok: false, fb: "Ikut meramaikan tanpa memahami isi justru memperkuat manipulasi opini." }
        ]
      },
      src: ["komdigi", "kpu", "sibi"]
    },

    /* ---------- BHINNEKA TUNGGAL IKA ---------- */
    {
      id: "keberagaman-indonesia", cat: "bhinneka", level: "SMP", duration: 14,
      title: "Keberagaman Indonesia",
      desc: "Suku, bahasa, agama, dan budaya yang membuat Indonesia kaya.",
      objectives: ["Menyebutkan bentuk-bentuk keberagaman di Indonesia", "Menjelaskan faktor penyebab keberagaman", "Menunjukkan sikap bangga terhadap keberagaman"],
      hook: "Dari Sabang sampai Merauke, Indonesia adalah rumah bagi ribuan suku dan ratusan bahasa.",
      explore: [
        "Indonesia adalah negara kepulauan dengan lebih dari 17.000 pulau. Letak geografis yang tersebar membuat setiap daerah memiliki budaya yang khas.",
        "Menurut Sensus Penduduk 2010 (BPS), terdapat lebih dari 1.300 suku bangsa di Indonesia. Badan Bahasa juga telah memetakan 718 bahasa daerah.",
        "Keberagaman juga terlihat dari agama dan kepercayaan, adat istiadat, makanan, pakaian, rumah adat, dan kesenian."
      ],
      terms: [["Suku bangsa", "Kelompok masyarakat yang memiliki kesamaan budaya dan asal-usul"], ["Multikultural", "Memiliki banyak budaya"]],
      visual: { type: "stats", title: "Indonesia dalam Angka", items: [
        { value: "17.000+", label: "pulau" },
        { value: "1.300+", label: "suku bangsa (BPS 2010)" },
        { value: "718", label: "bahasa daerah (Badan Bahasa)" },
        { value: "38", label: "provinsi" }
      ] },
      reallife: [
        { title: "Kelas yang beragam", text: "Di kelasmu mungkin ada teman dari suku, agama, dan daerah yang berbeda. Itulah Indonesia mini." },
        { title: "Explore Indonesia", text: "Buka menu Aktivitas → Explore Indonesia untuk mengenal budaya setiap wilayah." }
      ],
      think: {
        q: "Menurutmu, apa faktor utama yang membuat budaya di Indonesia sangat beragam?",
        options: [
          { t: "Karena setiap daerah ingin bersaing", ok: false, fb: "Keberagaman bukan hasil persaingan, tetapi perkembangan alami masyarakat." },
          { t: "Karena kondisi geografis kepulauan dan sejarah yang berbeda-beda di setiap daerah", ok: true, fb: "Tepat! Letak geografis, lingkungan alam, dan sejarah membentuk budaya yang khas di setiap daerah." },
          { t: "Karena diatur oleh pemerintah", ok: false, fb: "Pemerintah melindungi budaya, tetapi tidak menciptakan keberagaman." },
          { t: "Karena pengaruh internet", ok: false, fb: "Keberagaman Indonesia sudah ada jauh sebelum internet." }
        ]
      },
      src: ["bps", "badanbahasa", "warisan"]
    },
    {
      id: "toleransi", cat: "bhinneka", level: "SMP", duration: 12,
      title: "Toleransi",
      desc: "Menghargai perbedaan agama, budaya, dan pendapat dalam kehidupan sehari-hari.",
      objectives: ["Menjelaskan pengertian toleransi", "Membedakan sikap toleran dan intoleran", "Menunjukkan perilaku toleran di sekolah"],
      hook: "Toleransi bukan berarti harus sama. Toleransi berarti tetap menghormati meskipun berbeda.",
      explore: [
        "Toleransi adalah sikap menghargai dan menghormati perbedaan, baik dalam agama, budaya, maupun pendapat.",
        "Toleransi tidak berarti mengikuti keyakinan orang lain. Kita tetap teguh pada keyakinan sendiri sambil menghormati keyakinan orang lain.",
        "Sikap intoleran, seperti mengejek atau mengucilkan orang yang berbeda, dapat merusak persatuan."
      ],
      terms: [["Toleransi", "Sikap menghargai perbedaan"], ["Intoleransi", "Sikap tidak mau menerima perbedaan"]],
      visual: { type: "compare", title: "Toleran vs Intoleran",
        left: { title: "✓ Sikap Toleran", items: ["Menghormati teman yang beribadah", "Mau bekerja sama dengan siapa saja", "Menghargai pendapat yang berbeda", "Mencicipi dan menghargai makanan khas daerah lain"] },
        right: { title: "✗ Sikap Intoleran", items: ["Mengejek agama atau suku tertentu", "Hanya mau berteman dengan yang sama", "Memaksakan pendapat sendiri", "Menganggap budayanya paling unggul"] } },
      reallife: [
        { title: "Hari besar keagamaan", text: "Saling menjaga suasana tenang saat teman merayakan hari besar agamanya." },
        { title: "Pela Gandong", text: "Di Maluku, tradisi persaudaraan Pela Gandong mengikat desa-desa yang berbeda agama untuk saling membantu." }
      ],
      think: {
        q: "Teman barumu membawa bekal makanan khas daerahnya yang belum pernah kamu lihat. Beberapa teman menertawakannya. Apa yang kamu lakukan?",
        options: [
          { t: "Ikut tertawa agar tidak beda sendiri", ok: false, fb: "Ikut menertawakan membuat teman barumu merasa dikucilkan." },
          { t: "Bertanya dengan ramah tentang makanan itu dan mengajak teman lain menghargainya", ok: true, fb: "Tepat! Rasa ingin tahu yang ramah adalah awal dari sikap toleran." },
          { t: "Diam dan menjauh", ok: false, fb: "Tidak ikut mengejek itu baik, tetapi kamu bisa berbuat lebih untuk membantu temanmu." },
          { t: "Menyarankan teman baru agar membawa makanan yang sama dengan yang lain", ok: false, fb: "Ini membuatnya harus menyembunyikan identitas budayanya." }
        ]
      },
      src: ["bpip", "sibi"]
    },
    {
      id: "persatuan-keberagaman", cat: "bhinneka", level: "SMP", duration: 14,
      title: "Persatuan dalam Keberagaman",
      desc: "Belajar dari Sumpah Pemuda: berbeda daerah, tetapi satu tekad.",
      objectives: ["Menjelaskan makna Sumpah Pemuda bagi persatuan", "Menyebutkan faktor pendorong persatuan", "Menunjukkan sikap menjaga persatuan di sekolah"],
      hook: "Tahun 1928, pemuda dari berbagai daerah membuktikan bahwa perbedaan justru bisa menyatukan.",
      explore: [
        "Pada 28 Oktober 1928, pemuda dari berbagai organisasi kedaerahan dalam Kongres Pemuda II mengikrarkan Sumpah Pemuda: satu tanah air, satu bangsa, dan menjunjung bahasa persatuan, bahasa Indonesia.",
        "Persatuan bukan berarti menghapus perbedaan, tetapi menyatukan tekad untuk tujuan bersama.",
        "Faktor pendorong persatuan: sejarah perjuangan yang sama, Pancasila, bahasa Indonesia, dan semboyan Bhinneka Tunggal Ika."
      ],
      terms: [["Persatuan", "Gabungan berbagai bagian menjadi satu kesatuan yang utuh"], ["Kongres Pemuda", "Pertemuan para pemuda dari berbagai organisasi daerah"]],
      visual: { type: "grid", title: "Perekat Persatuan Indonesia", items: [
        { icon: "🗣️", title: "Bahasa Indonesia", text: "Bahasa persatuan yang memudahkan kita berkomunikasi lintas daerah." },
        { icon: "⭐", title: "Pancasila", text: "Dasar negara yang disepakati semua golongan." },
        { icon: "🦅", title: "Bhinneka Tunggal Ika", text: "Semboyan negara: berbeda-beda tetapi tetap satu." },
        { icon: "📜", title: "Sejarah Bersama", text: "Perjuangan melawan penjajahan dilakukan bersama-sama." }
      ] },
      reallife: [
        { title: "Lomba 17 Agustus", text: "Lomba tujuh belasan mempertemukan warga dari berbagai latar belakang dalam suasana gembira." },
        { title: "Kerja kelompok lintas latar belakang", text: "Bekerja sama dengan teman yang berbeda membuat ide kelompok lebih kaya." }
      ],
      think: {
        q: "Kelasmu terbagi menjadi geng-geng kecil yang tidak saling bertegur sapa. Ide mana yang paling efektif membangun persatuan?",
        options: [
          { t: "Membiarkan saja karena setiap orang bebas memilih teman", ok: false, fb: "Bebas memilih teman itu benar, tetapi kelas tetap perlu bekerja sama." },
          { t: "Mengusulkan kegiatan kelas yang membentuk kelompok campuran secara bergiliran", ok: true, fb: "Tepat! Kegiatan bersama dengan kelompok campuran membantu siswa saling mengenal." },
          { t: "Melarang siswa berkumpul dengan teman dekatnya", ok: false, fb: "Larangan seperti ini terlalu memaksa dan bisa menimbulkan penolakan." },
          { t: "Membuat geng yang paling besar", ok: false, fb: "Ini justru memperbesar perpecahan." }
        ]
      },
      src: ["sibi", "bpip"]
    },
    {
      id: "konflik-sosial", cat: "bhinneka", level: "SMA", duration: 20,
      title: "Konflik Sosial dan Resolusinya",
      desc: "Menganalisis akar konflik sosial dan strategi penyelesaiannya secara damai.",
      objectives: ["Menganalisis faktor penyebab konflik sosial", "Membandingkan metode resolusi konflik", "Merancang strategi pencegahan konflik di lingkungan sekitar"],
      hook: "Perbedaan tidak otomatis menjadi konflik. Konflik muncul ketika perbedaan dikelola dengan buruk.",
      explore: [
        "Konflik sosial dapat dipicu oleh prasangka, stereotip, kesenjangan ekonomi, perebutan sumber daya, provokasi, dan hoaks.",
        "UU Nomor 7 Tahun 2012 tentang Penanganan Konflik Sosial mengatur tiga tahap: pencegahan konflik, penghentian konflik, dan pemulihan pascakonflik.",
        "Metode penyelesaian konflik antara lain negosiasi (berunding langsung), mediasi (dibantu pihak ketiga yang netral), konsiliasi (melalui lembaga tertentu), dan arbitrase (keputusan pihak ketiga yang disepakati bersifat mengikat)."
      ],
      terms: [["Stereotip", "Anggapan umum yang menyederhanakan karakter suatu kelompok"], ["Mediasi", "Penyelesaian sengketa dengan bantuan pihak ketiga yang netral"], ["Kearifan lokal", "Nilai dan tradisi masyarakat yang membantu menjaga harmoni"]],
      visual: { type: "flow", title: "Tahap Penanganan Konflik (UU 7/2012)", items: [
        { title: "Pencegahan", text: "Memelihara kondisi damai, sistem peringatan dini, dan penyelesaian perselisihan secara damai." },
        { title: "Penghentian", text: "Menghentikan kekerasan, menyelamatkan dan melindungi korban." },
        { title: "Pemulihan", text: "Rekonsiliasi, rehabilitasi, dan rekonstruksi pascakonflik." }
      ] },
      reallife: [
        { title: "Kearifan lokal", text: "Tradisi Pela Gandong di Maluku berperan dalam membangun kembali hubungan antarkomunitas setelah konflik." },
        { title: "Tawuran pelajar", text: "Banyak tawuran dipicu provokasi di media sosial. Mediasi antarsekolah dan program bersama dapat mencegah konflik berulang." }
      ],
      think: {
        q: "Sebuah video perkelahian dua pemuda dari kampung berbeda viral dengan narasi yang menyulut sentimen antarkelompok. Langkah pencegahan paling tepat adalah...",
        options: [
          { t: "Menyebarkan video agar semua waspada", ok: false, fb: "Menyebarkan video dengan narasi provokatif justru memperluas ketegangan." },
          { t: "Meminta tokoh masyarakat kedua pihak bertemu, meluruskan informasi, dan menyerahkan penanganan hukum kepada aparat", ok: true, fb: "Tepat. Ini mengombinasikan mediasi, klarifikasi informasi, dan penegakan hukum — sesuai tahap pencegahan konflik." },
          { t: "Mengumpulkan massa untuk membela kampung sendiri", ok: false, fb: "Ini berpotensi memicu kekerasan yang lebih besar." },
          { t: "Mendiamkan karena hanya masalah pribadi", ok: false, fb: "Masalah pribadi yang dibingkai sentimen kelompok perlu segera ditangani agar tidak meluas." }
        ]
      },
      src: ["jdih", "sibi"]
    },
    {
      id: "semboyan-bti", cat: "bhinneka", level: "SMA", duration: 18,
      title: "Bhinneka Tunggal Ika: Makna dan Tantangan",
      desc: "Asal-usul semboyan negara, kedudukannya, dan relevansinya menghadapi politik identitas.",
      objectives: ["Menjelaskan asal-usul semboyan Bhinneka Tunggal Ika", "Menganalisis kedudukan semboyan dalam peraturan perundang-undangan", "Mengevaluasi ancaman politik identitas terhadap persatuan"],
      hook: "Semboyan berusia lebih dari enam abad ini tetap relevan untuk menjawab tantangan polarisasi hari ini.",
      explore: [
        "Bhinneka Tunggal Ika berasal dari Kakawin Sutasoma karya Mpu Tantular pada masa Kerajaan Majapahit (abad ke-14). Ungkapan lengkapnya: “Bhinneka tunggal ika tan hana dharma mangrwa”.",
        "Pasal 36A UUD 1945: lambang negara ialah Garuda Pancasila dengan semboyan Bhinneka Tunggal Ika. Ketentuan lebih lanjut diatur dalam UU Nomor 24 Tahun 2009.",
        "Tantangan masa kini: politik identitas yang eksklusif, ujaran kebencian, dan polarisasi. Bhinneka Tunggal Ika menegaskan bahwa identitas boleh beragam, tetapi komitmen kebangsaan tetap satu."
      ],
      terms: [["Politik identitas", "Penggunaan identitas kelompok (agama, suku) sebagai alat mobilisasi politik"], ["Inklusif", "Terbuka dan merangkul semua kelompok"]],
      visual: { type: "compare", title: "Dua Cara Mengelola Keberagaman",
        left: { title: "Inklusif (Bhinneka Tunggal Ika)", items: ["Identitas dihargai, tidak dipertentangkan", "Kebijakan adil untuk semua kelompok", "Dialog dan kerja sama lintas kelompok", "Kritik diarahkan pada gagasan, bukan identitas"] },
        right: { title: "Eksklusif (Ancaman Persatuan)", items: ["Satu identitas dianggap paling berhak", "Diskriminasi terhadap kelompok minoritas", "Segregasi dan saling curiga", "Serangan berbasis SARA"] } },
      reallife: [
        { title: "Kampanye pilkada", text: "Kampanye yang menyerang identitas lawan alih-alih programnya adalah contoh politik identitas eksklusif." },
        { title: "Festival budaya", text: "Festival budaya lintas daerah di sekolah memperkuat rasa memiliki terhadap keberagaman." }
      ],
      think: {
        q: "Seorang calon kepala daerah berkampanye: “Pilihlah pemimpin dari kelompok kita sendiri.” Evaluasi pernyataan tersebut berdasarkan semangat Bhinneka Tunggal Ika!",
        options: [
          { t: "Wajar, karena setiap kelompok perlu wakilnya", ok: false, fb: "Keterwakilan penting, tetapi ajakan memilih semata karena identitas mengabaikan kompetensi dan program, serta berpotensi memecah belah." },
          { t: "Bertentangan dengan semangat Bhinneka Tunggal Ika karena menjadikan identitas sebagai dasar eksklusi; pemilih sebaiknya menilai rekam jejak dan program", ok: true, fb: "Tepat. Analisismu menempatkan kompetensi dan program sebagai dasar memilih tanpa merendahkan identitas apa pun." },
          { t: "Tidak relevan dengan persatuan", ok: false, fb: "Justru sangat relevan: politik identitas eksklusif dapat menimbulkan polarisasi yang panjang." },
          { t: "Sebaiknya dibalas dengan kampanye identitas tandingan", ok: false, fb: "Membalas dengan cara yang sama memperparah polarisasi." }
        ]
      },
      src: ["jdih", "bpip", "mpr"]
    },

    /* ---------- NKRI ---------- */
    {
      id: "nkri", cat: "nkri", level: "SMP", duration: 14,
      title: "Negara Kesatuan Republik Indonesia",
      desc: "Mengenal bentuk negara kesatuan, wilayah NKRI, dan Wawasan Nusantara.",
      objectives: ["Menjelaskan bentuk negara kesatuan dan republik", "Menjelaskan makna Deklarasi Djuanda bagi wilayah Indonesia", "Menunjukkan sikap cinta tanah air"],
      hook: "Laut bukan pemisah, melainkan penghubung pulau-pulau Indonesia.",
      explore: [
        "Pasal 1 ayat (1) UUD 1945: Negara Indonesia ialah Negara Kesatuan, yang berbentuk Republik.",
        "Pasal 37 ayat (5): khusus mengenai bentuk Negara Kesatuan Republik Indonesia tidak dapat dilakukan perubahan.",
        "Deklarasi Djuanda (13 Desember 1957) menyatakan laut di antara pulau-pulau Indonesia adalah bagian dari wilayah Indonesia. Prinsip negara kepulauan ini kemudian diakui dalam Konvensi Hukum Laut PBB (UNCLOS) 1982."
      ],
      terms: [["Negara kesatuan", "Negara dengan satu pemerintahan pusat yang berdaulat"], ["Wawasan Nusantara", "Cara pandang bangsa Indonesia tentang diri dan lingkungannya sebagai satu kesatuan"]],
      visual: { type: "timeline-simple", title: "Tonggak Wilayah NKRI", items: [
        { label: "1945", title: "Proklamasi", text: "Indonesia merdeka pada 17 Agustus 1945." },
        { label: "1957", title: "Deklarasi Djuanda", text: "Laut antarpulau menjadi bagian wilayah Indonesia." },
        { label: "1982", title: "UNCLOS", text: "Konsep negara kepulauan diakui hukum laut internasional." },
        { label: "1985", title: "Ratifikasi", text: "Indonesia mengesahkan UNCLOS melalui UU No. 17 Tahun 1985." }
      ] },
      reallife: [
        { title: "Upacara bendera", text: "Mengikuti upacara dengan khidmat adalah salah satu wujud cinta tanah air." },
        { title: "Produk dalam negeri", text: "Bangga menggunakan produk dan karya anak bangsa ikut memperkuat Indonesia." }
      ],
      think: {
        q: "Mengapa Deklarasi Djuanda sangat penting bagi Indonesia?",
        options: [
          { t: "Karena membuat Indonesia memiliki banyak pulau baru", ok: false, fb: "Jumlah pulau tidak bertambah. Yang berubah adalah status laut di antara pulau-pulau." },
          { t: "Karena laut di antara pulau-pulau menjadi wilayah Indonesia sehingga wilayah kita menjadi satu kesatuan utuh", ok: true, fb: "Tepat! Tanpa Deklarasi Djuanda, ada laut bebas di antara pulau-pulau Indonesia." },
          { t: "Karena mengubah ibu kota negara", ok: false, fb: "Deklarasi Djuanda tidak berkaitan dengan ibu kota." },
          { t: "Karena menambah jumlah provinsi", ok: false, fb: "Deklarasi Djuanda berkaitan dengan wilayah laut, bukan pembagian provinsi." }
        ]
      },
      src: ["mpr", "jdih", "sibi"]
    },
    {
      id: "bela-negara", cat: "nkri", level: "SMP", duration: 12,
      title: "Bela Negara",
      desc: "Bela negara bukan hanya tugas tentara. Pelajar pun bisa membela negara.",
      objectives: ["Menjelaskan dasar hukum bela negara", "Menyebutkan nilai dasar bela negara", "Memberi contoh bela negara bagi pelajar"],
      hook: "Belajar sungguh-sungguh hari ini adalah salah satu cara membela negara.",
      explore: [
        "Pasal 27 ayat (3) UUD 1945: setiap warga negara berhak dan wajib ikut serta dalam upaya pembelaan negara.",
        "Pasal 30 ayat (1): setiap warga negara berhak dan wajib ikut serta dalam usaha pertahanan dan keamanan negara.",
        "Bela negara bisa dilakukan secara nonfisik: belajar dengan tekun, menjaga persatuan, mencintai budaya Indonesia, dan melawan hoaks."
      ],
      terms: [["Bela negara", "Sikap dan perilaku warga negara yang dijiwai kecintaan kepada NKRI untuk menjaga kelangsungan hidup bangsa"]],
      visual: { type: "grid", title: "Nilai Dasar Bela Negara (UU No. 23 Tahun 2019)", items: [
        { icon: "❤️", title: "Cinta Tanah Air", text: "Bangga dan peduli pada Indonesia." },
        { icon: "🧠", title: "Sadar Berbangsa dan Bernegara", text: "Paham hak dan kewajiban sebagai warga negara." },
        { icon: "⭐", title: "Setia pada Pancasila", text: "Meyakini Pancasila sebagai ideologi negara." },
        { icon: "🤲", title: "Rela Berkorban", text: "Mau mendahulukan kepentingan bangsa." },
        { icon: "💪", title: "Kemampuan Awal Bela Negara", text: "Sehat, disiplin, dan berprestasi." }
      ] },
      reallife: [
        { title: "Pelajar berprestasi", text: "Mengharumkan nama Indonesia lewat lomba sains, seni, atau olahraga adalah bentuk bela negara." },
        { title: "Menjaga lingkungan", text: "Menanam pohon dan tidak membuang sampah sembarangan menjaga tanah air tetap lestari." }
      ],
      think: {
        q: "Manakah contoh bela negara yang paling sesuai untuk siswa SMP?",
        options: [
          { t: "Ikut berperang di perbatasan", ok: false, fb: "Itu tugas TNI. Pelajar membela negara dengan cara yang sesuai usianya." },
          { t: "Belajar dengan tekun, disiplin, dan tidak ikut menyebarkan hoaks", ok: true, fb: "Tepat! Bela negara nonfisik sangat penting di era sekarang." },
          { t: "Membenci budaya negara lain", ok: false, fb: "Cinta tanah air tidak berarti membenci negara lain." },
          { t: "Tidak perlu melakukan apa pun karena masih anak-anak", ok: false, fb: "Bela negara adalah hak dan kewajiban setiap warga negara, termasuk pelajar." }
        ]
      },
      src: ["kemhan", "jdih", "mpr"]
    },
    {
      id: "persatuan-kesatuan", cat: "nkri", level: "SMA", duration: 18,
      title: "Persatuan dan Kesatuan Bangsa",
      desc: "Integrasi nasional, Wawasan Nusantara, dan faktor yang memperkuat atau melemahkan persatuan.",
      objectives: ["Menjelaskan konsep integrasi nasional", "Menganalisis faktor pendorong dan penghambat integrasi", "Mengevaluasi kebijakan yang memperkuat persatuan"],
      hook: "Persatuan bukan warisan yang otomatis terjaga. Ia harus terus dirawat oleh setiap generasi.",
      explore: [
        "Integrasi nasional adalah proses penyatuan berbagai kelompok sosial budaya ke dalam satu kesatuan wilayah dan identitas nasional.",
        "Integrasi vertikal menyangkut hubungan pemerintah dan rakyat; integrasi horizontal menyangkut hubungan antarkelompok masyarakat.",
        "Wawasan Nusantara memandang Indonesia sebagai satu kesatuan politik, ekonomi, sosial budaya, dan pertahanan keamanan."
      ],
      terms: [["Integrasi vertikal", "Menjembatani kesenjangan antara pemerintah dan masyarakat"], ["Integrasi horizontal", "Mengurangi kesenjangan antarkelompok masyarakat"]],
      visual: { type: "compare", title: "Faktor Integrasi Nasional",
        left: { title: "Pendorong", items: ["Sejarah perjuangan bersama", "Pancasila dan bahasa Indonesia", "Pembangunan infrastruktur yang menghubungkan daerah", "Pendidikan dan pertukaran budaya"] },
        right: { title: "Penghambat", items: ["Kesenjangan pembangunan antardaerah", "Primordialisme dan etnosentrisme berlebihan", "Hoaks dan provokasi berbasis SARA", "Korupsi yang menurunkan kepercayaan publik"] } },
      reallife: [
        { title: "Pertukaran pelajar", text: "Program pertukaran pelajar antardaerah membuat siswa saling mengenal budaya lain secara langsung." },
        { title: "Pemerataan pembangunan", text: "Pembangunan infrastruktur di daerah terdepan, terluar, dan tertinggal (3T) mengurangi kesenjangan." }
      ],
      think: {
        q: "Mengapa kesenjangan pembangunan antardaerah dapat menjadi ancaman bagi integrasi nasional?",
        options: [
          { t: "Karena masyarakat di daerah tertinggal bisa merasa diperlakukan tidak adil sehingga kepercayaan pada negara menurun", ok: true, fb: "Tepat. Rasa ketidakadilan melemahkan integrasi vertikal dan dapat dimanfaatkan pihak tertentu untuk memecah belah." },
          { t: "Karena semua daerah harus memiliki budaya yang sama", ok: false, fb: "Integrasi tidak menuntut keseragaman budaya." },
          { t: "Tidak ada hubungannya", ok: false, fb: "Ada hubungannya: keadilan sosial adalah fondasi persatuan." },
          { t: "Karena daerah maju akan menyerang daerah tertinggal", ok: false, fb: "Ini kesimpulan yang tidak berdasar." }
        ]
      },
      src: ["sibi", "kemhan"]
    },
    {
      id: "ancaman-nkri", cat: "nkri", level: "SMA", duration: 20,
      title: "Ancaman terhadap NKRI",
      desc: "Ancaman militer dan nonmiliter di berbagai bidang, termasuk ancaman siber.",
      objectives: ["Membedakan ancaman militer dan nonmiliter", "Menganalisis ancaman di bidang ideologi, politik, ekonomi, sosial budaya, dan siber", "Merumuskan strategi menghadapi ancaman nonmiliter"],
      hook: "Ancaman paling berbahaya hari ini mungkin tidak datang dengan senjata, tetapi lewat layar ponsel.",
      explore: [
        "Ancaman militer menggunakan kekuatan bersenjata, misalnya agresi, pelanggaran wilayah, dan pemberontakan bersenjata.",
        "Ancaman nonmiliter tidak menggunakan senjata, misalnya di bidang ideologi (radikalisme), politik, ekonomi, sosial budaya (narkoba, intoleransi), teknologi (serangan siber), dan keselamatan umum (bencana, pandemi).",
        "Menghadapi ancaman nonmiliter memerlukan peran seluruh komponen bangsa, termasuk pelajar yang melek digital dan berpikir kritis."
      ],
      terms: [["Ancaman hibrida", "Gabungan ancaman militer dan nonmiliter"], ["Radikalisme", "Paham yang menghendaki perubahan drastis dengan cara kekerasan"]],
      visual: { type: "grid", title: "Peta Ancaman Nonmiliter", items: [
        { icon: "🧭", title: "Ideologi", text: "Penyebaran paham yang bertentangan dengan Pancasila, termasuk radikalisme daring." },
        { icon: "🏛️", title: "Politik", text: "Polarisasi ekstrem dan intervensi asing dalam proses politik." },
        { icon: "💹", title: "Ekonomi", text: "Penyelundupan, korupsi, dan ketergantungan berlebihan pada impor." },
        { icon: "🎭", title: "Sosial Budaya", text: "Narkoba, intoleransi, dan lunturnya nilai kebersamaan." },
        { icon: "🛰️", title: "Teknologi & Siber", text: "Peretasan, pencurian data, dan operasi disinformasi." },
        { icon: "🌋", title: "Keselamatan Umum", text: "Bencana alam dan wabah penyakit." }
      ] },
      reallife: [
        { title: "Kebocoran data", text: "Kebocoran data pribadi dapat dimanfaatkan untuk penipuan dan manipulasi. Menjaga keamanan akun adalah bagian dari ketahanan nasional." },
        { title: "Narkoba di kalangan remaja", text: "Penyalahgunaan narkoba merusak generasi muda yang menjadi penerus bangsa." }
      ],
      think: {
        q: "Akun anonim mengajak pelajar bergabung dengan grup tertutup yang menyebarkan kebencian terhadap negara dan kelompok lain. Strategi apa yang paling tepat?",
        options: [
          { t: "Bergabung dulu untuk mencari tahu", ok: false, fb: "Bergabung berisiko terpapar propaganda. Lebih aman untuk tidak terlibat dan segera melapor." },
          { t: "Tidak bergabung, menyimpan bukti, melaporkan ke platform dan pihak berwenang, serta berbicara dengan guru atau orang tua", ok: true, fb: "Tepat. Ini langkah aman dan bertanggung jawab menghadapi ancaman ideologi di ruang digital." },
          { t: "Menantang admin grup berdebat", ok: false, fb: "Berdebat dengan akun propaganda jarang efektif dan dapat membahayakan dirimu." },
          { t: "Membagikan tautan grup ke teman agar mereka waspada", ok: false, fb: "Membagikan tautan justru dapat memperluas jangkauan grup tersebut." }
        ]
      },
      src: ["kemhan", "komdigi"]
    },
    {
      id: "peran-generasi-muda", cat: "nkri", level: "SMA", duration: 16,
      title: "Peran Generasi Muda",
      desc: "Pemuda sebagai agen perubahan dalam sejarah dan masa depan Indonesia.",
      objectives: ["Menganalisis peran pemuda dalam sejarah Indonesia", "Menjelaskan peran pemuda menurut UU Kepemudaan", "Merancang proyek aksi kewarganegaraan"],
      hook: "Hampir setiap babak penting sejarah Indonesia digerakkan oleh anak muda. Babak berikutnya menunggumu.",
      explore: [
        "UU Nomor 40 Tahun 2009 tentang Kepemudaan mendefinisikan pemuda sebagai warga negara berusia 16 sampai 30 tahun.",
        "Pemuda berperan sebagai kekuatan moral, kontrol sosial, dan agen perubahan.",
        "Peran pemuda masa kini: inovasi digital, wirausaha sosial, gerakan lingkungan, relawan kebencanaan, dan pengawasan kebijakan publik."
      ],
      terms: [["Agen perubahan", "Pihak yang mendorong perubahan positif di masyarakat"], ["Proyek aksi", "Kegiatan nyata untuk menyelesaikan masalah di sekitar"]],
      visual: { type: "timeline-simple", title: "Jejak Pemuda dalam Sejarah", items: [
        { label: "1908", title: "Budi Utomo", text: "Didirikan 20 Mei 1908; diperingati sebagai Hari Kebangkitan Nasional." },
        { label: "1928", title: "Sumpah Pemuda", text: "28 Oktober 1928: ikrar satu tanah air, satu bangsa, dan bahasa persatuan." },
        { label: "1945", title: "Peristiwa Rengasdengklok", text: "16 Agustus 1945: golongan muda mendorong proklamasi segera dilaksanakan." },
        { label: "1998", title: "Reformasi", text: "Gerakan mahasiswa mendorong lahirnya era reformasi." }
      ] },
      reallife: [
        { title: "Relawan bencana", text: "Banyak pemuda menjadi relawan saat bencana, mulai dari dapur umum hingga pendampingan anak." },
        { title: "Startup sosial", text: "Anak muda membangun aplikasi untuk mengatasi masalah sampah, pendidikan, dan UMKM." }
      ],
      think: {
        q: "Kamu ingin membuat proyek aksi kewarganegaraan di sekolah tentang sampah plastik. Langkah awal paling tepat adalah...",
        options: [
          { t: "Langsung membuat poster larangan tanpa data", ok: false, fb: "Poster tanpa data jarang mengubah perilaku. Mulailah dengan memahami masalah." },
          { t: "Mengidentifikasi masalah dengan data (misalnya jumlah sampah plastik per hari), lalu merancang solusi bersama warga sekolah", ok: true, fb: "Tepat. Proyek aksi yang baik berbasis data dan melibatkan pihak yang terdampak." },
          { t: "Menunggu sekolah membuat aturan", ok: false, fb: "Pemuda dapat mengambil inisiatif, tidak hanya menunggu." },
          { t: "Mengkritik petugas kebersihan di media sosial", ok: false, fb: "Menyalahkan pihak lain tanpa solusi tidak menyelesaikan masalah." }
        ]
      },
      src: ["jdih", "sibi"]
    },

    /* ---------- KEWARGANEGARAAN DIGITAL ---------- */
    {
      id: "literasi-digital", cat: "digital", level: "SMP", duration: 12,
      title: "Literasi Digital",
      desc: "Empat pilar literasi digital: cakap, etis, aman, dan berbudaya digital.",
      objectives: ["Menjelaskan pengertian literasi digital", "Menyebutkan empat pilar literasi digital", "Menerapkan kebiasaan digital yang sehat"],
      hook: "Bisa memakai ponsel belum tentu literat digital. Literat digital berarti cakap, etis, aman, dan berbudaya.",
      explore: [
        "Literasi digital adalah kemampuan menggunakan teknologi digital secara bijak: mencari, memahami, menilai, dan membuat informasi.",
        "Program literasi digital nasional menggunakan empat pilar: cakap digital (digital skills), etika digital (digital ethics), aman digital (digital safety), dan budaya digital (digital culture).",
        "Warga digital yang baik tahu kapan harus berhenti scrolling, menjaga data pribadi, dan berbicara sopan di internet."
      ],
      terms: [["Literasi", "Kemampuan memahami dan menggunakan informasi"], ["Data pribadi", "Informasi yang dapat mengenali seseorang, misalnya alamat dan nomor telepon"]],
      visual: { type: "grid", title: "4 Pilar Literasi Digital", items: [
        { icon: "🛠️", title: "Cakap Digital", text: "Terampil memakai perangkat, aplikasi, dan mesin pencari." },
        { icon: "💬", title: "Etika Digital", text: "Sopan dan bertanggung jawab saat berinteraksi daring." },
        { icon: "🔐", title: "Aman Digital", text: "Melindungi data pribadi, kata sandi, dan identitas." },
        { icon: "🇮🇩", title: "Budaya Digital", text: "Membawa nilai Pancasila dan Bhinneka Tunggal Ika ke ruang digital." }
      ] },
      reallife: [
        { title: "Kata sandi kuat", text: "Gunakan kata sandi yang panjang dan berbeda untuk setiap akun, serta jangan bagikan kode OTP kepada siapa pun." },
        { title: "Waktu layar", text: "Mengatur waktu layar membantu kamu tetap fokus belajar dan cukup istirahat." }
      ],
      think: {
        q: "Kamu mendapat pesan: “Selamat! Kamu menang kuota gratis. Kirim kode OTP yang masuk ke nomormu.” Apa yang kamu lakukan?",
        options: [
          { t: "Mengirim kodenya karena hadiahnya menarik", ok: false, fb: "Bahaya! Kode OTP dapat dipakai untuk mengambil alih akunmu." },
          { t: "Tidak mengirim kode, mengabaikan dan memblokir pengirim, lalu memberi tahu orang tua", ok: true, fb: "Tepat! Ini pilar aman digital: jangan pernah membagikan kode OTP." },
          { t: "Meneruskan pesan ke teman-teman", ok: false, fb: "Meneruskan pesan penipuan bisa membuat temanmu menjadi korban." },
          { t: "Membalas dan bertanya hadiahnya apa", ok: false, fb: "Membalas pesan penipuan membuat nomormu ditandai sebagai nomor aktif." }
        ]
      },
      src: ["komdigi", "sibi"]
    },
    {
      id: "hoaks", cat: "digital", level: "SMP", duration: 12,
      title: "Mengenali Hoaks",
      desc: "Ciri-ciri hoaks dan cara mengeceknya sebelum membagikan.",
      objectives: ["Menyebutkan ciri-ciri berita hoaks", "Menerapkan langkah cek fakta sederhana", "Membiasakan diri saring sebelum sharing"],
      hook: "Saring sebelum sharing. Satu klik ‘teruskan’ bisa membuat ribuan orang tertipu.",
      explore: [
        "Hoaks adalah informasi bohong yang sengaja dibuat seolah-olah benar.",
        "Ciri hoaks: judul provokatif atau menakutkan, sumber tidak jelas, meminta untuk segera disebarkan, dan tidak ada di media resmi.",
        "Sebelum membagikan, cek sumbernya, bandingkan dengan media tepercaya, dan cari di situs cek fakta seperti turnbackhoax.id atau kanal cek fakta media."
      ],
      terms: [["Hoaks", "Informasi bohong"], ["Cek fakta", "Proses memeriksa kebenaran informasi"]],
      visual: { type: "flow", title: "Langkah Saring Sebelum Sharing", items: [
        { title: "1. Baca sampai habis", text: "Jangan hanya membaca judul." },
        { title: "2. Cek sumber", text: "Siapa yang membuat? Apakah situs resmi?" },
        { title: "3. Cek tanggal", text: "Berita lama sering disebar ulang seolah baru." },
        { title: "4. Bandingkan", text: "Apakah media tepercaya juga memberitakannya?" },
        { title: "5. Putuskan", text: "Ragu? Jangan sebarkan." }
      ] },
      reallife: [
        { title: "Pesan berantai", text: "Pesan seperti “Sebarkan ke 10 grup atau kamu sial” adalah ciri pesan berantai yang tidak dapat dipercaya." },
        { title: "Pengumuman sekolah", text: "Informasi libur sekolah sebaiknya dicek ke wali kelas atau akun resmi sekolah." }
      ],
      think: {
        q: "Kamu menerima foto tangkapan layar ‘surat edaran’ bahwa ujian dibatalkan. Tidak ada logo resmi dan pengirimnya tidak jelas. Apa langkah pertamamu?",
        options: [
          { t: "Langsung meneruskan ke grup kelas", ok: false, fb: "Kalau ternyata hoaks, kamu ikut membuat teman-teman tertipu." },
          { t: "Menanyakan kepada wali kelas atau mengecek akun resmi sekolah", ok: true, fb: "Tepat! Selalu cek ke sumber resmi sebelum percaya dan membagikan." },
          { t: "Berhenti belajar karena ujian pasti batal", ok: false, fb: "Belum tentu! Informasinya belum terverifikasi." },
          { t: "Menambahkan komentar ‘katanya sih’ lalu meneruskan", ok: false, fb: "Menambahkan ‘katanya’ tidak membuat hoaks menjadi aman untuk disebar." }
        ]
      },
      src: ["turnbackhoax", "komdigi"]
    },
    {
      id: "disinformasi", cat: "digital", level: "SMA", duration: 20,
      title: "Misinformasi, Disinformasi, dan Malinformasi",
      desc: "Membedah gangguan informasi dan dampaknya terhadap demokrasi.",
      objectives: ["Membedakan misinformasi, disinformasi, dan malinformasi", "Menganalisis motif dan dampak gangguan informasi", "Menerapkan teknik lateral reading untuk verifikasi"],
      hook: "Tidak semua informasi keliru disebarkan dengan niat jahat — tetapi dampaknya bisa sama berbahayanya.",
      explore: [
        "Kerangka ‘gangguan informasi’ (information disorder) dari Claire Wardle dan Hossein Derakhshan (Dewan Eropa, 2017) membagi informasi bermasalah menjadi tiga jenis.",
        "Misinformasi: informasi salah yang disebarkan tanpa niat merugikan. Disinformasi: informasi salah yang sengaja dibuat atau disebarkan untuk menipu atau merugikan. Malinformasi: informasi yang benar, tetapi digunakan untuk merugikan, misalnya membocorkan data pribadi.",
        "Teknik lateral reading: alih-alih hanya membaca satu situs secara mendalam, buka tab lain untuk memeriksa siapa pembuatnya dan apa kata sumber lain tentang klaim tersebut."
      ],
      terms: [["Lateral reading", "Memverifikasi informasi dengan membandingkan banyak sumber"], ["Konten manipulatif", "Konten asli yang diubah, dipotong, atau diberi konteks keliru"]],
      visual: { type: "grid", title: "Tiga Jenis Gangguan Informasi", items: [
        { icon: "🤷", title: "Misinformasi", text: "Salah + tanpa niat jahat. Contoh: ikut membagikan info kesehatan keliru karena khawatir." },
        { icon: "🎯", title: "Disinformasi", text: "Salah + sengaja menipu. Contoh: video yang dipotong untuk menjatuhkan tokoh politik." },
        { icon: "🗝️", title: "Malinformasi", text: "Benar + digunakan untuk merugikan. Contoh: menyebarkan alamat rumah seseorang (doxing)." }
      ] },
      reallife: [
        { title: "Video dipotong", text: "Potongan pidato tanpa konteks lengkap sering dipakai untuk mengubah makna ucapan seseorang." },
        { title: "Foto lama, narasi baru", text: "Foto bencana dari tahun lalu atau negara lain disebarkan seolah-olah kejadian hari ini." }
      ],
      think: {
        q: "Seorang guru membagikan artikel kesehatan yang ternyata keliru karena ia percaya dan ingin membantu. Kategori apakah ini, dan bagaimana menyikapinya?",
        options: [
          { t: "Disinformasi; guru tersebut harus dilaporkan ke polisi", ok: false, fb: "Tidak ada niat menipu, jadi ini bukan disinformasi. Pendekatan represif juga tidak proporsional." },
          { t: "Misinformasi; sampaikan klarifikasi dengan sopan disertai sumber yang kredibel", ok: true, fb: "Tepat. Misinformasi terjadi tanpa niat jahat sehingga pendekatan edukatif dan santun paling efektif." },
          { t: "Malinformasi; karena isinya tentang kesehatan", ok: false, fb: "Malinformasi adalah informasi benar yang digunakan untuk merugikan, bukan informasi yang keliru." },
          { t: "Bukan masalah karena niatnya baik", ok: false, fb: "Niat baik tidak menghapus dampak informasi yang salah. Tetap perlu diluruskan." }
        ]
      },
      src: ["turnbackhoax", "komdigi"]
    },
    {
      id: "cyberbullying", cat: "digital", level: "SMP", duration: 12,
      title: "Cyberbullying",
      desc: "Mengenali perundungan daring dan cara menghadapinya.",
      objectives: ["Menjelaskan pengertian dan bentuk cyberbullying", "Menerapkan langkah aman saat mengalami atau melihat cyberbullying", "Menjadi upstander, bukan bystander"],
      hook: "Komentar yang ‘cuma bercanda’ bagimu bisa menjadi luka yang lama bagi orang lain.",
      explore: [
        "Cyberbullying adalah perundungan yang dilakukan melalui teknologi digital, misalnya media sosial, gim daring, dan aplikasi pesan.",
        "Bentuknya: menghina di kolom komentar, menyebarkan foto memalukan, membuat akun palsu atas nama orang lain, atau sengaja mengucilkan dari grup.",
        "Kamu bisa menjadi upstander: orang yang berani membela korban dengan cara aman, bukan sekadar menonton (bystander)."
      ],
      terms: [["Bystander", "Orang yang melihat perundungan tetapi diam"], ["Upstander", "Orang yang bertindak membela korban"]],
      visual: { type: "flow", title: "Jika Mengalami Cyberbullying", items: [
        { title: "STOP", text: "Jangan membalas. Balasan sering membuat pelaku makin semangat." },
        { title: "SIMPAN", text: "Simpan bukti berupa tangkapan layar, tautan, dan tanggal." },
        { title: "BLOKIR", text: "Blokir dan laporkan akun pelaku ke platform." },
        { title: "CERITA", text: "Ceritakan kepada orang tua, guru, atau orang dewasa tepercaya." }
      ] },
      reallife: [
        { title: "Grup kelas", text: "Mengirim stiker yang mengejek fisik teman di grup kelas termasuk cyberbullying." },
        { title: "Gim daring", text: "Menghina pemain lain dengan kata-kata kasar saat bermain gim juga termasuk perundungan." }
      ],
      think: {
        q: "Di grup kelas, beberapa teman mengirim meme yang mengejek seorang teman. Kamu tidak ikut, tetapi melihatnya. Apa yang paling tepat?",
        options: [
          { t: "Tertawa saja tanpa membalas", ok: false, fb: "Diam atau ikut tertawa membuat pelaku merasa didukung." },
          { t: "Mengingatkan di grup dengan sopan, menghubungi korban secara pribadi untuk memberi dukungan, dan melapor ke wali kelas jika berlanjut", ok: true, fb: "Tepat! Inilah upstander: membela korban dengan cara aman." },
          { t: "Keluar dari grup tanpa berkata apa pun", ok: false, fb: "Kamu melindungi diri, tetapi korban tetap sendirian." },
          { t: "Membalas dengan mengejek pelaku", ok: false, fb: "Membalas ejekan dengan ejekan menambah perundungan baru." }
        ]
      },
      src: ["kpai", "komdigi"]
    },
    {
      id: "etika-medsos", cat: "digital", level: "SMP", duration: 10,
      title: "Etika Bermedia Sosial",
      desc: "Pikirkan sebelum mengunggah: rumus THINK untuk warganet cerdas.",
      objectives: ["Menjelaskan pentingnya etika di media sosial", "Menerapkan rumus THINK sebelum mengunggah", "Menghargai karya dan privasi orang lain"],
      hook: "Jempolmu adalah wakil dirimu di dunia digital.",
      explore: [
        "Etika bermedia sosial adalah aturan sopan santun saat berkomunikasi di internet.",
        "Sebelum mengunggah atau berkomentar, gunakan rumus THINK: True, Helpful, Inspiring, Necessary, Kind.",
        "Hargai karya orang lain dengan mencantumkan sumber, dan hargai privasi dengan meminta izin sebelum mengunggah foto orang lain."
      ],
      terms: [["Warganet", "Warga internet / pengguna internet"], ["Kredit", "Mencantumkan nama pembuat karya"]],
      visual: { type: "grid", title: "Rumus THINK", items: [
        { icon: "✅", title: "T — True", text: "Apakah informasinya benar?" },
        { icon: "🤝", title: "H — Helpful", text: "Apakah bermanfaat bagi orang lain?" },
        { icon: "💡", title: "I — Inspiring", text: "Apakah menginspirasi atau membangun?" },
        { icon: "❗", title: "N — Necessary", text: "Apakah perlu dibagikan?" },
        { icon: "💛", title: "K — Kind", text: "Apakah disampaikan dengan baik?" }
      ] },
      reallife: [
        { title: "Kolom komentar", text: "Mengkritik karya teman boleh, tetapi sampaikan dengan sopan dan membangun." },
        { title: "Repost karya", text: "Saat membagikan gambar atau video karya orang lain, sebutkan pembuatnya." }
      ],
      think: {
        q: "Temanmu mengunggah video menyanyi. Suaranya kurang bagus, dan ada yang berkomentar kasar. Komentar mana yang memenuhi rumus THINK?",
        options: [
          { t: "“Suaramu jelek, mending berhenti saja.”", ok: false, fb: "Komentar ini tidak baik (Kind) dan tidak membangun (Helpful)." },
          { t: "“Keren berani tampil! Coba latihan pernapasan, pasti makin mantap.”", ok: true, fb: "Tepat! Komentar ini jujur, membangun, dan sopan." },
          { t: "Mengirim emoji tertawa saja", ok: false, fb: "Emoji tertawa di situasi ini bisa terasa mengejek." },
          { t: "Membagikan videonya ke grup lain untuk ditertawakan", ok: false, fb: "Ini perundungan dan melanggar privasi temanmu." }
        ]
      },
      src: ["komdigi", "sibi"]
    },
    {
      id: "jejak-digital", cat: "digital", level: "SMA", duration: 16,
      title: "Jejak Digital dan Pelindungan Data Pribadi",
      desc: "Apa yang kamu unggah hari ini dapat dibaca orang lain bertahun-tahun kemudian.",
      objectives: ["Membedakan jejak digital aktif dan pasif", "Menganalisis dampak jejak digital terhadap masa depan", "Menjelaskan hak subjek data menurut UU Pelindungan Data Pribadi"],
      hook: "Internet hampir tidak pernah lupa. Tangkapan layar membuat unggahan yang sudah dihapus tetap bisa beredar.",
      explore: [
        "Jejak digital aktif adalah data yang sengaja kita bagikan: unggahan, komentar, foto. Jejak digital pasif dikumpulkan tanpa kita sadari: lokasi, riwayat pencarian, cookies.",
        "Jejak digital dapat dilihat oleh panitia seleksi beasiswa, perguruan tinggi, atau perusahaan. Jejak positif dapat menjadi portofolio, jejak negatif dapat merugikan.",
        "UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi memberi hak kepada pemilik data, antara lain hak mendapat informasi tentang penggunaan datanya serta hak meminta penghapusan data dalam kondisi tertentu."
      ],
      terms: [["Jejak digital", "Rekam data aktivitas seseorang di internet"], ["Subjek data", "Orang yang datanya diproses"], ["Doxing", "Menyebarkan data pribadi seseorang tanpa izin untuk merugikan"]],
      visual: { type: "compare", title: "Jejak Digital Aktif vs Pasif",
        left: { title: "Aktif (sengaja)", items: ["Unggahan foto dan video", "Komentar dan cuitan", "Ulasan produk", "Data formulir pendaftaran"] },
        right: { title: "Pasif (tidak disadari)", items: ["Lokasi GPS", "Riwayat pencarian dan tontonan", "Cookies situs web", "Alamat IP dan data perangkat"] } },
      reallife: [
        { title: "Seleksi beasiswa", text: "Beberapa panitia seleksi melihat jejak digital calon penerima untuk menilai karakter dan konsistensi." },
        { title: "Izin aplikasi", text: "Aplikasi senter yang meminta akses kontak dan lokasi patut dicurigai." }
      ],
      think: {
        q: "Lima tahun lalu kamu mengunggah komentar kasar tentang kelompok tertentu. Kini kamu akan mendaftar beasiswa. Tindakan paling bertanggung jawab adalah...",
        options: [
          { t: "Membuat akun baru dan berpura-pura akun lama bukan milikmu", ok: false, fb: "Ini tidak jujur dan tidak menyelesaikan masalah jejak digitalmu." },
          { t: "Menghapus unggahan tersebut, merefleksikan kesalahan, dan membangun jejak digital positif secara konsisten", ok: true, fb: "Tepat. Mengakui kesalahan dan berubah adalah sikap dewasa. Jejak positif yang konsisten memperlihatkan perkembangan dirimu." },
          { t: "Membiarkan saja karena sudah lama", ok: false, fb: "Jejak digital tidak hilang hanya karena waktu berlalu." },
          { t: "Melaporkan orang yang menemukan unggahan itu", ok: false, fb: "Menyalahkan orang lain tidak menyelesaikan tanggung jawab atas unggahanmu sendiri." }
        ]
      },
      src: ["komdigi", "jdih"]
    },
    {
      id: "critical-thinking", cat: "digital", level: "SMA", duration: 18,
      title: "Critical Thinking untuk Warga Negara Digital",
      desc: "Langkah berpikir kritis: dari mengenali klaim hingga menyadari bias diri sendiri.",
      objectives: ["Menerapkan langkah berpikir kritis terhadap informasi publik", "Mengidentifikasi bias kognitif yang umum", "Menyusun argumen dengan pola klaim–alasan–bukti"],
      hook: "Berpikir kritis bukan berarti selalu menolak. Berpikir kritis berarti menimbang bukti sebelum percaya.",
      explore: [
        "Berpikir kritis adalah kemampuan menganalisis dan mengevaluasi informasi secara logis sebelum mengambil kesimpulan.",
        "Bias konfirmasi membuat kita lebih mudah percaya pada informasi yang sesuai dengan keyakinan kita. Menyadari bias ini adalah langkah awal berpikir kritis.",
        "Argumen yang kuat memiliki tiga unsur: klaim (pendapat), alasan (mengapa), dan bukti (data atau fakta pendukung)."
      ],
      terms: [["Bias konfirmasi", "Kecenderungan mencari dan memercayai informasi yang sesuai keyakinan sendiri"], ["Logical fallacy", "Kesalahan dalam bernalar, misalnya menyerang pribadi (ad hominem)"]],
      visual: { type: "flow", title: "5 Langkah Berpikir Kritis", items: [
        { title: "Identifikasi klaim", text: "Apa sebenarnya yang dinyatakan?" },
        { title: "Periksa bukti", text: "Apa datanya? Dari mana sumbernya?" },
        { title: "Cari perspektif lain", text: "Apa kata pihak yang berbeda pendapat?" },
        { title: "Kenali bias", text: "Apakah aku percaya karena bukti atau karena sesuai keinginanku?" },
        { title: "Simpulkan sementara", text: "Ambil kesimpulan dan siap merevisinya jika ada bukti baru." }
      ] },
      reallife: [
        { title: "Debat kebijakan", text: "Saat menilai kebijakan, bandingkan data dari pemerintah, peneliti independen, dan masyarakat terdampak." },
        { title: "Ad hominem", text: "Menyerang pribadi pengkritik (“dia kan masih bocah”) bukan argumen yang membantah isi kritiknya." }
      ],
      think: {
        q: "Di media sosial terjadi perdebatan tentang suatu kebijakan. Sebagian pengguna mengkritik berdasarkan data, sementara yang lain menyebarkan informasi yang belum terbukti. Sikap warga negara digital yang paling tepat adalah...",
        options: [
          { t: "Mendukung pihak yang paling banyak pengikutnya", ok: false, fb: "Jumlah pengikut bukan ukuran kebenaran." },
          { t: "Menilai argumen berdasarkan data dan sumber, menahan diri dari menyebarkan klaim yang belum terbukti, lalu berpendapat dengan santun", ok: true, fb: "Tepat. Ini inti berpikir kritis: menimbang bukti, menyadari bias, dan berpartisipasi secara bertanggung jawab." },
          { t: "Menolak semua kritik karena kebijakan pasti baik", ok: false, fb: "Menolak kritik tanpa menilai datanya adalah bias." },
          { t: "Menerima semua kritik karena pemerintah pasti salah", ok: false, fb: "Ini juga bias. Kritik pun perlu diuji datanya." }
        ]
      },
      src: ["turnbackhoax", "komdigi"]
    }
  ];

  CS.data = Object.assign(CS.data || {}, {
    CATEGORIES: CATEGORIES,
    SOURCES: SOURCES,
    TIMELINE: TIMELINE,
    REFLECTION_QUESTIONS: REFLECTION_QUESTIONS,
    MATERI: MATERI
  });
})(window.CS = window.CS || {});
