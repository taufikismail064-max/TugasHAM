/* =========================================================
   CIVICSPACE — data-activity.js
   Civic Case, Think Like a Citizen (HOTS), Civic Challenge,
   Explore Indonesia, Civic Figures, Mini Game, Simulasi, Debat.
   ========================================================= */
(function (CS) {
  "use strict";

  /* ---------------- CIVIC CASE ---------------- */
  const CASES = [
    /* ===== SMP ===== */
    { id: "smp-01", lv: "SMP", theme: "Media Sosial", icon: "📲", materi: "hoaks",
      title: "Hoaks di Grup Kelas",
      story: "Malam hari, Bima mendapat pesan berantai: “BESOK SEKOLAH DILIBURKAN karena ada rapat guru! Sebarkan!” Tanpa memeriksa sumbernya, Bima langsung meneruskan pesan itu ke grup kelas. Esok paginya, separuh kelas tidak masuk sekolah — ternyata sekolah tidak libur.",
      q: "Apa tindakan paling tepat yang seharusnya dilakukan Bima?",
      options: [
        { t: "Meneruskan pesan karena lebih baik berjaga-jaga", ok: false, fb: "Justru karena diteruskan tanpa dicek, banyak teman dirugikan." },
        { t: "Mengecek kebenarannya kepada wali kelas atau akun resmi sekolah sebelum membagikan", ok: true, fb: "Tepat! Sumber resmi adalah cara tercepat memastikan kebenaran informasi." },
        { t: "Meneruskan dengan tambahan kata “katanya”", ok: false, fb: "Kata “katanya” tidak membuat informasi palsu menjadi aman." },
        { t: "Diam saja dan ikut tidak masuk sekolah", ok: false, fb: "Bima tetap dirugikan. Cek dulu agar tidak tertipu." }
      ],
      lesson: "Saring sebelum sharing. Informasi tentang sekolah selalu cek ke sumber resmi." },
    { id: "smp-02", lv: "SMP", theme: "Bullying", icon: "🛑", materi: "ham-sehari-hari",
      title: "Julukan yang Menyakitkan",
      story: "Raka bertubuh lebih kecil dibanding teman-temannya. Beberapa teman memanggilnya “Si Kecil” setiap hari sambil tertawa. Raka mulai sering menyendiri dan enggan masuk kelas.",
      q: "Sebagai teman sekelas, apa yang paling tepat kamu lakukan?",
      options: [
        { t: "Ikut memanggil karena itu hanya bercanda", ok: false, fb: "Bercanda yang membuat orang lain sedih dan takut bukan lagi bercanda, melainkan perundungan." },
        { t: "Mengajak teman-teman berhenti, menemani Raka, dan memberi tahu wali kelas jika ejekan berlanjut", ok: true, fb: "Tepat! Kamu menjadi upstander yang melindungi hak Raka untuk merasa aman." },
        { t: "Menyarankan Raka pindah sekolah", ok: false, fb: "Bukan Raka yang harus pergi. Perundungannya yang harus dihentikan." },
        { t: "Membalas mengejek pelaku", ok: false, fb: "Membalas ejekan hanya menambah masalah baru." }
      ],
      lesson: "Setiap siswa berhak belajar dengan aman. Diam membuat perundungan terus berlangsung." },
    { id: "smp-03", lv: "SMP", theme: "Kerja Kelompok", icon: "👥", materi: "pancasila-sehari-hari",
      title: "Satu Anggota Tidak Bekerja",
      story: "Kelompok Nadia mendapat tugas membuat poster. Salah satu anggota, Fajar, tidak pernah ikut mengerjakan dan hanya menitip nama. Anggota lain kesal dan ingin mencoret nama Fajar tanpa bicara terlebih dahulu.",
      q: "Langkah paling adil yang bisa dilakukan kelompok Nadia adalah...",
      options: [
        { t: "Langsung mencoret nama Fajar", ok: false, fb: "Keputusan tanpa komunikasi bisa terasa tidak adil. Fajar perlu diberi kesempatan menjelaskan." },
        { t: "Mengajak Fajar bicara, menanyakan kendalanya, lalu membagi tugas yang jelas dan disepakati", ok: true, fb: "Tepat! Musyawarah dan pembagian tugas yang jelas adalah wujud sila ke-4 dan ke-5." },
        { t: "Membiarkannya agar tidak ribut", ok: false, fb: "Membiarkan berarti tidak adil bagi anggota yang bekerja." },
        { t: "Menyindir Fajar di media sosial", ok: false, fb: "Menyindir di media sosial bisa menjadi perundungan dan tidak menyelesaikan masalah." }
      ],
      lesson: "Kerja kelompok yang adil dimulai dari komunikasi dan pembagian tugas yang jelas." },
    { id: "smp-04", lv: "SMP", theme: "Keberagaman", icon: "🕌", materi: "toleransi",
      title: "Hari Raya Teman Sekelas",
      story: "Menjelang hari raya Nyepi, Made izin tidak masuk sekolah. Beberapa teman berkomentar, “Enak banget libur sendiri!” dan menganggap Made malas.",
      q: "Bagaimana sikap yang paling tepat?",
      options: [
        { t: "Ikut berkomentar bahwa Made malas", ok: false, fb: "Made menjalankan ibadah, bukan malas. Komentar ini tidak menghormati keyakinannya." },
        { t: "Menjelaskan kepada teman-teman bahwa Made sedang menjalankan ibadah dan mengucapkan selamat hari raya kepadanya", ok: true, fb: "Tepat! Menghormati ibadah teman adalah wujud sila pertama dan toleransi." },
        { t: "Meminta guru melarang izin karena alasan agama", ok: false, fb: "Kebebasan beribadah dijamin Pasal 29 ayat (2) UUD 1945." },
        { t: "Tidak peduli", ok: false, fb: "Tidak ikut mengejek itu baik, tetapi membantu teman memahami lebih baik lagi." }
      ],
      lesson: "Kebebasan beribadah dijamin UUD 1945. Menghormati ibadah teman memperkuat persatuan." },
    { id: "smp-05", lv: "SMP", theme: "Aturan Sekolah", icon: "📏", materi: "hak-kewajiban-wn",
      title: "Aturan yang Dianggap Tidak Adil",
      story: "Sekolah membuat aturan baru: siswa dilarang membawa ponsel ke kelas. Banyak siswa kesal dan berencana melanggar bersama-sama sebagai bentuk protes.",
      q: "Cara menyikapi aturan tersebut secara demokratis adalah...",
      options: [
        { t: "Melanggar bersama-sama agar aturan dicabut", ok: false, fb: "Melanggar bersama bukan cara yang tertib dan bisa merugikan semua siswa." },
        { t: "Menaati aturan sambil menyampaikan usulan melalui OSIS atau perwakilan kelas dengan alasan yang jelas", ok: true, fb: "Tepat! Menaati aturan sambil menyampaikan aspirasi secara tertib adalah sikap warga negara yang baik." },
        { t: "Menghina kepala sekolah di media sosial", ok: false, fb: "Ini tidak sopan dan dapat melanggar hukum." },
        { t: "Mogok sekolah", ok: false, fb: "Mogok sekolah merugikan hakmu sendiri untuk belajar." }
      ],
      lesson: "Aturan yang belum tepat dapat diubah melalui aspirasi yang tertib, bukan pelanggaran." },
    { id: "smp-06", lv: "SMP", theme: "Gotong Royong", icon: "🧹", materi: "pancasila-sehari-hari",
      title: "Kerja Bakti Hari Sabtu",
      story: "RT tempat tinggal Lala mengadakan kerja bakti membersihkan selokan pada hari Sabtu. Lala ingin bermain gim seharian, dan berpikir, “Kan sudah banyak orang dewasa yang ikut.”",
      q: "Apa keputusan terbaik bagi Lala?",
      options: [
        { t: "Tidak ikut karena anak-anak tidak wajib", ok: false, fb: "Mungkin tidak diwajibkan, tetapi lingkungan bersih adalah tanggung jawab bersama." },
        { t: "Ikut membantu sesuai kemampuannya, misalnya mengumpulkan sampah atau membagikan minum", ok: true, fb: "Tepat! Gotong royong bisa dilakukan sesuai kemampuan masing-masing." },
        { t: "Ikut sebentar lalu pulang diam-diam", ok: false, fb: "Kalau perlu pulang lebih awal, sebaiknya berpamitan dengan sopan." },
        { t: "Menyuruh adiknya menggantikan", ok: false, fb: "Tanggung jawab sebaiknya tidak dilempar kepada orang lain." }
      ],
      lesson: "Gotong royong adalah kepribadian bangsa Indonesia dan wujud sila ketiga dan kelima." },
    { id: "smp-07", lv: "SMP", theme: "Media Sosial", icon: "🖼️", materi: "cyberbullying",
      title: "Foto Teman Dijadikan Meme",
      story: "Saat pelajaran olahraga, Tio terjatuh dan ada yang memotretnya. Foto itu diedit menjadi meme lucu dan dibagikan ke grup angkatan. Tio malu dan tidak mau sekolah.",
      q: "Kamu menerima meme itu. Apa yang paling tepat dilakukan?",
      options: [
        { t: "Meneruskan ke grup lain karena lucu", ok: false, fb: "Meneruskan berarti ikut melakukan perundungan." },
        { t: "Tidak meneruskan, meminta pembuat menghapusnya, mendukung Tio, dan melapor ke guru", ok: true, fb: "Tepat! Kamu menghormati privasi dan martabat Tio." },
        { t: "Memberi emoji tertawa saja", ok: false, fb: "Emoji tertawa bisa membuat pelaku merasa didukung." },
        { t: "Menyimpan meme di galeri", ok: false, fb: "Menyimpan tidak membantu. Lebih baik ikut menghentikan penyebarannya." }
      ],
      lesson: "Mengunggah foto memalukan orang lain tanpa izin adalah cyberbullying dan melanggar privasi." },
    { id: "smp-08", lv: "SMP", theme: "Demokrasi Sekolah", icon: "🗳️", materi: "pengertian-demokrasi",
      title: "Calon Ketua Kelas Membagikan Permen",
      story: "Saat pemilihan ketua kelas, Dimas membagikan permen dan berkata, “Yang dapat permen, pilih aku ya!” Teman-teman yang sudah menerima permen merasa tidak enak jika tidak memilihnya.",
      q: "Bagaimana sikapmu sebagai pemilih?",
      options: [
        { t: "Memilih Dimas karena sudah menerima permen", ok: false, fb: "Pilihan seharusnya bebas, bukan karena merasa berutang budi." },
        { t: "Memilih calon berdasarkan program dan kemampuannya, bukan karena hadiah", ok: true, fb: "Tepat! Ini latihan asas bebas dan jujur dalam pemilihan." },
        { t: "Meminta permen lebih banyak", ok: false, fb: "Ini justru mendukung praktik yang tidak jujur." },
        { t: "Tidak ikut memilih", ok: false, fb: "Kamu tetap bisa memilih dengan bebas sesuai hati nurani." }
      ],
      lesson: "Memberi hadiah untuk memengaruhi pilihan adalah bibit politik uang. Pilihlah berdasarkan program." },
    { id: "smp-09", lv: "SMP", theme: "Kejujuran", icon: "👛", materi: "nilai-pancasila",
      title: "Dompet di Kantin",
      story: "Sinta menemukan dompet berisi uang dan kartu pelajar milik kakak kelas di kantin. Temannya berbisik, “Ambil saja uangnya, tidak ada yang tahu.”",
      q: "Apa yang sebaiknya dilakukan Sinta?",
      options: [
        { t: "Mengambil uangnya dan membuang dompetnya", ok: false, fb: "Ini mencuri dan merugikan orang lain." },
        { t: "Menyerahkan dompet utuh kepada pemiliknya atau guru piket", ok: true, fb: "Tepat! Kejujuran adalah wujud nilai ketuhanan dan kemanusiaan." },
        { t: "Mengambil sedikit uang sebagai imbalan", ok: false, fb: "Mengambil tanpa izin tetap tidak jujur, berapa pun jumlahnya." },
        { t: "Membiarkan dompet di kantin", ok: false, fb: "Dompet bisa diambil orang lain. Lebih baik diamankan dan diserahkan." }
      ],
      lesson: "Jujur meskipun tidak ada yang melihat adalah tanda karakter warga negara yang baik." },
    { id: "smp-10", lv: "SMP", theme: "Keberagaman", icon: "🤗", materi: "persatuan-keberagaman",
      title: "Siswa Pindahan",
      story: "Ayu baru pindah dari provinsi lain. Ia belum fasih bahasa daerah setempat. Saat istirahat, kelompok-kelompok teman berbicara dalam bahasa daerah sehingga Ayu sering duduk sendirian.",
      q: "Apa yang bisa kamu lakukan agar Ayu merasa diterima?",
      options: [
        { t: "Membiarkan karena Ayu harus menyesuaikan diri sendiri", ok: false, fb: "Menyesuaikan diri lebih mudah jika teman-teman ikut membantu." },
        { t: "Mengajak Ayu bergabung, berbicara dengan bahasa Indonesia, dan saling belajar bahasa daerah", ok: true, fb: "Tepat! Bahasa Indonesia adalah bahasa persatuan, dan saling belajar budaya memperkuat persahabatan." },
        { t: "Meledek logat Ayu", ok: false, fb: "Meledek logat membuat Ayu semakin terasing." },
        { t: "Memintanya bergabung dengan siswa pindahan lain saja", ok: false, fb: "Ini justru menciptakan pengelompokan." }
      ],
      lesson: "Bahasa Indonesia mempersatukan kita, sementara bahasa daerah memperkaya kita." },

    /* ===== SMA ===== */
    { id: "sma-01", lv: "SMA", theme: "Hoaks Politik", icon: "🎬", materi: "pemilu",
      title: "Potongan Video Calon Presiden",
      story: "Sepekan sebelum pemungutan suara, beredar potongan video 20 detik seorang calon presiden yang seolah-olah merendahkan petani. Video itu ditonton jutaan kali. Belakangan, video lengkap berdurasi 15 menit menunjukkan kalimat itu sedang mengutip pendapat pihak lain untuk dibantah.",
      q: "Analisis paling tepat terhadap kasus tersebut adalah...",
      options: [
        { t: "Ini malinformasi karena videonya asli", ok: false, fb: "Videonya memang asli, tetapi dipotong sehingga menyesatkan. Ini lebih tepat disebut disinformasi melalui konten manipulatif (konteks palsu)." },
        { t: "Ini disinformasi berupa konten yang dipotong dan diberi konteks keliru untuk memengaruhi pemilih", ok: true, fb: "Tepat. Video asli yang dipotong untuk mengubah makna adalah salah satu bentuk disinformasi paling umum menjelang pemilu." },
        { t: "Bukan masalah karena semua kampanye begitu", ok: false, fb: "Menormalkan disinformasi merusak hak pemilih atas informasi yang benar." },
        { t: "Video pendek selalu lebih jujur karena tidak bertele-tele", ok: false, fb: "Durasi pendek justru rawan menghilangkan konteks." }
      ],
      lesson: "Selalu cari versi utuh dan konteks asli sebelum menilai ucapan seseorang." },
    { id: "sma-02", lv: "SMA", theme: "Kebebasan Berpendapat", icon: "🗣️", materi: "konstitusi-masyarakat",
      title: "Kritik Kebijakan Sekolah di Media Sosial",
      story: "Alya menulis utas di media sosial yang mengkritik kenaikan iuran kegiatan sekolah. Ia menyertakan rincian biaya dan usulan alternatif. Pihak sekolah memanggilnya dan memintanya menghapus unggahan karena dinilai ‘mencemarkan nama baik sekolah’.",
      q: "Evaluasi paling tepat atas situasi tersebut adalah...",
      options: [
        { t: "Alya salah karena siswa tidak boleh mengkritik sekolah", ok: false, fb: "Siswa adalah warga negara yang berhak menyampaikan pendapat (Pasal 28E ayat 3)." },
        { t: "Kritik berbasis data dan bernada santun adalah bentuk kebebasan berpendapat yang sah; idealnya sekolah membuka dialog, sementara Alya juga dapat menggunakan saluran internal", ok: true, fb: "Tepat. Analisis ini menyeimbangkan hak berpendapat dengan tanggung jawab dan mendorong penyelesaian dialogis." },
        { t: "Alya boleh menulis apa saja termasuk menghina guru", ok: false, fb: "Kebebasan berpendapat dibatasi oleh penghormatan terhadap hak dan martabat orang lain (Pasal 28J)." },
        { t: "Sekolah boleh memberi sanksi berat agar siswa lain jera", ok: false, fb: "Sanksi atas kritik yang sah dapat membungkam partisipasi dan tidak sesuai semangat demokrasi." }
      ],
      lesson: "Kritik yang baik: berbasis data, santun, menawarkan solusi. Institusi yang sehat: terbuka terhadap kritik." },
    { id: "sma-03", lv: "SMA", theme: "Intoleransi", icon: "⛪", materi: "semboyan-bti",
      title: "Penolakan Rumah Ibadah",
      story: "Sekelompok warga menolak pembangunan rumah ibadah kelompok minoritas di lingkungannya, padahal panitia menyatakan telah menempuh proses perizinan. Penolakan disebarkan melalui media sosial dengan narasi kebencian.",
      q: "Sikap warga negara yang paling sesuai Pancasila dan konstitusi adalah...",
      options: [
        { t: "Mendukung penolakan karena suara mayoritas harus diikuti", ok: false, fb: "Demokrasi Pancasila tidak berarti mayoritas boleh meniadakan hak minoritas." },
        { t: "Mendorong penyelesaian melalui dialog yang difasilitasi pemerintah daerah dan forum kerukunan, berlandaskan hukum serta jaminan kebebasan beribadah", ok: true, fb: "Tepat. Pasal 29 ayat (2) menjamin kebebasan beribadah. Penyelesaian harus berbasis hukum dan dialog, bukan tekanan massa." },
        { t: "Ikut menyebarkan narasi kebencian agar pembangunan dihentikan", ok: false, fb: "Ujaran kebencian merusak persatuan dan dapat melanggar hukum." },
        { t: "Mengabaikan karena bukan agamanya", ok: false, fb: "Menjaga hak kelompok lain adalah tanggung jawab semua warga." }
      ],
      lesson: "Hak beribadah adalah hak konstitusional setiap penduduk, bukan hak yang bergantung pada mayoritas." },
    { id: "sma-04", lv: "SMA", theme: "Demokrasi", icon: "💵", materi: "pemilu",
      title: "Amplop untuk Pemilih Pemula",
      story: "Rafi baru berusia 17 tahun dan akan memilih untuk pertama kali. Sehari sebelum pemungutan suara, seseorang mendatangi rumahnya dan menawarkan amplop berisi uang agar memilih calon tertentu.",
      q: "Apa langkah paling tepat bagi Rafi?",
      options: [
        { t: "Menerima uangnya, tetapi memilih sesuai hati nurani", ok: false, fb: "Menerima uang tetap menyuburkan praktik politik uang dan dapat dipersoalkan secara hukum." },
        { t: "Menolak dengan tegas, mencatat informasi kejadian, dan melaporkannya ke Bawaslu atau pengawas setempat", ok: true, fb: "Tepat. Politik uang merusak kualitas pemilu, dan pelaporan dapat dilakukan ke Bawaslu." },
        { t: "Menerima dan memilih calon itu karena sudah dibayar", ok: false, fb: "Suara tidak untuk diperjualbelikan." },
        { t: "Tidak memilih sama sekali agar aman", ok: false, fb: "Kamu tetap bisa memilih secara bebas. Menghindar tidak menyelesaikan masalah." }
      ],
      lesson: "Tolak politik uang, laporkan, dan pilih berdasarkan rekam jejak serta program." },
    { id: "sma-05", lv: "SMA", theme: "HAM", icon: "🔓", materi: "jejak-digital",
      title: "Doxing terhadap Pengkritik",
      story: "Seorang mahasiswa mengkritik kebijakan pemerintah daerah di media sosial. Tak lama, akun anonim menyebarkan alamat rumah, nomor telepon, dan foto keluarganya disertai ajakan untuk ‘memberi pelajaran’.",
      q: "Bagaimana menganalisis kasus ini dari perspektif HAM?",
      options: [
        { t: "Wajar karena mahasiswa itu yang memulai", ok: false, fb: "Mengkritik kebijakan adalah hak; membalas dengan doxing adalah pelanggaran." },
        { t: "Doxing melanggar hak atas perlindungan diri pribadi dan rasa aman (Pasal 28G) serta dapat menjadi pelanggaran pelindungan data pribadi; korban dapat melapor dan platform wajib menindak", ok: true, fb: "Tepat. Analisis ini mengaitkan kasus dengan hak konstitusional dan UU Pelindungan Data Pribadi." },
        { t: "Bukan pelanggaran karena datanya benar", ok: false, fb: "Informasi yang benar tetapi disebarkan untuk merugikan adalah malinformasi dan dapat melanggar hukum." },
        { t: "Mahasiswa itu sebaiknya berhenti bermedia sosial", ok: false, fb: "Menyalahkan korban tidak menyelesaikan pelanggaran hak." }
      ],
      lesson: "Kebebasan berpendapat harus dilindungi, dan data pribadi tidak boleh dijadikan senjata." },
    { id: "sma-06", lv: "SMA", theme: "Partisipasi Politik", icon: "🧾", materi: "partisipasi-politik",
      title: "Kecewa lalu Golput",
      story: "Nadia kecewa karena janji kampanye kepala daerah sebelumnya tidak terpenuhi. Ia memutuskan tidak akan memilih lagi dan mengajak teman-temannya golput melalui unggahan media sosial.",
      q: "Respons paling konstruktif terhadap kekecewaan Nadia adalah...",
      options: [
        { t: "Golput adalah satu-satunya cara memprotes", ok: false, fb: "Ada banyak bentuk partisipasi untuk menyalurkan kekecewaan secara lebih berdampak." },
        { t: "Menyalurkan kekecewaan dengan menelusuri rekam jejak calon, membandingkan program, memilih secara kritis, dan mengawasi janji kampanye setelah pemilu", ok: true, fb: "Tepat. Partisipasi kritis dan pengawasan berkelanjutan lebih berdampak daripada menarik diri." },
        { t: "Memilih calon secara acak", ok: false, fb: "Memilih tanpa pertimbangan tidak menjawab kekecewaan." },
        { t: "Melaporkan Nadia ke polisi", ok: false, fb: "Tidak memilih adalah hak; mengekspresikan kekecewaan secara damai bukan tindak pidana." }
      ],
      lesson: "Kekecewaan politik paling berdampak jika diubah menjadi partisipasi kritis dan pengawasan." },
    { id: "sma-07", lv: "SMA", theme: "Korupsi", icon: "💼", materi: "lembaga-negara",
      title: "Uang Kas OSIS",
      story: "Sebagai anggota OSIS, Dion menemukan bahwa laporan pengeluaran pentas seni tidak sesuai nota. Ada selisih cukup besar, dan bendahara meminta Dion ‘tidak usah dibesar-besarkan’.",
      q: "Tindakan paling berintegritas bagi Dion adalah...",
      options: [
        { t: "Diam agar tidak bermusuhan dengan bendahara", ok: false, fb: "Diam membiarkan penyimpangan terus terjadi." },
        { t: "Mengumpulkan bukti, meminta klarifikasi secara terbuka dalam rapat OSIS, dan melibatkan pembina jika tidak ada penjelasan", ok: true, fb: "Tepat. Transparansi dan akuntabilitas adalah prinsip antikorupsi yang bisa dimulai dari sekolah." },
        { t: "Menyebarkan tuduhan di media sosial tanpa bukti", ok: false, fb: "Tuduhan tanpa bukti dapat merugikan orang dan melanggar hukum." },
        { t: "Meminta bagian dari selisih uang tersebut", ok: false, fb: "Ini ikut terlibat dalam penyimpangan." }
      ],
      lesson: "Integritas dimulai dari hal kecil. Korupsi tumbuh subur ketika orang memilih diam." },
    { id: "sma-08", lv: "SMA", theme: "Lingkungan", icon: "🏭", materi: "konstitusi-masyarakat",
      title: "Limbah di Sungai Desa",
      story: "Sungai di desa Bayu berubah warna dan berbau setelah sebuah pabrik beroperasi. Warga mengalami gatal-gatal, tetapi sebagian warga bekerja di pabrik tersebut dan takut kehilangan pekerjaan.",
      q: "Langkah warga negara yang paling tepat adalah...",
      options: [
        { t: "Merusak fasilitas pabrik", ok: false, fb: "Kekerasan melanggar hukum dan merugikan banyak pihak." },
        { t: "Mendokumentasikan dampak, meminta uji kualitas air oleh dinas lingkungan hidup, menyampaikan pengaduan resmi, dan mendorong dialog yang juga memperhatikan nasib pekerja", ok: true, fb: "Tepat. Hak atas lingkungan hidup yang baik dan sehat (Pasal 28H ayat 1) diperjuangkan dengan data, saluran resmi, dan solusi yang adil." },
        { t: "Diam karena pabrik memberi lapangan kerja", ok: false, fb: "Ekonomi penting, tetapi tidak boleh mengorbankan kesehatan warga dan lingkungan." },
        { t: "Pindah ke desa lain", ok: false, fb: "Ini tidak menyelesaikan masalah bagi warga lain." }
      ],
      lesson: "Pembangunan yang adil memperhatikan ekonomi sekaligus kesehatan dan lingkungan." },
    { id: "sma-09", lv: "SMA", theme: "Konflik Sosial", icon: "⚔️", materi: "konflik-sosial",
      title: "Tawuran yang Dipicu Media Sosial",
      story: "Akun anonim mengunggah video siswa sekolah A mengejek sekolah B. Komentar saling ejek memanas dan muncul ajakan ‘ketemu sepulang sekolah’. Kamu adalah ketua OSIS sekolah A.",
      q: "Langkah paling tepat untuk mencegah konflik adalah...",
      options: [
        { t: "Membalas ejekan agar sekolah tidak dianggap lemah", ok: false, fb: "Membalas memperbesar konflik." },
        { t: "Segera berkoordinasi dengan pembina dan OSIS sekolah B, meluruskan informasi, meminta akun provokatif dilaporkan, dan menginisiasi kegiatan bersama", ok: true, fb: "Tepat. Ini menerapkan pencegahan konflik: deteksi dini, klarifikasi, dan dialog antarpihak." },
        { t: "Menyebarkan video agar semua tahu", ok: false, fb: "Menyebarkan video provokatif memperluas ketegangan." },
        { t: "Mengabaikan karena hanya di dunia maya", ok: false, fb: "Konflik daring dapat dengan cepat berubah menjadi kekerasan nyata." }
      ],
      lesson: "Provokasi daring perlu ditangani cepat melalui dialog dan klarifikasi sebelum menjadi kekerasan." },
    { id: "sma-10", lv: "SMA", theme: "Kewarganegaraan Digital", icon: "🤖", materi: "critical-thinking",
      title: "Deepfake Guru di Grup Angkatan",
      story: "Beredar video seorang guru yang seolah-olah mengucapkan kata-kata kasar kepada siswa. Beberapa siswa menyadari suaranya terdengar seperti hasil kecerdasan buatan. Video sudah ditonton ratusan kali di grup angkatan.",
      q: "Apa yang paling tepat kamu lakukan?",
      options: [
        { t: "Ikut menyebarkan karena sudah terlanjur viral", ok: false, fb: "Ikut menyebarkan memperbesar kerugian bagi korban." },
        { t: "Tidak menyebarkan, menyampaikan di grup bahwa video belum terverifikasi dan kemungkinan deepfake, lalu melaporkannya ke pihak sekolah", ok: true, fb: "Tepat. Kamu mencegah penyebaran, melindungi martabat korban, dan menyerahkan penanganan kepada pihak yang berwenang." },
        { t: "Langsung menuduh siswa tertentu sebagai pembuatnya", ok: false, fb: "Menuduh tanpa bukti dapat merugikan orang yang tidak bersalah." },
        { t: "Menganggapnya lelucon biasa", ok: false, fb: "Deepfake dapat merusak reputasi seseorang secara serius." }
      ],
      lesson: "Di era AI, melihat belum tentu membuktikan. Verifikasi dan empati wajib berjalan bersama." }
  ];

  /* ---------------- THINK LIKE A CITIZEN (HOTS) ---------------- */
  const HOTS = [
    { id: "t-01", lv: "SMP", hl: "C4", title: "Kantin Sekolah dan Sampah Plastik",
      ctx: "Kantin sekolah menjual banyak minuman kemasan plastik. Setiap hari tempat sampah penuh. Sebagian siswa menyalahkan petugas kebersihan, sebagian lagi menyalahkan kantin.",
      q: "Analisis mana yang paling tepat tentang akar masalahnya?",
      options: [
        { t: "Petugas kebersihan kurang rajin", score: 30, fb: "Petugas bekerja setelah sampah ada. Analisismu belum menyentuh sumber masalah." },
        { t: "Masalahnya melibatkan banyak pihak: pola konsumsi siswa, pilihan kemasan di kantin, dan belum adanya sistem pengurangan sampah", score: 100, fb: "Analisis yang kuat! Kamu melihat masalah sebagai sistem, bukan hanya mencari satu pihak yang disalahkan." },
        { t: "Kantin harus ditutup", score: 20, fb: "Ini solusi ekstrem tanpa analisis penyebab." },
        { t: "Sampah plastik bukan masalah besar", score: 0, fb: "Sampah plastik sulit terurai dan berdampak pada lingkungan." }
      ] },
    { id: "t-02", lv: "SMP", hl: "C5", title: "Ponsel di Kelas",
      ctx: "Kelasmu berdebat: sebagian ingin ponsel boleh dipakai bebas di kelas, sebagian ingin ponsel dilarang total.",
      q: "Keputusan mana yang paling adil dan masuk akal?",
      options: [
        { t: "Bebas total karena ponsel milik pribadi", score: 30, fb: "Hak milik pribadi tetap dibatasi aturan bersama agar tidak mengganggu belajar." },
        { t: "Dilarang total tanpa pengecualian", score: 50, fb: "Cukup tegas, tetapi mengabaikan manfaat ponsel untuk belajar." },
        { t: "Ponsel boleh dipakai untuk kegiatan belajar atas izin guru, dan disimpan saat tidak diperlukan, dengan aturan yang disepakati bersama", score: 100, fb: "Evaluasi yang seimbang! Kamu mempertimbangkan manfaat, risiko, dan musyawarah." },
        { t: "Biarkan setiap siswa memutuskan sendiri", score: 20, fb: "Tanpa aturan bersama, kepentingan yang berbeda bisa saling bertabrakan." }
      ] },
    { id: "t-03", lv: "SMP", hl: "C6", title: "Teman yang Sering Sendiri",
      ctx: "Di kelasmu ada beberapa siswa yang selalu sendirian saat istirahat. Wali kelas meminta OSIS kelas membuat program agar semua siswa merasa diterima.",
      q: "Program mana yang paling kreatif dan berdampak?",
      options: [
        { t: "Mengumumkan bahwa semua harus berteman", score: 30, fb: "Imbauan saja jarang mengubah kebiasaan." },
        { t: "Program ‘Teman Sebangku Bergilir’ dan proyek kelompok campuran setiap bulan, ditambah sesi berbagi cerita budaya daerah", score: 100, fb: "Kreatif! Program ini menciptakan kesempatan nyata untuk saling mengenal." },
        { t: "Memindahkan siswa yang sendirian ke kelas lain", score: 0, fb: "Ini justru mengucilkan." },
        { t: "Memberi hukuman bagi siswa yang tidak mau berteman", score: 20, fb: "Hukuman tidak menumbuhkan pertemanan yang tulus." }
      ] },
    { id: "t-04", lv: "SMP", hl: "C4", title: "Berita Viral tentang Makanan",
      ctx: "Beredar pesan: “Jangan beli jajanan di depan sekolah, semuanya mengandung bahan berbahaya!” Pesan itu tidak menyebutkan sumber atau hasil uji laboratorium.",
      q: "Apa analisismu tentang pesan tersebut?",
      options: [
        { t: "Pasti benar karena banyak yang membagikan", score: 10, fb: "Banyaknya yang membagikan bukan bukti kebenaran." },
        { t: "Pesan itu menggeneralisasi tanpa bukti; perlu dicek ke sumber resmi seperti dinas kesehatan atau BPOM, tetapi tetap waspada memilih jajanan", score: 100, fb: "Analisis kritis! Kamu mengenali generalisasi dan tahu cara memverifikasi." },
        { t: "Pasti hoaks, jadi tidak perlu hati-hati", score: 40, fb: "Belum tentu hoaks sepenuhnya. Verifikasi dulu dan tetap berhati-hati." },
        { t: "Langsung melaporkan semua pedagang", score: 10, fb: "Melaporkan tanpa bukti dapat merugikan pedagang yang tidak bersalah." }
      ] },
    { id: "t-05", lv: "SMA", hl: "C4", title: "Kritik Kebijakan di Media Sosial",
      ctx: "Di media sosial terjadi perdebatan mengenai suatu kebijakan pemerintah. Sebagian pengguna menyampaikan kritik berdasarkan data, sementara pengguna lain menyebarkan informasi yang belum terbukti benar.",
      q: "Bagaimana seharusnya seorang warga negara digital menyikapi situasi tersebut?",
      options: [
        { t: "Mengikuti pendapat yang paling ramai agar aman", score: 10, fb: "Mengikuti keramaian bukan sikap kritis." },
        { t: "Memisahkan klaim berbasis data dari klaim tanpa bukti, memeriksa sumber, lalu berpendapat dengan santun dan menyertakan rujukan", score: 100, fb: "Sangat kritis! Kamu menganalisis kualitas argumen, bukan sekadar memihak." },
        { t: "Menolak semua kritik karena merusak citra pemerintah", score: 10, fb: "Kritik berbasis data adalah bagian sehat dari demokrasi." },
        { t: "Menyebarkan semuanya agar publik menilai sendiri", score: 20, fb: "Menyebarkan klaim belum terbukti ikut memperluas disinformasi." }
      ] },
    { id: "t-06", lv: "SMA", hl: "C5", title: "Pembatasan Internet saat Kerusuhan",
      ctx: "Saat terjadi kerusuhan di suatu daerah, pemerintah membatasi akses media sosial selama beberapa hari dengan alasan mencegah penyebaran hoaks dan provokasi.",
      q: "Evaluasi mana yang paling berimbang?",
      options: [
        { t: "Selalu benar karena keamanan nomor satu", score: 40, fb: "Keamanan penting, tetapi pembatasan hak harus memenuhi syarat tertentu." },
        { t: "Selalu salah karena melanggar kebebasan berekspresi", score: 40, fb: "Kebebasan berekspresi memang bisa dibatasi, asalkan sah dan proporsional." },
        { t: "Pembatasan dapat dibenarkan hanya jika berdasar hukum, bertujuan sah, proporsional, terbatas waktunya, dan diumumkan secara transparan; dampaknya pada akses informasi warga juga harus diperhitungkan", score: 100, fb: "Evaluasi yang matang! Kamu menggunakan kriteria pembatasan hak yang sah (Pasal 28J ayat 2) secara cermat." },
        { t: "Tidak penting dibahas", score: 0, fb: "Akses informasi adalah isu penting bagi demokrasi." }
      ] },
    { id: "t-07", lv: "SMA", hl: "C6", title: "Meningkatkan Partisipasi Pemilih Pemula",
      ctx: "Data di kotamu menunjukkan partisipasi pemilih pemula lebih rendah dibanding kelompok usia lain. Kamu diminta merancang program bersama KPU daerah.",
      q: "Rancangan mana yang paling inovatif dan sesuai prinsip pemilu?",
      options: [
        { t: "Memberi uang saku bagi pemilih pemula yang datang ke TPS", score: 0, fb: "Memberi imbalan untuk memilih rawan menjadi politik uang." },
        { t: "Kampanye konten kreatif tentang cara cek DPT dan membandingkan program calon secara netral, simulasi pemungutan suara di sekolah, dan duta pemilih pemula", score: 100, fb: "Inovatif dan netral! Program ini membangun pemahaman tanpa mengarahkan pilihan." },
        { t: "Mengarahkan pemilih pemula memilih calon yang paling peduli anak muda", score: 10, fb: "Penyelenggara harus netral; mengarahkan pilihan melanggar asas bebas." },
        { t: "Membuat spanduk ajakan memilih saja", score: 40, fb: "Spanduk membantu, tetapi belum menjawab penyebab rendahnya partisipasi." }
      ] },
    { id: "t-08", lv: "SMA", hl: "C5", title: "Mayoritas vs Hak Minoritas",
      ctx: "Dalam rapat kelas, mayoritas siswa memutuskan bahwa acara perpisahan diadakan di tempat yang tidak dapat diakses oleh teman yang memakai kursi roda.",
      q: "Bagaimana mengevaluasi keputusan tersebut?",
      options: [
        { t: "Sah karena diputuskan mayoritas", score: 30, fb: "Prosedurnya demokratis, tetapi hasilnya melanggar hak teman untuk ikut serta." },
        { t: "Perlu ditinjau ulang karena demokrasi Pancasila tidak boleh meniadakan hak sebagian anggota; carilah tempat yang inklusif", score: 100, fb: "Tepat! Demokrasi bukan tirani mayoritas. Keadilan dan kemanusiaan tetap menjadi ukuran." },
        { t: "Teman tersebut sebaiknya tidak ikut", score: 0, fb: "Ini diskriminatif terhadap penyandang disabilitas." },
        { t: "Acara dibatalkan saja", score: 30, fb: "Membatalkan tidak menyelesaikan masalah inklusivitas." }
      ] },
    { id: "t-09", lv: "SMA", hl: "C6", title: "Merancang Gerakan Anti-Hoaks",
      ctx: "Sekolahmu ingin membuat gerakan anti-hoaks yang benar-benar mengubah kebiasaan siswa, bukan sekadar seremoni.",
      q: "Rancangan mana yang paling berdampak?",
      options: [
        { t: "Lomba poster anti-hoaks satu kali", score: 40, fb: "Baik untuk kesadaran awal, tetapi belum membangun kebiasaan." },
        { t: "Tim cek fakta siswa yang memverifikasi kabar di grup sekolah, pelatihan teknik verifikasi bulanan, dan papan klarifikasi digital yang diperbarui rutin", score: 100, fb: "Berdampak dan berkelanjutan! Ada sistem, keterampilan, dan umpan balik nyata." },
        { t: "Melarang siswa memakai media sosial", score: 10, fb: "Larangan total tidak realistis dan tidak membangun keterampilan." },
        { t: "Menghukum siswa yang menyebarkan hoaks", score: 30, fb: "Sanksi tanpa edukasi jarang mengubah kebiasaan." }
      ] },
    { id: "t-10", lv: "SMA", hl: "C4", title: "Survei Elektabilitas",
      ctx: "Sebuah akun mengunggah grafik survei yang menunjukkan calon A unggul jauh. Tidak dicantumkan lembaga survei, jumlah responden, metode, maupun waktu survei.",
      q: "Analisis paling kritis terhadap unggahan tersebut adalah...",
      options: [
        { t: "Calon A pasti menang", score: 0, fb: "Grafik tanpa metodologi tidak dapat dijadikan dasar kesimpulan." },
        { t: "Data tidak dapat dinilai kredibilitasnya karena tidak ada informasi metodologi; perlu dibandingkan dengan survei lembaga yang terdaftar dan transparan", score: 100, fb: "Analisis tajam! Kredibilitas survei bergantung pada transparansi metodologi." },
        { t: "Semua survei pasti bohong", score: 20, fb: "Generalisasi ini juga tidak kritis. Survei yang transparan dapat dievaluasi." },
        { t: "Ikut membagikan sebagai bahan diskusi", score: 20, fb: "Membagikan data yang belum jelas dapat menyesatkan publik." }
      ] },
    { id: "t-11", lv: "SMP", hl: "C5", title: "Lomba Kebersihan Kelas",
      ctx: "Kelasmu ingin menang lomba kebersihan. Seorang teman mengusulkan meminjam tanaman hias kelas lain diam-diam lalu mengembalikannya setelah penilaian.",
      q: "Bagaimana kamu menilai usulan tersebut?",
      options: [
        { t: "Ide cerdas karena nanti dikembalikan", score: 10, fb: "Mengambil tanpa izin tetap tidak jujur, meski dikembalikan." },
        { t: "Tidak jujur dan tidak adil bagi kelas lain; lebih baik kelas membuat dekorasi atau menanam tanaman sendiri", score: 100, fb: "Evaluasi yang berintegritas! Kemenangan yang jujur lebih bermakna." },
        { t: "Boleh asal tidak ketahuan", score: 0, fb: "Kejujuran tidak bergantung pada ketahuan atau tidak." },
        { t: "Minta izin setelah penilaian selesai", score: 20, fb: "Izin seharusnya diminta sebelum, bukan sesudah." }
      ] },
    { id: "t-12", lv: "SMP", hl: "C6", title: "Merayakan Keberagaman Kelas",
      ctx: "Di kelasmu ada siswa dari berbagai suku dan agama. Kamu diminta mengusulkan kegiatan Hari Bhinneka di kelas.",
      q: "Usulan mana yang paling mencerminkan Bhinneka Tunggal Ika?",
      options: [
        { t: "Semua siswa memakai baju seragam yang sama agar kompak", score: 30, fb: "Kompak itu baik, tetapi kegiatan ini belum menampilkan keberagaman." },
        { t: "Pameran kecil: setiap siswa memperkenalkan budaya, makanan, atau bahasa daerahnya, lalu kelas membuat ‘peta keberagaman’ bersama", score: 100, fb: "Kreatif! Semua merasa dihargai dan belajar dari satu sama lain." },
        { t: "Lomba antar-suku untuk menentukan yang terbaik", score: 10, fb: "Mempertandingkan suku dapat memicu perasaan lebih unggul." },
        { t: "Tidak perlu kegiatan karena semua sudah rukun", score: 20, fb: "Kerukunan perlu dirawat, salah satunya melalui kegiatan bersama." }
      ] }
  ];

  /* ---------------- CIVIC CHALLENGE ---------------- */
  const CHALLENGES = [
    { id: "ch-01", cat: "pancasila", icon: "⭐", title: "Pemburu Nilai Pancasila", text: "Temukan satu contoh penerapan nilai Pancasila di lingkungan sekolahmu.", tip: "Perhatikan kegiatan sehari-hari: antre, berdoa, musyawarah, atau gotong royong." },
    { id: "ch-02", cat: "pancasila", icon: "🙏", title: "Tiga Kebaikan", text: "Lakukan tiga kebaikan kecil hari ini untuk orang yang berbeda.", tip: "Contoh: membantu guru membawa buku, menyapa petugas kebersihan, meminjamkan alat tulis." },
    { id: "ch-03", cat: "pancasila", icon: "📝", title: "Sila Favoritku", text: "Tulis sila Pancasila yang paling ingin kamu praktikkan minggu ini, beserta satu rencana aksi.", tip: "Buat rencana yang spesifik: apa, kapan, dan dengan siapa." },
    { id: "ch-04", cat: "konstitusi", icon: "📜", title: "Pasal dalam Hidupku", text: "Pilih satu pasal UUD 1945 dan temukan contohnya dalam kehidupanmu hari ini.", tip: "Coba Pasal 31 (pendidikan), Pasal 28H (kesehatan), atau Pasal 29 (beragama)." },
    { id: "ch-05", cat: "konstitusi", icon: "⚖️", title: "Hak dan Kewajiban Hari Ini", text: "Catat satu hak yang kamu nikmati dan satu kewajiban yang kamu jalankan hari ini.", tip: "Contoh: hak belajar — kewajiban datang tepat waktu." },
    { id: "ch-06", cat: "konstitusi", icon: "🏛️", title: "Kenali Wakilmu", text: "Cari tahu nama satu anggota DPRD atau DPR dari daerah pemilihanmu dan satu isu yang ia perjuangkan.", tip: "Gunakan situs resmi DPR/DPRD atau KPU daerah." },
    { id: "ch-07", cat: "ham", icon: "🤝", title: "Penjaga Privasi", text: "Sebelum mengunggah foto bersama teman hari ini, minta izin terlebih dahulu.", tip: "Cukup tanyakan: “Boleh aku unggah foto ini?”" },
    { id: "ch-08", cat: "ham", icon: "🛑", title: "Upstander Sehari", text: "Jika melihat teman diejek, beranikan diri mengingatkan dengan sopan atau menemani teman yang diejek.", tip: "Utamakan cara yang aman. Libatkan guru jika perlu." },
    { id: "ch-09", cat: "ham", icon: "♿", title: "Cek Aksesibilitas", text: "Amati satu fasilitas di sekolahmu: apakah ramah bagi penyandang disabilitas? Catat usulan perbaikannya.", tip: "Perhatikan tangga, toilet, papan informasi, dan jalur masuk." },
    { id: "ch-10", cat: "demokrasi", icon: "🗳️", title: "Suara di Rapat Kelas", text: "Sampaikan satu usulan atau pendapat dalam diskusi kelas dengan alasan yang jelas.", tip: "Gunakan pola: aku mengusulkan… karena… contohnya…" },
    { id: "ch-11", cat: "demokrasi", icon: "👂", title: "Pendengar Aktif", text: "Dalam satu diskusi hari ini, dengarkan pendapat berbeda sampai selesai tanpa memotong.", tip: "Ulangi inti pendapat temanmu sebelum menanggapi." },
    { id: "ch-12", cat: "demokrasi", icon: "📮", title: "Kotak Aspirasi", text: "Tuliskan satu aspirasi yang membangun untuk sekolahmu dan sampaikan melalui saluran resmi (OSIS/kotak saran).", tip: "Sertakan masalah, alasan, dan usulan solusi." },
    { id: "ch-13", cat: "bhinneka", icon: "🌏", title: "Kenali Budaya Teman", text: "Tanyakan kepada satu teman tentang budaya, bahasa, atau makanan khas daerah asalnya.", tip: "Catat satu hal baru yang kamu pelajari." },
    { id: "ch-14", cat: "bhinneka", icon: "🗣️", title: "Satu Kata Daerah", text: "Pelajari satu ungkapan sapaan dari bahasa daerah yang berbeda dengan bahasamu.", tip: "Gunakan dengan hormat ketika menyapa teman." },
    { id: "ch-15", cat: "bhinneka", icon: "🍲", title: "Kuliner Nusantara", text: "Cari tahu asal-usul satu makanan khas daerah lain dan nilai budaya di baliknya.", tip: "Gunakan menu Explore Indonesia sebagai titik awal." },
    { id: "ch-16", cat: "nkri", icon: "🛡️", title: "Bela Negara ala Pelajar", text: "Lakukan satu aksi bela negara nonfisik hari ini dan catat apa yang kamu lakukan.", tip: "Contoh: belajar tekun, menolak hoaks, membeli produk lokal." },
    { id: "ch-17", cat: "nkri", icon: "🌱", title: "Jaga Bumi Pertiwi", text: "Kurangi penggunaan plastik sekali pakai selama satu hari penuh.", tip: "Bawa botol minum dan tempat makan sendiri." },
    { id: "ch-18", cat: "nkri", icon: "🇮🇩", title: "Karya Anak Bangsa", text: "Temukan satu inovasi atau prestasi anak muda Indonesia dan bagikan ceritanya kepada teman.", tip: "Pastikan sumber beritanya kredibel." },
    { id: "ch-19", cat: "digital", icon: "🔍", title: "Detektif Hoaks", text: "Periksa kebenaran satu informasi yang kamu terima hari ini menggunakan sumber resmi atau situs cek fakta.", tip: "Coba turnbackhoax.id atau kanal cek fakta media nasional." },
    { id: "ch-20", cat: "digital", icon: "🔐", title: "Audit Keamanan Akun", text: "Periksa pengaturan privasi salah satu akun media sosialmu dan aktifkan verifikasi dua langkah.", tip: "Cek juga aplikasi pihak ketiga yang terhubung." },
    { id: "ch-21", cat: "digital", icon: "💛", title: "Komentar Positif", text: "Tulis tiga komentar positif dan membangun di unggahan orang lain hari ini.", tip: "Gunakan rumus THINK sebelum mengirim." },
    { id: "ch-22", cat: "digital", icon: "👣", title: "Cek Jejak Digital", text: "Cari namamu sendiri di mesin pencari. Apakah jejak digitalmu sudah positif?", tip: "Pertimbangkan menghapus atau mengarsipkan unggahan lama yang tidak pantas." },
    { id: "ch-23", cat: "digital", icon: "⏱️", title: "Detoks Digital", text: "Tetapkan satu jam tanpa ponsel hari ini dan gunakan untuk aktivitas bersama keluarga atau teman.", tip: "Matikan notifikasi sementara agar tidak tergoda." },
    { id: "ch-24", cat: "pancasila", icon: "🧹", title: "Gotong Royong Mini", text: "Ajak minimal dua teman membersihkan atau merapikan satu area di sekolah atau rumah.", tip: "Bagi tugas secara adil agar cepat selesai." }
  ];

  /* ---------------- EXPLORE INDONESIA ---------------- */
  const REGIONS = [
    { id: "sumatra", name: "Sumatra", icon: "🌋",
      provinsi: "Aceh, Sumatra Utara, Sumatra Barat, Riau, Kepulauan Riau, Jambi, Sumatra Selatan, Kepulauan Bangka Belitung, Bengkulu, Lampung",
      budaya: "Masyarakat Minangkabau, Batak, Melayu, Aceh, Nias, dan banyak lagi. Minangkabau dikenal dengan sistem kekerabatan matrilineal (garis keturunan ibu).",
      bahasa: "Bahasa Aceh, Batak (Toba, Karo, Mandailing, dll.), Minangkabau, Melayu, Nias, Lampung",
      rumah: "Rumah Gadang (Sumatra Barat), Rumah Bolon (Batak Toba), Rumoh Aceh (Aceh), Rumah Limas (Sumatra Selatan)",
      kesenian: "Tari Saman dari Aceh (Warisan Budaya Takbenda UNESCO, 2011), Tari Tor-tor, Randai, Tari Piring",
      makanan: "Rendang, Mie Aceh, Pempek, Bika Ambon, Seruit",
      fakta: "Bahasa Melayu dari Sumatra dan Semenanjung Malaya menjadi akar bahasa Indonesia, bahasa persatuan kita." },
    { id: "jawa", name: "Jawa", icon: "🏯",
      provinsi: "Banten, DKI Jakarta, Jawa Barat, Jawa Tengah, DI Yogyakarta, Jawa Timur",
      budaya: "Suku Jawa, Sunda, Betawi, Madura, Osing, Tengger, Baduy, dan lainnya. Tradisi gotong royong dan musyawarah desa masih kuat.",
      bahasa: "Bahasa Jawa, Sunda, Madura, Betawi, Osing",
      rumah: "Joglo (Jawa Tengah/DIY), Kasepuhan dan Julang Ngapak (Jawa Barat), Rumah Kebaya (Betawi)",
      kesenian: "Wayang (UNESCO, 2003), Batik (UNESCO, 2009), Angklung (UNESCO, 2010), Gamelan (UNESCO, 2021)",
      makanan: "Gudeg, Rawon, Karedok, Kerak Telor, Nasi Liwet",
      fakta: "Pulau Jawa adalah pulau terpadat di Indonesia; lebih dari separuh penduduk Indonesia tinggal di sini." },
    { id: "kalimantan", name: "Kalimantan", icon: "🌳",
      provinsi: "Kalimantan Barat, Kalimantan Tengah, Kalimantan Selatan, Kalimantan Timur, Kalimantan Utara",
      budaya: "Masyarakat Dayak dengan ratusan subsuku, Banjar, Melayu, Kutai. Hutan dan sungai menjadi pusat kehidupan budaya.",
      bahasa: "Bahasa Banjar, berbagai bahasa Dayak (Ngaju, Kenyah, Iban, dll.), Melayu, Kutai",
      rumah: "Rumah Betang/Rumah Panjang (Dayak), Rumah Lamin (Kalimantan Timur), Rumah Bubungan Tinggi (Banjar)",
      kesenian: "Alat musik Sape (Dayak), Tari Kancet Papatai, Tari Gong, Pasar Terapung Banjarmasin sebagai tradisi niaga",
      makanan: "Soto Banjar, Bubur Pedas Sambas, Juhu Singkah, Amplang",
      fakta: "Ibu Kota Nusantara (IKN) dibangun di Kalimantan Timur berdasarkan UU Nomor 3 Tahun 2022." },
    { id: "sulawesi", name: "Sulawesi", icon: "⛵",
      provinsi: "Sulawesi Utara, Gorontalo, Sulawesi Tengah, Sulawesi Barat, Sulawesi Selatan, Sulawesi Tenggara",
      budaya: "Suku Bugis, Makassar, Toraja, Mandar, Minahasa, Gorontalo, Buton, Kaili. Pelaut Bugis-Makassar terkenal sejak berabad-abad lalu.",
      bahasa: "Bahasa Bugis, Makassar, Toraja, Minahasa (Tombulu, Tondano, dll.), Gorontalo, Mandar",
      rumah: "Tongkonan (Toraja), Rumah Walewangko/Pewaris (Minahasa), Rumah Panggung Bugis (Saoraja)",
      kesenian: "Tari Pakarena (Makassar), Tari Maengket (Minahasa), Tari Kabasaran; seni pembuatan Kapal Pinisi (UNESCO, 2017)",
      makanan: "Coto Makassar, Tinutuan (Bubur Manado), Kapurung, Binte Biluhuta",
      fakta: "Tradisi Mapalus di Minahasa adalah bentuk gotong royong dalam bertani dan kehidupan sosial." },
    { id: "nusra", name: "Bali & Nusa Tenggara", icon: "🏝️",
      provinsi: "Bali, Nusa Tenggara Barat, Nusa Tenggara Timur",
      budaya: "Masyarakat Bali, Sasak, Samawa, Mbojo (Bima), Manggarai, Sumba, Sabu, Rote, Atoni (Timor), dan lainnya.",
      bahasa: "Bahasa Bali, Sasak, Sumbawa, Bima, Manggarai, Sumba, Dawan, Rote",
      rumah: "Rumah adat Bali dengan pola Asta Kosala Kosali, Bale (Sasak), Dalam Loka (Sumbawa), Mbaru Niang (Wae Rebo, NTT), Musalaki (Ende-Lio)",
      kesenian: "Tari Kecak, Tari Pendet, alat musik Sasando (Rote), tenun ikat Sumba dan Flores",
      makanan: "Ayam Betutu, Ayam Taliwang, Plecing Kangkung, Se'i, Jagung Bose",
      fakta: "Subak, sistem irigasi tradisional Bali yang berlandaskan filosofi Tri Hita Karana, diakui UNESCO sebagai Warisan Budaya Dunia (2012)." },
    { id: "maluku", name: "Maluku", icon: "🐚",
      provinsi: "Maluku, Maluku Utara",
      budaya: "Masyarakat Ambon, Ternate, Tidore, Kei, Tanimbar, Seram, Buru, dan lainnya. Dikenal sebagai ‘Kepulauan Rempah’.",
      bahasa: "Bahasa Melayu Ambon, Ternate, Tidore, Kei, dan berbagai bahasa daerah di pulau-pulau Maluku",
      rumah: "Rumah Baileo (Maluku), Rumah Sasadu (Maluku Utara)",
      kesenian: "Tari Cakalele, Tari Lenso, alat musik Tifa dan Totobuang",
      makanan: "Papeda dengan Ikan Kuah Kuning, Ikan Asar, Kohu-kohu",
      fakta: "Tradisi Pela Gandong mengikat persaudaraan antarnegeri (desa), termasuk yang berbeda agama, untuk saling membantu." },
    { id: "papua", name: "Papua", icon: "🏔️",
      provinsi: "Papua, Papua Barat, Papua Selatan, Papua Tengah, Papua Pegunungan, Papua Barat Daya",
      budaya: "Ratusan suku, antara lain Dani, Asmat, Amungme, Sentani, Biak, Marind, Arfak. Seni ukir Asmat terkenal di dunia.",
      bahasa: "Ratusan bahasa daerah — wilayah dengan jumlah bahasa daerah terbanyak di Indonesia",
      rumah: "Honai (Pegunungan Tengah), Rumah Kariwari (Sentani), Rumah Kaki Seribu (Arfak)",
      kesenian: "Tari Yospan, Tari Sajojo, alat musik Tifa, ukiran Asmat, Noken (UNESCO, 2012)",
      makanan: "Papeda, Ikan Bakar Manokwari, Sagu Lempeng, Udang Selingkuh",
      fakta: "Puncak Jaya (Carstensz) di Papua adalah titik tertinggi di Indonesia, dan wilayahnya termasuk yang memiliki keanekaragaman hayati sangat tinggi." }
  ];

  /* ---------------- CIVIC FIGURES ---------------- */
  const FIGURES = [
    { id: "soekarno", name: "Ir. Soekarno", years: "1901 – 1970", role: "Proklamator & Presiden pertama RI", color: "#B91C1C",
      contribution: "Menyampaikan pidato 1 Juni 1945 yang memperkenalkan istilah Pancasila, memimpin Panitia Sembilan, dan menjadi Ketua PPKI.",
      timeline: [["1927", "Mendirikan Perserikatan Nasional Indonesia (kemudian Partai Nasional Indonesia)"], ["1 Juni 1945", "Pidato tentang dasar negara: lahirnya istilah Pancasila"], ["17 Agustus 1945", "Memproklamasikan kemerdekaan bersama Mohammad Hatta"], ["18 Agustus 1945", "Dipilih PPKI sebagai Presiden pertama RI"]] },
    { id: "hatta", name: "Drs. Mohammad Hatta", years: "1902 – 1980", role: "Proklamator & Wakil Presiden pertama RI", color: "#1D4ED8",
      contribution: "Anggota Panitia Sembilan dan Wakil Ketua PPKI. Berperan menyampaikan keberatan wakil Indonesia bagian timur sehingga rumusan sila pertama diubah demi persatuan. Dikenal sebagai Bapak Koperasi Indonesia.",
      timeline: [["1926", "Memimpin Perhimpunan Indonesia di Belanda"], ["17 Agustus 1945", "Proklamator kemerdekaan Indonesia"], ["18 Agustus 1945", "Dipilih sebagai Wakil Presiden pertama"], ["1949", "Memimpin delegasi Indonesia dalam Konferensi Meja Bundar"]] },
    { id: "yamin", name: "Mr. Muhammad Yamin", years: "1903 – 1962", role: "Ahli hukum, sejarawan, dan sastrawan", color: "#7C3AED",
      contribution: "Anggota BPUPKI dan Panitia Sembilan. Menyampaikan gagasan dasar negara pada 29 Mei 1945 dan berperan merumuskan naskah Sumpah Pemuda 1928.",
      timeline: [["1928", "Terlibat dalam Kongres Pemuda II dan perumusan Sumpah Pemuda"], ["29 Mei 1945", "Menyampaikan gagasan dasar negara dalam sidang BPUPKI"], ["22 Juni 1945", "Ikut merumuskan Piagam Jakarta"], ["1953–1955", "Menjabat Menteri Pendidikan, Pengajaran, dan Kebudayaan"]] },
    { id: "soepomo", name: "Prof. Mr. Dr. Soepomo", years: "1903 – 1958", role: "Arsitek UUD 1945", color: "#0F766E",
      contribution: "Menyampaikan gagasan dasar negara pada 31 Mei 1945 dan memimpin panitia kecil perancang batang tubuh UUD 1945.",
      timeline: [["31 Mei 1945", "Menyampaikan gagasan dasar negara dalam sidang BPUPKI"], ["Juli 1945", "Memimpin panitia kecil perancang Undang-Undang Dasar"], ["1945", "Menjadi Menteri Kehakiman pertama Republik Indonesia"], ["1951–1954", "Menjabat Presiden (Rektor) Universitas Indonesia"]] },
    { id: "wahid-hasyim", name: "K.H. Abdul Wahid Hasyim", years: "1914 – 1953", role: "Ulama dan negarawan", color: "#047857",
      contribution: "Anggota BPUPKI, Panitia Sembilan, dan PPKI. Berperan menjembatani golongan Islam dan kebangsaan dalam perumusan dasar negara.",
      timeline: [["1945", "Anggota BPUPKI dan Panitia Sembilan"], ["18 Agustus 1945", "Anggota PPKI dalam pengesahan UUD 1945"], ["1949–1952", "Menjabat Menteri Agama Republik Indonesia"], ["1964", "Ditetapkan sebagai Pahlawan Nasional"]] },
    { id: "maramis", name: "Mr. A.A. Maramis", years: "1897 – 1977", role: "Ahli hukum dan anggota Panitia Sembilan", color: "#C2410C",
      contribution: "Anggota BPUPKI dan Panitia Sembilan yang ikut merumuskan Piagam Jakarta. Kemudian menjabat Menteri Keuangan dan menandatangani Oeang Republik Indonesia (ORI).",
      timeline: [["1945", "Anggota BPUPKI dan Panitia Sembilan"], ["22 Juni 1945", "Ikut menandatangani Piagam Jakarta"], ["1945 & 1947–1948", "Menjabat Menteri Keuangan Republik Indonesia"], ["2019", "Ditetapkan sebagai Pahlawan Nasional"]] },
    { id: "ki-bagus", name: "Ki Bagus Hadikusumo", years: "1890 – 1954", role: "Tokoh Muhammadiyah, anggota BPUPKI & PPKI", color: "#B45309",
      contribution: "Anggota BPUPKI dan PPKI. Pada 18 Agustus 1945 bersedia menerima perubahan rumusan sila pertama menjadi “Ketuhanan Yang Maha Esa” demi persatuan bangsa.",
      timeline: [["1942–1953", "Memimpin Persyarikatan Muhammadiyah"], ["1945", "Anggota BPUPKI"], ["18 Agustus 1945", "Anggota PPKI dalam pengesahan UUD 1945"], ["2015", "Ditetapkan sebagai Pahlawan Nasional"]] },
    { id: "latuharhary", name: "Mr. Johannes Latuharhary", years: "1900 – 1959", role: "Tokoh Maluku, anggota BPUPKI & PPKI", color: "#0369A1",
      contribution: "Anggota BPUPKI dan PPKI yang menyuarakan aspirasi masyarakat Indonesia bagian timur dalam perumusan dasar negara.",
      timeline: [["1945", "Anggota BPUPKI"], ["Agustus 1945", "Anggota PPKI"], ["1950-an", "Gubernur Maluku"], ["2006", "Ditetapkan sebagai Pahlawan Nasional"]] },
    { id: "ki-hajar", name: "Ki Hajar Dewantara", years: "1889 – 1959", role: "Bapak Pendidikan Nasional", color: "#1E3A8A",
      contribution: "Pendiri Perguruan Taman Siswa dan anggota BPUPKI. Semboyannya “Tut Wuri Handayani” menjadi semboyan pendidikan nasional. Hari lahirnya, 2 Mei, diperingati sebagai Hari Pendidikan Nasional.",
      timeline: [["1913", "Menulis kritik “Als ik eens Nederlander was” (Seandainya Aku Seorang Belanda)"], ["3 Juli 1922", "Mendirikan Perguruan Taman Siswa di Yogyakarta"], ["1945", "Anggota BPUPKI"], ["1945", "Menjadi Menteri Pengajaran pertama RI"]] }
  ];

  /* ---------------- MINI GAME (SMP spotlight): Tebak Sila ---------------- */
  const SILA_GAME = [
    { t: "Berdoa sebelum dan sesudah belajar", sila: 1 },
    { t: "Menghormati teman yang sedang beribadah", sila: 1 },
    { t: "Membantu teman yang terkena musibah", sila: 2 },
    { t: "Tidak membeda-bedakan teman berdasarkan suku", sila: 2 },
    { t: "Bangga memakai batik dan produk Indonesia", sila: 3 },
    { t: "Mengikuti upacara bendera dengan khidmat", sila: 3 },
    { t: "Memilih ketua kelas melalui musyawarah", sila: 4 },
    { t: "Menerima keputusan rapat dengan lapang dada", sila: 4 },
    { t: "Membagi tugas piket secara adil", sila: 5 },
    { t: "Menabung dan tidak hidup boros", sila: 5 }
  ];

  /* ---------------- SIMULASI KEPUTUSAN (SMA spotlight) ---------------- */
  const SIMULATION = {
    title: "Simulasi: Dewan Kota Muda",
    intro: "Kamu terpilih menjadi Ketua Dewan Kota Muda. Setiap keputusanmu memengaruhi tiga indikator: Kepercayaan Publik, Keadilan, dan Keberlanjutan. Pilih dengan bijak!",
    meters: [
      { id: "trust", label: "Kepercayaan Publik", icon: "🤝" },
      { id: "justice", label: "Keadilan", icon: "⚖️" },
      { id: "sustain", label: "Keberlanjutan", icon: "🌱" }
    ],
    rounds: [
      { title: "Anggaran Terbatas", text: "Dana kegiatan pemuda kota hanya cukup untuk satu program besar. Usulan datang dari berbagai kelompok.",
        choices: [
          { t: "Konser musik besar yang populer di media sosial", fx: { trust: 10, justice: -10, sustain: -10 }, fb: "Populer, tetapi manfaatnya singkat dan tidak menjangkau kelompok yang membutuhkan." },
          { t: "Membuka musyawarah terbuka dan voting daring untuk menentukan program prioritas", fx: { trust: 15, justice: 10, sustain: 5 }, fb: "Partisipatif! Warga muda merasa memiliki keputusan." },
          { t: "Pelatihan keterampilan digital bagi pemuda dari keluarga prasejahtera", fx: { trust: 5, justice: 15, sustain: 10 }, fb: "Berkeadilan dan berdampak jangka panjang, meskipun kurang populer." }
        ] },
      { title: "Hoaks tentang Dewan", text: "Beredar kabar bohong bahwa Dewan Kota Muda menyalahgunakan dana. Kepercayaan publik menurun.",
        choices: [
          { t: "Melaporkan semua akun pengkritik ke polisi", fx: { trust: -15, justice: -10, sustain: 0 }, fb: "Membungkam kritik merusak kepercayaan dan kebebasan berpendapat." },
          { t: "Memublikasikan laporan keuangan lengkap dan membuka sesi tanya jawab publik", fx: { trust: 20, justice: 5, sustain: 5 }, fb: "Transparansi adalah jawaban terbaik atas hoaks." },
          { t: "Diam dan menunggu isu mereda", fx: { trust: -10, justice: 0, sustain: 0 }, fb: "Diam memberi ruang bagi hoaks untuk berkembang." }
        ] },
      { title: "Taman Kota vs Pusat Perbelanjaan", text: "Investor ingin mengubah taman kota menjadi pusat perbelanjaan yang menjanjikan lapangan kerja.",
        choices: [
          { t: "Langsung menyetujui demi pertumbuhan ekonomi", fx: { trust: -5, justice: -5, sustain: -15 }, fb: "Ekonomi penting, tetapi ruang terbuka hijau dan aspirasi warga terabaikan." },
          { t: "Menolak tanpa kajian", fx: { trust: 0, justice: 0, sustain: 5 }, fb: "Lingkungan terjaga, tetapi keputusan tanpa kajian kurang akuntabel." },
          { t: "Meminta kajian dampak lingkungan dan konsultasi publik, lalu mencari lokasi alternatif", fx: { trust: 10, justice: 10, sustain: 15 }, fb: "Keputusan berbasis bukti dan partisipasi. Inilah tata kelola yang baik!" }
        ] },
      { title: "Fasilitas untuk Semua", text: "Kelompok penyandang disabilitas melaporkan bahwa gedung pertemuan pemuda tidak dapat diakses kursi roda.",
        choices: [
          { t: "Menunda karena anggaran habis", fx: { trust: -10, justice: -15, sustain: 0 }, fb: "Hak atas aksesibilitas tidak boleh terus ditunda." },
          { t: "Mengalokasikan ulang anggaran untuk jalur landai dan melibatkan kelompok disabilitas dalam perencanaan", fx: { trust: 10, justice: 20, sustain: 10 }, fb: "Inklusif! Kebijakan yang baik melibatkan kelompok yang terdampak." },
          { t: "Memindahkan pertemuan kelompok disabilitas ke tempat lain", fx: { trust: -5, justice: -10, sustain: 0 }, fb: "Solusi ini memisahkan, bukan menyertakan." }
        ] }
    ]
  };

  /* ---------------- ARENA ARGUMEN / DEBAT ---------------- */
  const DEBATES = [
    { id: "db-01", lv: "SMA", motion: "Media sosial sebaiknya mewajibkan verifikasi identitas asli bagi setiap pengguna.",
      context: "Pendukung menilai ini mengurangi hoaks dan perundungan. Penentang khawatir terhadap privasi dan keamanan pengkritik.",
      pro: "Pertimbangkan akuntabilitas, penurunan akun palsu, dan perlindungan korban perundungan.",
      kontra: "Pertimbangkan risiko kebocoran data, perlindungan whistleblower, dan kebebasan berekspresi." },
    { id: "db-02", lv: "SMA", motion: "Usia minimal hak pilih di Indonesia sebaiknya diturunkan menjadi 16 tahun.",
      context: "Saat ini warga berusia 17 tahun atau sudah/pernah kawin memiliki hak pilih.",
      pro: "Pertimbangkan kesadaran politik remaja, isu masa depan, dan pendidikan kewarganegaraan.",
      kontra: "Pertimbangkan kematangan, kerentanan terhadap mobilisasi, dan kesiapan literasi politik." },
    { id: "db-03", lv: "SMP", motion: "Sekolah sebaiknya melarang ponsel sepenuhnya selama jam pelajaran.",
      context: "Ponsel bisa membantu belajar, tetapi juga bisa mengganggu konsentrasi.",
      pro: "Pikirkan konsentrasi, interaksi langsung dengan teman, dan pencegahan cyberbullying.",
      kontra: "Pikirkan manfaat belajar digital, keadaan darurat, dan latihan bertanggung jawab." },
    { id: "db-04", lv: "SMP", motion: "Setiap kelas wajib memiliki kegiatan gotong royong mingguan.",
      context: "Gotong royong melatih kebersamaan, tetapi waktu belajar dan kegiatan siswa juga padat.",
      pro: "Pikirkan kebersamaan, tanggung jawab, dan kebersihan lingkungan.",
      kontra: "Pikirkan waktu belajar, keadilan pembagian tugas, dan alternatif kegiatan lain." }
  ];

  CS.data = Object.assign(CS.data || {}, {
    CASES: CASES, HOTS: HOTS, CHALLENGES: CHALLENGES, REGIONS: REGIONS, FIGURES: FIGURES,
    SILA_GAME: SILA_GAME, SIMULATION: SIMULATION, DEBATES: DEBATES
  });
})(window.CS = window.CS || {});
