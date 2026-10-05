/* CIVICSPACE — Dashboard & Progress */
(function (CS) {
  "use strict";

  CS.pages.dashboard = function () {
    const ui = CS.ui, esc = ui.esc, icon = ui.icon;
    const s = CS.store.get();
    const lv = CS.progress.level();
    const lvl = CS.game.levelFor(s.xp);
    const ov = CS.progress.overall();
    const st = CS.progress.streak();
    const badgeCount = Object.keys(s.badges).length;
    const next = CS.progress.nextMateri();
    const daily = CS.progress.dailyChallenge();
    const dailyDone = !!s.daily[CS.today()];
    const root = document.getElementById("page-root");

    /* ---- Lanjutkan belajar ---- */
    let continueCard;
    if (next) {
      const cat = CS.progress.getCategory(next.cat);
      const pct = CS.progress.materiStatus(next.id) === "new" ? 0 : CS.progress.materiPercent(next.id);
      continueCard =
        '<article class="card continue-card reveal">' +
          '<p class="eyebrow">Lanjutkan Belajar</p>' +
          '<div class="continue-row"><span class="cat-badge" style="--c:' + cat.color + '" aria-hidden="true">' + cat.icon + "</span>" +
          "<div><h3>" + esc(next.title) + '</h3><p class="muted">' + esc(cat.name) + " · ±" + next.duration + " menit</p></div></div>" +
          '<div class="bar-row"><span>Progress</span><b>' + pct + "%</b></div>" + ui.bar(pct, "Progress materi " + next.title) +
          '<a class="btn btn-primary" href="materi-detail.html?id=' + next.id + '">' + (pct ? "Lanjutkan" : "Mulai") + " →</a>" +
        "</article>";
    } else {
      continueCard =
        '<article class="card continue-card reveal"><p class="eyebrow">Lanjutkan Belajar</p>' +
        "<h3>🎉 Semua materi " + lv + " selesai!</h3><p class=\"muted\">Hebat! Coba materi jenjang lain atau ulangi kuis untuk skor sempurna.</p>" +
        '<a class="btn btn-primary" href="materi.html?view=all">Lihat Semua Materi →</a></article>';
    }

    /* ---- Learning path vertikal ---- */
    const path = CS.progress.path();
    const pathHtml = '<ol class="lp-list">' +
      '<li class="lp-item lp-start"><span class="lp-dot" aria-hidden="true">🚀</span><div><b>START</b><small>Mulai perjalanan</small></div></li>' +
      path.map(function (p) {
        const label = p.status === "completed" ? "✓ Completed" : p.status === "current" ? "▶ Continue" : "🔒 Locked";
        const target = p.items.find(function (m) { return !s.completedMateri[m.id]; }) || p.items[0];
        return '<li class="lp-item lp-' + p.status + '"><span class="lp-dot" aria-hidden="true">' + p.cat.icon + "</span>" +
          "<div><b>" + esc(p.cat.name) + "</b><small>" + p.done + "/" + p.total + " materi · <span class=\"lp-status\">" + label + "</span></small></div>" +
          (target ? '<a class="lp-go" href="materi-detail.html?id=' + target.id + '" aria-label="Buka ' + esc(p.cat.name) + '">' + icon("chevron-right") + "</a>" : "") +
          "</li>";
      }).join("") +
      '<li class="lp-item lp-end' + (ov.materi.done === ov.materi.total ? " lp-completed" : "") + '"><span class="lp-dot" aria-hidden="true">👑</span><div><b>CIVIC LEADER</b><small>Selesaikan semua kategori</small></div></li>' +
      "</ol>";

    /* ---- Badge ---- */
    const badges = CS.game.BADGES.map(function (b) {
      const got = !!s.badges[b.id];
      return '<li class="badge-mini ' + (got ? "earned" : "locked") + '" title="' + esc(b.name + " — " + b.desc) + '">' +
        '<span class="bm-icon" aria-hidden="true">' + (got ? b.icon : "🔒") + "</span>" +
        '<span class="bm-name">' + esc(b.name) + '</span><span class="sr-only">' + (got ? "sudah terbuka" : "terkunci: " + esc(b.desc)) + "</span></li>";
    }).join("");

    /* ---- Aktivitas terbaru ---- */
    const recent = s.log.slice(0, 6).map(function (l) {
      return '<li><span class="rl-dot rl-' + esc(l.type) + '" aria-hidden="true"></span><div><p>' + esc(l.label) + "</p><small>" +
        ui.fmtDate(l.date, true) + (l.xp ? " · <b>+" + l.xp + " XP</b>" : "") + "</small></div></li>";
    }).join("") || '<li class="empty">Belum ada aktivitas. Yuk mulai dari satu materi!</li>';

    /* ---- Rekomendasi sesuai mode ---- */
    const rec = lv === "SMP"
      ? [
        { href: "aktivitas.html#minigame", icon: "🎮", title: "Mini Game: Tebak Sila", text: "Tebak sila Pancasila dari contoh perilaku sehari-hari." },
        { href: "aktivitas.html#civic-case", icon: "🔎", title: "Civic Case SMP", text: "Kasus seru dari kehidupan sekolah: hoaks grup kelas, bullying, kerja kelompok." },
        { href: "aktivitas.html#explore", icon: "🗺️", title: "Explore Indonesia", text: "Kenali rumah adat, bahasa, dan kuliner Nusantara." }
      ]
      : [
        { href: "aktivitas.html#simulasi", icon: "🏛️", title: "Simulasi Dewan Kota Muda", text: "Ambil keputusan publik dan lihat dampaknya pada kepercayaan, keadilan, keberlanjutan." },
        { href: "aktivitas.html#debat", icon: "⚔️", title: "Arena Argumen", text: "Susun argumen klaim–alasan–bukti untuk mosi debat aktual." },
        { href: "aktivitas.html#think", icon: "🧠", title: "Think Like a Citizen", text: "Soal HOTS C4–C6 tentang demokrasi, HAM, dan disinformasi." }
      ];

    const statItems = [
      { label: "Level", value: lvl.icon + " " + lvl.name, sub: "Level " + lvl.lv, cls: "stat-level" },
      { label: "XP", value: ui.fmt(s.xp) + " XP", sub: lvl.next ? (lvl.next.min - s.xp) + " XP lagi ke Level " + lvl.next.lv : "Level maksimal!", cls: "stat-xp" },
      { label: "Progress", value: ov.pct + "%", sub: "Overall progress", cls: "stat-progress" },
      { label: "Badge", value: badgeCount, sub: "dari " + CS.game.BADGES.length + " badge", cls: "stat-badge" },
      { label: "Streak", value: st.count + " hari 🔥", sub: st.activeToday ? "Sudah belajar hari ini ✓" : "Belajar hari ini untuk menjaga streak", cls: "stat-streak" }
    ];

    root.innerHTML =
      '<section class="page-hero dash-hero">' +
        '<div class="container dash-hero-grid">' +
          '<div class="fade-up">' +
            '<p class="eyebrow">' + (s.user ? "Siswa " + esc(s.user.jenjang) + " · Kelas " + esc(s.user.kelas) : "Mode tamu") + "</p>" +
            "<h1>Selamat datang, " + esc(ui.userName()) + "! 👋</h1>" +
            '<p class="lead">Siap melanjutkan perjalanan belajar PPKn?</p>' +
            (s.user ? "" : '<button type="button" class="btn btn-gold" id="dash-onboard">Atur profil belajarmu</button>') +
          "</div>" +
          '<div class="level-card fade-up delay-1">' +
            '<div class="level-top"><span class="level-icon" aria-hidden="true">' + lvl.icon + "</span><div><small>Level " + lvl.lv + "</small><b>" + esc(lvl.name) + "</b></div></div>" +
            ui.bar(lvl.pct, "Progres menuju level berikutnya", "progress-gold") +
            '<p class="level-next">' + (lvl.next ? ui.fmt(s.xp) + " / " + ui.fmt(lvl.next.min) + " XP menuju <b>" + esc(lvl.next.name) + "</b>" : "Kamu sudah mencapai level tertinggi 👑") + "</p>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<div class="container">' +
        '<ul class="stat-grid" aria-label="Ringkasan belajar">' + statItems.map(function (x, i) {
          return '<li class="stat-card ' + x.cls + ' reveal" style="--d:' + i * 60 + 'ms"><span class="stat-label">' + x.label + '</span><span class="stat-value">' + x.value + '</span><span class="stat-sub">' + esc(x.sub) + "</span></li>";
        }).join("") + "</ul>" +

        '<div class="dash-grid">' +
          '<div class="dash-main">' +
            continueCard +
            '<section class="card reveal" aria-labelledby="lp-title">' +
              '<div class="card-head"><h2 id="lp-title">Learning Path</h2><a href="materi.html" class="link">Lihat Semua Materi →</a></div>' +
              pathHtml +
            "</section>" +
            '<section class="card reveal" aria-labelledby="rec-title">' +
              '<div class="card-head"><h2 id="rec-title">Rekomendasi untukmu <span class="mode-tag">' + lv + "</span></h2></div>" +
              '<div class="rec-grid">' + rec.map(function (r) {
                return '<a class="rec-card" href="' + r.href + '"><span class="rec-icon" aria-hidden="true">' + r.icon + "</span><b>" + esc(r.title) + "</b><p>" + esc(r.text) + "</p></a>";
              }).join("") + "</div>" +
            "</section>" +
          "</div>" +

          '<aside class="dash-side">' +
            '<section class="card today-card reveal" aria-labelledby="today-title">' +
              '<p class="eyebrow">Today\'s Challenge</p>' +
              '<h2 id="today-title"><span aria-hidden="true">' + daily.icon + "</span> " + esc(daily.title) + "</h2>" +
              "<p>" + esc(daily.text) + "</p>" +
              (dailyDone
                ? '<p class="done-pill">✓ Challenge hari ini selesai</p>'
                : '<a class="btn btn-gold" href="challenge.html#today">Kerjakan (+' + CS.game.XP.daily + " XP)</a>") +
            "</section>" +

            '<section class="card reveal" aria-labelledby="ov-title">' +
              '<div class="card-head"><h2 id="ov-title">Overall Progress</h2><b class="big-pct">' + ov.pct + "%</b></div>" +
              ui.bar(ov.pct, "Overall progress", "progress-lg") +
              '<ul class="ov-list">' +
                ovRow("Materi", ov.materi, "materi.html") +
                ovRow("Kuis (kategori)", ov.quiz, "kuis.html") +
                ovRow("Challenge", ov.challenge, "challenge.html") +
                ovRow("Kasus & HOTS", ov.activity, "aktivitas.html") +
              "</ul>" +
              '<p class="tiny muted">Bobot: materi 40%, kuis 25%, aktivitas 20%, challenge 15% (target ' + CS.progress.CHALLENGE_TARGET + " challenge).</p>" +
            "</section>" +

            '<section class="card reveal" aria-labelledby="badge-title">' +
              '<div class="card-head"><h2 id="badge-title">Badge</h2><a class="link" href="profil.html#badges">Detail →</a></div>' +
              '<ul class="badge-mini-grid">' + badges + "</ul>" +
            "</section>" +

            '<section class="card reveal" aria-labelledby="recent-title">' +
              '<div class="card-head"><h2 id="recent-title">Aktivitas Terbaru</h2><a class="link" href="profil.html#timeline">Semua →</a></div>' +
              '<ul class="recent-list">' + recent + "</ul>" +
            "</section>" +
          "</aside>" +
        "</div>" +
      "</div>";

    function ovRow(label, x, href) {
      const pct = x.total ? Math.round(x.done / x.total * 100) : 0;
      return '<li><a href="' + href + '"><span>' + label + "</span><b>" + x.done + "/" + x.total + "</b></a>" + ui.bar(pct, label) + "</li>";
    }

    const ob = document.getElementById("dash-onboard");
    if (ob) ob.addEventListener("click", function () { ui.openOnboarding(); });
  };
})(window.CS = window.CS || {});
