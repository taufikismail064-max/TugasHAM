/* CIVICSPACE — My Civic Profile */
(function (CS) {
  "use strict";

  CS.pages.profil = function () {
    const ui = CS.ui, esc = ui.esc;
    const root = document.getElementById("page-root");
    const s = CS.store.get();
    const lvl = CS.game.levelFor(s.xp);
    const ov = CS.progress.overall();
    const lv = CS.progress.level();
    const name = ui.userName();
    const initial = (name.trim()[0] || "C").toUpperCase();

    const catRows = CS.data.CATEGORIES.map(function (c) {
      const items = CS.progress.materiFor(lv).filter(function (m) { return m.cat === c.id; });
      const done = items.filter(function (m) { return s.completedMateri[m.id]; }).length;
      const pct = items.length ? done / items.length * 100 : 0;
      return '<li><div class="bar-row"><span>' + c.icon + " " + esc(c.name) + "</span><b>" + done + "/" + items.length + "</b></div>" + ui.bar(pct, c.name) + "</li>";
    }).join("");

    const badges = CS.game.BADGES.map(function (b) {
      const got = s.badges[b.id];
      const pr = b.progress(s);
      const pct = Math.round(pr[0] / pr[1] * 100);
      return '<li class="badge-card ' + (got ? "earned" : "locked") + ' reveal">' +
        '<span class="badge-icon" aria-hidden="true">' + (got ? b.icon : "🔒") + "</span>" +
        "<h3>🏅 " + esc(b.name) + "</h3><p>" + esc(b.desc) + "</p>" +
        (got ? '<span class="status-pill st-done">✓ Terbuka · ' + ui.fmtDate(got) + "</span>"
          : '<div class="bar-row tiny"><span>Terkunci</span><b>' + (b.id === "civic-leader" ? ui.fmt(pr[0]) + "/" + ui.fmt(pr[1]) + " XP" : pr[0] + "/" + pr[1]) + "</b></div>" + ui.bar(pct, "Progres badge " + b.name)) +
      "</li>";
    }).join("");

    // Achievement timeline dikelompokkan per tanggal
    const groups = {};
    s.log.forEach(function (l) {
      const k = l.date.slice(0, 10);
      (groups[k] = groups[k] || []).push(l);
    });
    const typeIcon = { materi: "📚", quiz: "📝", think: "💭", reflection: "📓", "case": "🔎", hots: "🧠", challenge: "🚩", badge: "🏅", level: "⬆️", join: "👋", explore: "🗺️", game: "🎮", debate: "⚔️", profile: "✏️", xp: "✨" };
    const timeline = Object.keys(groups).sort().reverse().map(function (k) {
      return '<li class="at-day"><h3 class="at-date">' + ui.fmtDate(k) + '</h3><ul class="at-items">' + groups[k].map(function (l) {
        return '<li class="at-item at-' + esc(l.type) + '"><span class="at-icon" aria-hidden="true">' + (typeIcon[l.type] || "✨") + "</span>" +
          "<div><p>" + esc(l.label) + "</p><small>" + new Date(l.date).toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" }) + (l.xp ? " · <b>+" + l.xp + " XP</b>" : "") + "</small></div></li>";
      }).join("") + "</ul></li>";
    }).join("") || '<li class="empty">Belum ada pencapaian. Mulai belajar untuk mengisi timeline-mu!</li>';

    const reflections = Object.keys(s.reflections).map(function (id) {
      const r = s.reflections[id];
      const m = CS.progress.getMateri(id);
      return '<article class="journal-card"><h3><a href="materi-detail.html?id=' + id + '#reflect">' + esc(m ? m.title : r.title || id) + "</a></h3>" +
        '<p class="tiny muted">' + ui.fmtDate(r.date, true) + "</p>" +
        "<p><b>" + esc(CS.data.REFLECTION_QUESTIONS[0]) + "</b><br>" + esc(r.a1) + "</p>" +
        "<p><b>" + esc(CS.data.REFLECTION_QUESTIONS[1]) + "</b><br>" + esc(r.a2) + "</p></article>";
    }).join("") || '<p class="empty">Belum ada refleksi. Tulis refleksi di bagian “06 — Reflect” setiap materi.</p>';

    const chNotes = Object.keys(s.challenges).map(function (id) {
      const c = CS.data.CHALLENGES.find(function (x) { return x.id === id; });
      const r = s.challenges[id];
      return c ? '<li><span aria-hidden="true">' + c.icon + "</span><div><b>" + esc(c.title) + '</b><p class="note-quote small">“' + esc(r.note || "-") + '”</p><small class="muted">' + ui.fmtDate(r.date) + "</small></div></li>" : "";
    }).join("") || '<li class="empty">Belum ada challenge yang diselesaikan.</li>';

    const debates = Object.keys(s.debates).map(function (id) {
      const d = s.debates[id];
      return '<article class="journal-card"><h3>“' + esc(d.motion) + '”</h3><p class="tiny muted">' + (d.side === "pro" ? "👍 Pro" : "👎 Kontra") + " · kualitas " + d.quality + "/4 · " + ui.fmtDate(d.date) + "</p>" +
        "<p><b>Klaim:</b> " + esc(d.claim) + "</p><p><b>Alasan:</b> " + esc(d.reason) + "</p><p><b>Bukti:</b> " + esc(d.evidence) + "</p></article>";
    }).join("");

    root.innerHTML =
      '<section class="page-hero profile-hero">' +
        '<div class="container profile-head">' +
          '<div class="avatar avatar-xl" aria-hidden="true">' + esc(initial) + "</div>" +
          '<div class="profile-id">' +
            '<p class="eyebrow">My Civic Profile</p>' +
            "<h1>" + esc(name) + "</h1>" +
            '<p class="lead">' + (s.user ? "Siswa " + esc(s.user.jenjang) + " · Kelas " + esc(s.user.kelas) + " · Bergabung " + ui.fmtDate(s.user.createdAt) : "Belum mengatur profil") + "</p>" +
            '<button type="button" class="btn btn-outline-light btn-sm" id="edit-profile">✏️ ' + (s.user ? "Edit Profil" : "Atur Profil") + "</button>" +
          "</div>" +
        "</div>" +
      "</section>" +
      '<div class="container">' +
        '<section class="profile-table card reveal" aria-label="Ringkasan profil"><dl class="pt-grid">' +
          pt("Nama", esc(name)) + pt("Jenjang", s.user ? esc(s.user.jenjang) : "-") + pt("Kelas", s.user ? esc(s.user.kelas) : "-") +
          pt("Level", lvl.icon + " " + esc(lvl.name)) + pt("XP", ui.fmt(s.xp)) + pt("Badge", Object.keys(s.badges).length + "/" + CS.game.BADGES.length) +
          pt("Progress", ov.pct + "%") + pt("Streak", CS.progress.streak().count + " hari 🔥") +
        "</dl>" +
        '<div class="bar-row"><span>Menuju ' + (lvl.next ? "Level " + lvl.next.lv + " — " + esc(lvl.next.name) : "level maksimal") + "</span><b>" + lvl.pct + "%</b></div>" + ui.bar(lvl.pct, "Progres level", "progress-gold") +
        "</section>" +

        '<div class="profile-grid">' +
          '<section class="card reveal" id="progress" aria-labelledby="pg-h"><h2 id="pg-h">📊 Progres Belajar</h2>' +
            '<ul class="ov-list compact">' +
              '<li><div class="bar-row"><span>Materi</span><b>' + ov.materi.done + "/" + ov.materi.total + "</b></div>" + ui.bar(ov.materi.total ? ov.materi.done / ov.materi.total * 100 : 0, "Materi") + "</li>" +
              '<li><div class="bar-row"><span>Kuis kategori</span><b>' + ov.quiz.done + "/" + ov.quiz.total + "</b></div>" + ui.bar(ov.quiz.done / ov.quiz.total * 100, "Kuis") + "</li>" +
              '<li><div class="bar-row"><span>Challenge</span><b>' + ov.challenge.done + "/" + ov.challenge.total + "</b></div>" + ui.bar(ov.challenge.done / ov.challenge.total * 100, "Challenge") + "</li>" +
              '<li><div class="bar-row"><span>Kasus & HOTS</span><b>' + ov.activity.done + "/" + ov.activity.total + "</b></div>" + ui.bar(ov.activity.total ? ov.activity.done / ov.activity.total * 100 : 0, "Aktivitas") + "</li>" +
              '<li class="ov-total"><div class="bar-row"><span><b>Overall</b></span><b>' + ov.pct + "%</b></div>" + ui.bar(ov.pct, "Overall", "progress-lg") + "</li>" +
            "</ul>" +
            '<h3 class="mt-3">Per kategori (jalur ' + lv + ")</h3><ul class=\"ov-list compact\">" + catRows + "</ul>" +
          "</section>" +

          '<section class="card reveal" id="timeline" aria-labelledby="at-h"><h2 id="at-h">🕰️ Achievement Timeline</h2>' +
            '<ol class="at-list">' + timeline + "</ol>" +
          "</section>" +
        "</div>" +

        '<section class="section-block" id="badges" aria-labelledby="bd-h"><h2 id="bd-h">🏅 Badge</h2><p class="muted">Badge terbuka otomatis berdasarkan aktivitas belajarmu.</p>' +
          '<ul class="badge-grid">' + badges + "</ul></section>" +

        '<section class="section-block" id="jurnal" aria-labelledby="jr-h"><h2 id="jr-h">📓 Jurnal Refleksi</h2><div class="journal-grid">' + reflections + "</div></section>" +

        '<section class="section-block" aria-labelledby="cn-h"><h2 id="cn-h">🚩 Catatan Challenge</h2><ul class="note-list card">' + chNotes + "</ul></section>" +

        (debates ? '<section class="section-block" aria-labelledby="db-h"><h2 id="db-h">⚔️ Argumen Debatku</h2><div class="journal-grid">' + debates + "</div></section>" : "") +

        '<section class="section-block card data-card" aria-labelledby="dt-h"><h2 id="dt-h">💾 Data Belajar</h2>' +
          '<p class="muted">Semua data tersimpan di localStorage browser ini' + (CS.store.isPersistent() ? "" : " <b>(saat ini tidak tersedia — data hanya sementara)</b>") + ". Ekspor untuk cadangan atau pindah perangkat.</p>" +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-outline" id="export-data">⬇️ Ekspor Data (.json)</button>' +
            '<label class="btn btn-outline" for="import-file">⬆️ Impor Data</label><input type="file" id="import-file" accept="application/json,.json" class="sr-only">' +
            '<button type="button" class="btn btn-danger" id="reset-data">🗑️ Reset Progres</button>' +
          "</div></section>" +
      "</div>";

    function pt(k, v) { return "<div><dt>" + k + "</dt><dd>" + v + "</dd></div>"; }

    document.getElementById("edit-profile").addEventListener("click", function () {
      ui.openOnboarding({ edit: !!s.user });
    });

    document.getElementById("export-data").addEventListener("click", function () {
      const blob = new Blob([CS.store.exportJSON()], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "civicspace-" + (name.replace(/\s+/g, "-").toLowerCase() || "data") + "-" + CS.today() + ".json";
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
      ui.toast("⬇️ Data berhasil diekspor.", "ok");
    });

    document.getElementById("import-file").addEventListener("change", function (e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        try {
          CS.store.importJSON(String(reader.result));
          ui.toast("⬆️ Data berhasil diimpor.", "ok");
          ui.applyMode();
          ui.refreshHeader();
          CS.pages.profil();
          ui.afterRender(root);
        } catch (err) {
          ui.toast("⚠️ File tidak valid: " + esc(err.message), "warn");
        }
      };
      reader.readAsText(file);
    });

    document.getElementById("reset-data").addEventListener("click", function () {
      const m = ui.openModal(
        '<div class="center"><div class="modal-emoji" aria-hidden="true">⚠️</div><h2 id="modal-title">Reset semua progres?</h2>' +
        '<p class="muted">Nama, XP, badge, refleksi, dan semua progres di perangkat ini akan dihapus permanen. Ekspor data terlebih dahulu jika ingin menyimpannya.</p>' +
        '<label for="confirm-reset">Ketik <b>RESET</b> untuk konfirmasi</label><input id="confirm-reset" class="input" autocomplete="off" autofocus>' +
        '<div class="btn-row center mt-2"><button type="button" class="btn btn-ghost" data-close>Batal</button><button type="button" class="btn btn-danger" id="do-reset" disabled>Hapus Semua</button></div></div>', { small: true });
      const inp = m.el.querySelector("#confirm-reset");
      const btn = m.el.querySelector("#do-reset");
      inp.addEventListener("input", function () { btn.disabled = inp.value.trim().toUpperCase() !== "RESET"; });
      btn.addEventListener("click", function () {
        CS.store.reset();
        m.close();
        window.location.href = "index.html";
      });
    });
  };
})(window.CS = window.CS || {});
