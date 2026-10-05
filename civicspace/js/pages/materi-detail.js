/* CIVICSPACE — Detail Materi: 01 Explore · 02 Visualize · 03 Real Life · 04 Think · 05 Quiz · 06 Reflect */
(function (CS) {
  "use strict";

  CS.pages["materi-detail"] = function () {
    const ui = CS.ui, esc = ui.esc;
    const root = document.getElementById("page-root");
    const id = ui.qs("id");
    const m = id && CS.progress.getMateri(id);

    if (!m) {
      root.innerHTML = '<div class="container empty-state big"><div class="modal-emoji" aria-hidden="true">🔍</div>' +
        "<h1>Materi tidak ditemukan</h1><p class=\"muted\">Tautan materi mungkin keliru atau materi belum tersedia.</p>" +
        '<a class="btn btn-primary" href="materi.html">← Kembali ke daftar materi</a></div>';
      return;
    }

    const cat = CS.progress.getCategory(m.cat);
    document.title = m.title + " — CivicSpace";
    CS.store.update(function (s) { s.lastMateri = m.id; });

    // urutan materi di jenjang yang sama untuk navigasi sebelumnya/berikutnya
    const track = CS.progress.materiFor(m.level);
    const pos = track.findIndex(function (x) { return x.id === m.id; });
    const prev = track[pos - 1], next = track[pos + 1];

    const steps = [
      ["explore", "01", "Explore"], ["visualize", "02", "Visualize"], ["reallife", "03", "Real Life"],
      ["think", "04", "Think"], ["quiz", "05", "Quiz"], ["reflect", "06", "Reflect"]
    ];

    root.innerHTML =
      '<section class="page-hero md-hero" style="--c:' + cat.color + '">' +
        '<div class="container">' +
          '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="materi.html">Materi</a><span aria-hidden="true">/</span>' +
            '<a href="materi.html#cat-' + cat.id + '">' + esc(cat.name) + '</a><span aria-hidden="true">/</span><span aria-current="page">' + esc(m.title) + "</span></nav>" +
          '<div class="md-hero-grid">' +
            '<div class="fade-up">' +
              '<p class="md-tags"><span class="cat-chip">' + cat.icon + " " + esc(cat.name) + '</span><span class="level-tag lt-' + m.level.toLowerCase() + '">' + m.level + "</span>" +
              '<span class="muted">⏱ ±' + m.duration + " menit</span></p>" +
              "<h1>" + esc(m.title) + "</h1>" +
              '<p class="lead">' + esc(m.desc) + "</p>" +
              '<blockquote class="hook">“' + esc(m.hook) + "”</blockquote>" +
            "</div>" +
            '<aside class="card objective-card fade-up delay-1" aria-labelledby="obj-title">' +
              '<h2 id="obj-title">🎯 Tujuan Pembelajaran</h2><ul class="check-list">' +
              m.objectives.map(function (o) { return "<li>" + esc(o) + "</li>"; }).join("") + "</ul>" +
              '<div class="bar-row"><span>Progres materi ini</span><b id="md-pct">0%</b></div><div id="md-bar"></div>' +
            "</aside>" +
          "</div>" +
        "</div>" +
      "</section>" +

      '<nav class="step-nav" aria-label="Langkah belajar"><div class="container"><ol>' +
        steps.map(function (st) {
          return '<li><a href="#' + st[0] + '" data-step="' + st[0] + '"><b>' + st[1] + "</b><span>" + st[2] + '</span><i class="step-check" aria-hidden="true"></i></a></li>';
        }).join("") +
      "</ol></div></nav>" +

      '<div class="container md-body">' +
        section("explore", "01", "Explore", "Pahami konsep intinya",
          '<ol class="explore-list">' + m.explore.map(function (p) { return '<li class="reveal">' + esc(p) + "</li>"; }).join("") + "</ol>" +
          (m.terms && m.terms.length ? '<div class="terms"><h3>Kata Kunci</h3><dl>' + m.terms.map(function (t) {
            return '<div class="term"><dt>' + esc(t[0]) + "</dt><dd>" + esc(t[1]) + "</dd></div>";
          }).join("") + "</dl></div>" : "")) +
        section("visualize", "02", "Visualize", m.visual.title, '<div id="visual-box"></div>') +
        section("reallife", "03", "Real Life", "Contoh dalam kehidupan nyata",
          '<div class="real-grid">' + m.reallife.map(function (r, i) {
            return '<article class="real-card reveal"><span class="real-num" aria-hidden="true">' + (i + 1) + "</span><h3>" + esc(r.title) + "</h3><p>" + esc(r.text) + "</p></article>";
          }).join("") + "</div>") +
        section("think", "04", "Think", "Coba pikirkan...", '<div id="think-box"></div>') +
        section("quiz", "05", "Quiz", "Uji pemahamanmu", '<div id="quiz-box"></div>') +
        section("reflect", "06", "Reflect", "Refleksikan pembelajaranmu", '<div id="reflect-box"></div>') +

        '<section class="card sources-card reveal" aria-labelledby="src-title"><h2 id="src-title">📖 Sumber Pembelajaran</h2><ul class="src-list">' +
          (m.src || []).map(function (k) {
            const s = CS.data.SOURCES[k];
            return s ? '<li><a href="' + s.url + '" target="_blank" rel="noopener noreferrer">' + esc(s.name) + ' <span aria-hidden="true">↗</span><span class="sr-only">(membuka tab baru)</span></a></li>' : "";
          }).join("") +
        '</ul><p class="tiny muted">Konten diringkas untuk pembelajaran. Rujuk naskah resmi peraturan untuk kutipan lengkap.</p></section>' +

        '<section class="complete-card" id="complete-box" aria-live="polite"></section>' +

        '<nav class="pager" aria-label="Materi lain">' +
          (prev ? '<a class="pager-link" href="materi-detail.html?id=' + prev.id + '"><small>← Sebelumnya</small><b>' + esc(prev.title) + "</b></a>" : "<span></span>") +
          (next ? '<a class="pager-link next" href="materi-detail.html?id=' + next.id + '"><small>Berikutnya →</small><b>' + esc(next.title) + "</b></a>" : "<span></span>") +
        "</nav>" +
      "</div>";

    renderVisual();
    renderThink();
    renderQuiz();
    renderReflect();
    renderComplete();
    updateProgress();

    function section(idName, num, label, title, inner) {
      return '<section class="md-section" id="' + idName + '" aria-labelledby="h-' + idName + '">' +
        '<div class="md-section-head"><span class="md-num" aria-hidden="true">' + num + "</span>" +
        '<div><p class="eyebrow">' + num + " — " + label.toUpperCase() + '</p><h2 id="h-' + idName + '">' + esc(title) + "</h2></div></div>" +
        inner + "</section>";
    }

    /* ---------- 02 VISUALIZE ---------- */
    function renderVisual() {
      const v = m.visual;
      const box = document.getElementById("visual-box");
      if (v.type === "timeline") {
        ui.timeline(box, "mtl");
        return;
      }
      if (v.type === "timeline-simple") {
        box.innerHTML = '<ol class="tl-simple">' + v.items.map(function (it) {
          return '<li class="reveal"><span class="tls-label">' + esc(it.label) + "</span><div><b>" + esc(it.title) + "</b><p>" + esc(it.text) + "</p></div></li>";
        }).join("") + "</ol>";
      } else if (v.type === "grid") {
        box.innerHTML = '<div class="vis-grid">' + v.items.map(function (it) {
          return '<div class="vis-card reveal"><span class="vis-icon" aria-hidden="true">' + it.icon + "</span><h3>" + esc(it.title) + "</h3><p>" + esc(it.text) + "</p></div>";
        }).join("") + "</div>";
      } else if (v.type === "compare") {
        box.innerHTML = '<div class="compare">' +
          '<div class="compare-col good reveal"><h3>' + esc(v.left.title) + "</h3><ul>" + v.left.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
          '<div class="compare-vs" aria-hidden="true">VS</div>' +
          '<div class="compare-col bad reveal"><h3>' + esc(v.right.title) + "</h3><ul>" + v.right.items.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" +
        "</div>";
      } else if (v.type === "flow") {
        box.innerHTML = '<ol class="flow">' + v.items.map(function (it, i) {
          return '<li class="flow-step reveal" style="--d:' + i * 80 + 'ms"><span class="flow-num" aria-hidden="true">' + (i + 1) + "</span><b>" + esc(it.title) + "</b><p>" + esc(it.text) + "</p></li>";
        }).join("") + "</ol>";
      } else if (v.type === "stats") {
        box.innerHTML = '<div class="stats-vis">' + v.items.map(function (it) {
          return '<div class="stat-vis reveal"><b>' + esc(it.value) + "</b><span>" + esc(it.label) + "</span></div>";
        }).join("") + '</div><p class="center mt-3"><a class="btn btn-outline" href="aktivitas.html#explore">🗺️ Buka peta Explore Indonesia</a></p>';
      }
    }

    /* ---------- 04 THINK ---------- */
    function renderThink(fresh) {
      const box = document.getElementById("think-box");
      const saved = fresh ? null : CS.store.get().think[m.id];
      box.innerHTML = '<div class="think-card">' +
        '<p class="think-q">' + esc(m.think.q) + "</p>" +
        '<div class="think-options" role="group" aria-label="Pilihan jawaban">' + m.think.options.map(function (o, i) {
          return '<button type="button" class="think-opt" data-i="' + i + '">' + esc(o.t) + "</button>";
        }).join("") + "</div>" +
        '<div class="think-fb" aria-live="polite"></div></div>';

      const opts = box.querySelectorAll(".think-opt");
      function show(i, fresh) {
        const o = m.think.options[i];
        opts.forEach(function (b, j) {
          b.disabled = true;
          if (m.think.options[j].ok) { b.classList.add("is-correct"); b.insertAdjacentHTML("beforeend", ' <span class="opt-status">✓ Paling tepat</span>'); }
          if (j === i && !o.ok) { b.classList.add("is-wrong"); b.insertAdjacentHTML("beforeend", ' <span class="opt-status">✗ Pilihanmu</span>'); }
          if (j === i) b.classList.add("selected");
        });
        const best = m.think.options.find(function (x) { return x.ok; });
        box.querySelector(".think-fb").innerHTML = '<div class="feedback ' + (o.ok ? "feedback-ok" : "feedback-bad") + (fresh ? " pop-in" : "") + '">' +
          "<strong>" + (o.ok ? "✓ Pilihan tepat!" : "Hmm, coba pertimbangkan lagi.") + "</strong><p>" + esc(o.fb) + "</p>" +
          (o.ok ? "" : '<p class="muted">Jawaban paling tepat: <b>' + esc(best.t) + "</b> — " + esc(best.fb) + "</p>") +
          '<button type="button" class="btn btn-ghost btn-sm" data-retry>↻ Jawab ulang</button></div>';
        box.querySelector("[data-retry]").addEventListener("click", function () {
          renderThink(true);
          const first = box.querySelector(".think-opt");
          if (first) first.focus();
        });
      }
      if (saved) {
        show(saved.choice, false);
        return;
      }
      opts.forEach(function (b) {
        b.addEventListener("click", function () {
          const i = Number(b.dataset.i);
          const ok = !!m.think.options[i].ok;
          CS.store.update(function (s) { s.think[m.id] = { choice: i, ok: ok, date: new Date().toISOString() }; });
          show(i, true);
          CS.game.award("think:" + m.id, CS.game.XP.think, "Menjawab Think: " + m.title, "think");
          updateProgress();
          renderComplete();
        });
      });
    }

    /* ---------- 05 QUIZ ---------- */
    function renderQuiz() {
      const box = document.getElementById("quiz-box");
      const qs = CS.Quiz.forMateri(m.id);
      if (!qs.length) { box.innerHTML = '<p class="muted">Kuis untuk materi ini belum tersedia.</p>'; return; }

      function intro() {
        const saved = CS.store.get().materiQuiz[m.id];
        box.innerHTML = '<div class="quiz-intro">' +
          '<div><b>' + qs.length + " soal</b> singkat tentang " + esc(m.title) + ".</div>" +
          (saved ? '<p class="muted">Skor terbaikmu: <b>' + saved.score + "/100</b> (" + ui.fmtDate(saved.date) + ")</p>" : '<p class="muted">Selesaikan kuis untuk membuka tombol “Selesaikan Materi”. +' + CS.game.XP.materiQuiz + " XP</p>") +
          '<button type="button" class="btn btn-primary" id="start-mq">' + (saved ? "↻ Ulangi Kuis" : "Mulai Kuis →") + "</button>" +
          '<a class="btn btn-ghost" href="kuis.html?cat=' + m.cat + '">Kuis kategori ' + esc(cat.short) + " →</a></div>";
        box.querySelector("#start-mq").addEventListener("click", start);
      }
      function start() {
        new CS.Quiz.Runner(box, qs, {
          title: "Mini Kuis — " + m.title,
          onExit: intro,
          onFinish: function (r) {
            CS.store.update(function (s) {
              const prevBest = s.materiQuiz[m.id] ? s.materiQuiz[m.id].score : 0;
              s.materiQuiz[m.id] = { score: Math.max(prevBest, r.score), last: r.score, correct: r.correct, total: qs.length, date: new Date().toISOString() };
            });
            const xp = CS.game.award("mquiz:" + m.id, CS.game.XP.materiQuiz, "Mini kuis: " + m.title, "quiz");
            updateProgress();
            renderComplete();
            return { xp: xp, note: xp ? "" : "XP mini kuis hanya diberikan pada percobaan pertama. Skor terbaik tetap tersimpan." };
          },
          actions: [{ label: "Lanjut ke Refleksi ↓", primary: true, onClick: function () {
            document.getElementById("reflect").scrollIntoView({ behavior: "smooth" });
          } }]
        });
      }
      intro();
    }

    /* ---------- 06 REFLECT ---------- */
    function renderReflect() {
      const box = document.getElementById("reflect-box");
      const saved = CS.store.get().reflections[m.id] || {};
      const qsR = CS.data.REFLECTION_QUESTIONS;
      box.innerHTML = '<form class="reflect-form" novalidate>' +
        qsR.map(function (q, i) {
          const val = saved["a" + (i + 1)] || "";
          return '<div class="field"><label for="ref-' + i + '">' + esc(q) + "</label>" +
            '<textarea id="ref-' + i + '" class="input" rows="4" maxlength="1000" placeholder="Tulis jawabanmu dengan kalimatmu sendiri...">' + esc(val) + "</textarea>" +
            '<span class="char-count" aria-hidden="true">' + val.length + "/1000</span></div>";
        }).join("") +
        '<p class="field-error" role="alert" id="ref-err"></p>' +
        '<div class="btn-row"><button type="submit" class="btn btn-primary">💾 Simpan Refleksi</button>' +
        '<span class="muted" id="ref-saved">' + (saved.date ? "Tersimpan " + ui.fmtDate(saved.date, true) : "+" + CS.game.XP.reflection + " XP untuk refleksi pertama") + "</span></div>" +
      "</form>";
      const form = box.querySelector("form");
      form.querySelectorAll("textarea").forEach(function (t) {
        t.addEventListener("input", function () { t.nextElementSibling.textContent = t.value.length + "/1000"; });
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const a1 = form.querySelector("#ref-0").value.trim();
        const a2 = form.querySelector("#ref-1").value.trim();
        const err = form.querySelector("#ref-err");
        if (a1.length < 10 || a2.length < 10) {
          err.textContent = "Tulis minimal 10 karakter untuk setiap pertanyaan agar refleksimu bermakna.";
          (a1.length < 10 ? form.querySelector("#ref-0") : form.querySelector("#ref-1")).focus();
          return;
        }
        err.textContent = "";
        CS.store.update(function (s) { s.reflections[m.id] = { a1: a1, a2: a2, date: new Date().toISOString(), title: m.title }; });
        const xp = CS.game.award("reflect:" + m.id, CS.game.XP.reflection, "Refleksi: " + m.title, "reflection");
        if (!xp) ui.toast("💾 Refleksi diperbarui.", "ok");
        form.querySelector("#ref-saved").textContent = "Tersimpan " + ui.fmtDate(new Date().toISOString(), true);
        updateProgress();
      });
    }

    /* ---------- SELESAI ---------- */
    function renderComplete() {
      const box = document.getElementById("complete-box");
      const st = CS.progress.materiSteps(m.id);
      if (st.done) {
        box.innerHTML = '<div class="complete-inner done"><span class="complete-icon pop-big" aria-hidden="true">✓</span>' +
          "<div><h2>Materi selesai!</h2><p>Kamu sudah menyelesaikan <b>" + esc(m.title) + "</b>." + (st.reflect ? "" : " Jangan lupa menulis refleksi, ya.") + "</p></div>" +
          (next ? '<a class="btn btn-gold" href="materi-detail.html?id=' + next.id + '">Materi berikutnya →</a>' : '<a class="btn btn-gold" href="materi.html">Kembali ke Materi</a>') + "</div>";
        return;
      }
      const ready = st.quiz;
      box.innerHTML = '<div class="complete-inner"><span class="complete-icon" aria-hidden="true">🏁</span>' +
        "<div><h2>Selesaikan materi ini</h2><p>" + (ready
          ? "Kuis sudah dikerjakan. Klik tombol untuk menandai materi selesai dan dapatkan <b>+" + CS.game.XP.materi + " XP</b>."
          : "Kerjakan <a href=\"#quiz\">05 — Quiz</a> terlebih dahulu untuk membuka tombol ini.") + "</p>" +
        '<ul class="mini-checklist"><li class="' + (st.think ? "ok" : "") + '">' + (st.think ? "✓" : "○") + " Think</li>" +
        '<li class="' + (st.quiz ? "ok" : "") + '">' + (st.quiz ? "✓" : "○") + " Quiz (wajib)</li>" +
        '<li class="' + (st.reflect ? "ok" : "") + '">' + (st.reflect ? "✓" : "○") + " Reflect</li></ul></div>" +
        '<button type="button" class="btn btn-primary btn-lg" id="btn-complete"' + (ready ? "" : " disabled aria-disabled=\"true\"") + ">✓ Selesaikan Materi</button></div>";
      const btn = box.querySelector("#btn-complete");
      btn.addEventListener("click", function () {
        if (!CS.progress.materiSteps(m.id).quiz) return;
        CS.store.update(function (s) { s.completedMateri[m.id] = new Date().toISOString(); });
        CS.game.award("materi:" + m.id, CS.game.XP.materi, "Menyelesaikan materi: " + m.title, "materi");
        ui.confetti();
        renderComplete();
        updateProgress();
      });
    }

    function updateProgress() {
      const pct = CS.progress.materiPercent(m.id);
      document.getElementById("md-pct").textContent = pct + "%";
      document.getElementById("md-bar").innerHTML = ui.bar(pct, "Progres materi");
      const st = CS.progress.materiSteps(m.id);
      const map = { think: st.think, quiz: st.quiz, reflect: st.reflect };
      document.querySelectorAll("[data-step]").forEach(function (a) {
        const done = map[a.dataset.step];
        a.classList.toggle("done", !!done);
        a.querySelector(".step-check").textContent = done ? "✓" : "";
      });
      ui.afterRender(document.getElementById("md-bar"));
    }

    // Sorot langkah yang sedang dibaca
    if ("IntersectionObserver" in window) {
      const links = document.querySelectorAll(".step-nav a");
      const io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            links.forEach(function (l) { l.classList.toggle("current", l.dataset.step === en.target.id); });
          }
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      steps.forEach(function (st) { const el = document.getElementById(st[0]); if (el) io.observe(el); });
    }
  };
})(window.CS = window.CS || {});
