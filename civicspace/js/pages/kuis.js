/* CIVICSPACE — Kuis */
(function (CS) {
  "use strict";

  const state = { lv: null, started: false };

  function sets() {
    const list = CS.data.CATEGORIES.map(function (c) {
      return { key: c.id, name: "Kuis " + c.name, icon: c.icon, color: c.color, desc: c.desc, cat: c.id };
    });
    list.push({ key: "all", name: "Kuis Campuran", icon: "🎲", color: "#0B1F4B", desc: "Soal acak dari semua kategori. Cocok untuk persiapan ulangan.", cat: "all" });
    list.push({ key: "hots", name: "Spesial: Studi Kasus & HOTS", icon: "🧠", color: "#7C3AED", desc: "Soal analisis, evaluasi, dan kreasi (C4–C6) berbasis kasus.", cat: "hots" });
    return list;
  }

  function questionsFor(set, lv) {
    if (set.key === "hots") {
      return CS.Quiz.shuffle(CS.data.QUIZ_BANK.filter(function (q) {
        return (q.type === "hots" || q.type === "case") && (lv === "ALL" || q.lv === lv || q.lv === "ALL");
      })).slice(0, 10);
    }
    return CS.Quiz.buildSet(set.cat, lv, 10);
  }

  CS.pages.kuis = function () {
    const ui = CS.ui, esc = ui.esc;
    const root = document.getElementById("page-root");
    if (!state.lv) state.lv = CS.progress.level();
    const s = CS.store.get();
    const all = sets();

    root.innerHTML =
      '<section class="page-hero">' +
        '<div class="container">' +
          '<p class="eyebrow">Uji Pemahaman</p><h1>Kuis PPKn</h1>' +
          '<p class="lead">' + CS.data.QUIZ_BANK.length + " soal dalam 5 tipe: Pilihan Ganda, Benar/Salah, Menjodohkan, Studi Kasus, dan HOTS. Setiap soal dilengkapi pembahasan.</p>" +
          '<div class="xp-rules"><span>🏁 Selesai kuis pertama kali: <b>+' + CS.game.XP.quiz + " XP</b></span><span>⭐ Skor ≥ 80 pertama kali: <b>+" + CS.game.XP.quizBonus + " XP</b></span></div>" +
        "</div>" +
      "</section>" +
      '<div class="container">' +
        '<div id="quiz-stage" class="quiz-stage" hidden></div>' +
        '<div id="quiz-sets">' +
          '<div class="filter-bar"><div class="chip-row" role="group" aria-label="Jenjang soal">' +
            ["SMP", "SMA", "ALL"].map(function (l) {
              return '<button type="button" class="chip-btn' + (state.lv === l ? " active" : "") + '" data-lv="' + l + '" aria-pressed="' + (state.lv === l) + '">' + (l === "ALL" ? "Semua jenjang" : "Soal " + l) + "</button>";
            }).join("") +
          '</div><p class="muted tiny">Default mengikuti jenjangmu (' + CS.progress.level() + ").</p></div>" +
          '<div class="quizset-grid">' + all.map(function (set) {
            const key = set.key + ":" + state.lv;
            const r = s.quizResults[key];
            const count = set.key === "hots"
              ? CS.data.QUIZ_BANK.filter(function (q) { return (q.type === "hots" || q.type === "case") && (state.lv === "ALL" || q.lv === state.lv || q.lv === "ALL"); }).length
              : CS.data.QUIZ_BANK.filter(function (q) { return (set.cat === "all" || q.cat === set.cat) && (state.lv === "ALL" || q.lv === state.lv || q.lv === "ALL"); }).length;
            return '<article class="quizset-card reveal" style="--c:' + set.color + '">' +
              '<div class="qs-top"><span class="cat-badge" style="--c:' + set.color + '" aria-hidden="true">' + set.icon + "</span>" +
              (r ? '<span class="status-pill ' + (r.best >= 80 ? "st-done" : "st-progress") + '">Terbaik ' + r.best + "</span>" : '<span class="status-pill st-new">Belum dicoba</span>') + "</div>" +
              "<h2>" + esc(set.name) + "</h2><p>" + esc(set.desc) + "</p>" +
              '<p class="muted tiny">' + Math.min(10, count) + " soal per sesi · bank " + count + " soal" + (r ? " · " + r.attempts + "× dicoba" : "") + "</p>" +
              '<button type="button" class="btn btn-primary" data-start="' + set.key + '">' + (r ? "↻ Coba Lagi" : "Mulai Kuis →") + "</button>" +
            "</article>";
          }).join("") + "</div>" +
        "</div>" +
      "</div>";

    root.querySelectorAll("[data-lv]").forEach(function (b) {
      b.addEventListener("click", function () { state.lv = b.dataset.lv; CS.pages.kuis(); ui.afterRender(root); });
    });
    root.querySelectorAll("[data-start]").forEach(function (b) {
      b.addEventListener("click", function () { start(b.dataset.start); });
    });

    const auto = ui.qs("cat");
    if (auto && !state.started && all.some(function (x) { return x.key === auto; })) {
      state.started = true;
      setTimeout(function () { start(auto); }, 50);
    }

    function start(key) {
      const set = all.find(function (x) { return x.key === key; });
      const lv = state.lv;
      const qs = questionsFor(set, lv);
      const stage = document.getElementById("quiz-stage");
      const list = document.getElementById("quiz-sets");
      if (!qs.length) { ui.toast("Belum ada soal untuk pilihan ini.", "warn"); return; }
      list.hidden = true;
      stage.hidden = false;
      stage.innerHTML = '<div id="quiz-runner"></div>';
      stage.scrollIntoView({ behavior: "smooth", block: "start" });

      function back() {
        stage.hidden = true;
        stage.innerHTML = "";
        CS.pages.kuis();
        ui.afterRender(root);
      }

      new CS.Quiz.Runner(document.getElementById("quiz-runner"), qs, {
        title: set.name + " · " + (lv === "ALL" ? "Semua jenjang" : lv),
        onExit: back,
        onFinish: function (r) {
          const k = set.key + ":" + lv;
          CS.store.update(function (st) {
            const prev = st.quizResults[k] || { best: 0, attempts: 0 };
            st.quizResults[k] = { best: Math.max(prev.best, r.score), last: r.score, attempts: prev.attempts + 1, date: new Date().toISOString(), correct: r.correct, total: qs.length };
          });
          let xp = CS.game.award("quiz:" + set.key, CS.game.XP.quiz, "Menyelesaikan " + set.name, "quiz", { silent: true });
          if (r.score >= 80) xp += CS.game.award("quizbonus:" + set.key, CS.game.XP.quizBonus, "Skor ≥ 80 di " + set.name, "quiz", { silent: true });
          if (xp) CS.ui.xpPopup(xp, set.name);
          return { xp: xp, note: xp ? "" : "XP kuis ini sudah pernah kamu dapatkan. Skor terbaik tetap diperbarui." };
        },
        actions: [{ label: "← Pilih Kuis Lain", onClick: back }]
      });
    }
  };
})(window.CS = window.CS || {});
