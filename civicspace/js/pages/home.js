/* CIVICSPACE — Beranda (landing page) */
(function (CS) {
  "use strict";

  CS.pages.home = function () {
    const ui = CS.ui;
    const d = CS.data;
    const s = CS.store.get();

    // Statistik isi platform (dihitung dari data, bukan angka tempelan)
    const stats = [
      [d.MATERI.length, "Materi"],
      [d.QUIZ_BANK.length, "Soal Kuis"],
      [d.CASES.length, "Civic Case"],
      [d.CHALLENGES.length, "Challenge"]
    ];
    document.getElementById("hero-stats").innerHTML = stats.map(function (x) {
      return "<li><b>" + x[0] + "</b><span>" + x[1] + "</span></li>";
    }).join("");

    // Sapaan personal jika sudah onboarding
    const greet = document.getElementById("hero-greet");
    const start = document.getElementById("cta-start");
    const bottom = document.getElementById("cta-bottom");
    if (s.user) {
      const lvl = CS.game.levelFor(s.xp);
      greet.hidden = false;
      greet.innerHTML = "👋 Hai, <b>" + ui.esc(s.user.name) + "</b>! Kamu siswa " + s.user.jenjang + " kelas " + ui.esc(s.user.kelas) +
        " · Level " + lvl.lv + " " + ui.esc(lvl.name) + " · " + ui.fmt(s.xp) + " XP";
      start.innerHTML = "Lanjutkan Belajar <span aria-hidden=\"true\">→</span>";
      start.onclick = null;
      bottom.onclick = null;
    } else {
      greet.hidden = true;
      const openOb = function (e) { e.preventDefault(); ui.openOnboarding(); };
      start.onclick = openOb;
      bottom.onclick = openOb;
    }

    document.getElementById("choose-level").onclick = function () {
      ui.openOnboarding({ edit: !!s.user });
    };

    // Preview learning path
    const path = CS.progress.path();
    const nodes = ['<li class="pp-node pp-start"><span class="pp-dot" aria-hidden="true">🚀</span><span>START</span></li>'];
    path.forEach(function (p) {
      const label = p.status === "completed" ? "✓ Completed" : (p.status === "current" ? "▶ Continue" : "🔒 Locked");
      nodes.push('<li class="pp-node pp-' + p.status + '"><a href="materi.html#cat-' + p.cat.id + '">' +
        '<span class="pp-dot" aria-hidden="true">' + p.cat.icon + "</span>" +
        "<span>" + ui.esc(p.cat.short) + "</span><small>" + label + "</small></a></li>");
    });
    nodes.push('<li class="pp-node pp-end"><span class="pp-dot" aria-hidden="true">👑</span><span>CIVIC LEADER</span></li>');
    document.getElementById("path-preview").innerHTML = nodes.join("");

    // Sumber pembelajaran
    document.getElementById("source-list").innerHTML = Object.keys(d.SOURCES).map(function (k) {
      const src = d.SOURCES[k];
      return '<li><a href="' + src.url + '" target="_blank" rel="noopener noreferrer" class="source-card">' +
        '<span class="source-name">' + ui.esc(src.name) + "</span>" +
        '<span class="source-url">' + ui.esc(src.url.replace("https://", "")) + ' <span aria-hidden="true">↗</span><span class="sr-only">(membuka tab baru)</span></span></a></li>';
    }).join("");
  };
})(window.CS = window.CS || {});
