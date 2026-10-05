/* CIVICSPACE — Aktivitas: Civic Case, Think Like a Citizen, Timeline, Explore Indonesia,
   Civic Figures, Mini Game Tebak Sila, Simulasi Keputusan, Arena Argumen */
(function (CS) {
  "use strict";

  const view = { caseLv: null, hotsLv: null };

  CS.pages.aktivitas = function () {
    const ui = CS.ui, esc = ui.esc;
    const root = document.getElementById("page-root");
    const lv = CS.progress.level();
    if (!view.caseLv) view.caseLv = lv;
    if (!view.hotsLv) view.hotsLv = lv;
    // Jika membuka hash ke kasus/HOTS jenjang lain, tampilkan jenjang itu
    const h = window.location.hash;
    const hc = h.match(/^#case-(smp|sma)-/);
    if (hc) view.caseLv = hc[1].toUpperCase();
    const hh = h.match(/^#hots-(t-\d+)/);
    if (hh) { const it = CS.data.HOTS.find(function (x) { return x.id === hh[1]; }); if (it) view.hotsLv = it.lv; }

    const smpFirst = lv === "SMP";
    const sub = [
      ["civic-case", "🔎", "Civic Case"], ["think", "🧠", "Think Like a Citizen"],
      smpFirst ? ["minigame", "🎮", "Mini Game"] : ["simulasi", "🏛️", "Simulasi"],
      smpFirst ? ["simulasi", "🏛️", "Simulasi"] : ["debat", "⚔️", "Arena Argumen"],
      smpFirst ? ["debat", "⚔️", "Arena Argumen"] : ["minigame", "🎮", "Mini Game"],
      ["timeline", "🕰️", "Timeline"], ["explore", "🗺️", "Explore Indonesia"], ["tokoh", "👤", "Civic Figures"]
    ];

    const sectionsOrder = smpFirst
      ? ["civic-case", "think", "minigame", "simulasi", "debat", "timeline", "explore", "tokoh"]
      : ["civic-case", "think", "simulasi", "debat", "minigame", "timeline", "explore", "tokoh"];

    const blocks = {
      "civic-case": block("civic-case", "🔎", "CIVIC CASE", "Kasus dekat dengan kehidupanmu", "Baca kasusnya, pilih tindakan paling tepat, lalu pelajari umpan baliknya. +" + CS.game.XP.caseCorrect + " XP jika tepat pada percobaan pertama.", '<div id="case-box"></div>'),
      think: block("think", "🧠", "THINK LIKE A CITIZEN", "Latihan berpikir tingkat tinggi (HOTS)", "Pilih jawaban, tulis alasanmu, dan dapatkan skor critical thinking. C4 = Analyze · C5 = Evaluate · C6 = Create.", '<div id="hots-box"></div>'),
      minigame: block("minigame", "🎮", "MINI GAME" + (smpFirst ? " · REKOMENDASI SMP" : ""), "Tebak Sila!", "Tentukan sila Pancasila yang paling sesuai dengan setiap perilaku. +" + CS.game.XP.game + " XP untuk penyelesaian pertama.", '<div id="game-box"></div>'),
      simulasi: block("simulasi", "🏛️", "SIMULASI KEPUTUSAN" + (smpFirst ? "" : " · REKOMENDASI SMA"), CS.data.SIMULATION.title, CS.data.SIMULATION.intro, '<div id="sim-box"></div>'),
      debat: block("debat", "⚔️", "ARENA ARGUMEN" + (smpFirst ? "" : " · REKOMENDASI SMA"), "Susun argumen terbaikmu", "Pilih mosi, tentukan posisi Pro atau Kontra, lalu tulis argumen dengan pola Klaim – Alasan – Bukti. +" + CS.game.XP.debate + " XP per mosi.", '<div id="debate-box"></div>'),
      timeline: block("timeline", "🕰️", "INTERACTIVE TIMELINE", "Sejarah Pancasila", "Klik setiap peristiwa (atau gunakan tombol panah keyboard) untuk melihat penjelasannya.", '<div id="timeline-box" class="card"></div>'),
      explore: block("explore", "🗺️", "EXPLORE INDONESIA", "Bhinneka Tunggal Ika dalam peta", "Pilih wilayah pada peta untuk mengenal budaya, bahasa, rumah adat, kesenian, dan kulinernya. +" + CS.game.XP.region + " XP per wilayah baru.", '<div id="map-box"></div>'),
      tokoh: block("tokoh", "👤", "CIVIC FIGURES", "Tokoh perumus dasar negara", "Kenali peran dan kontribusi para tokoh bangsa. Klik kartu untuk melihat timeline singkatnya.", '<div id="fig-box" class="fig-grid"></div>')
    };

    root.innerHTML =
      '<section class="page-hero">' +
        '<div class="container">' +
          '<p class="eyebrow">Belajar Aktif · Mode ' + lv + "</p><h1>Aktivitas</h1>" +
          '<p class="lead">' + (smpFirst
            ? "Studi kasus, mini game, dan petualangan budaya untuk melatih sikap warga negara yang baik."
            : "Studi kasus, analisis HOTS, simulasi kebijakan, dan arena argumen untuk melatih nalar kritismu.") + "</p>" +
        "</div>" +
      "</section>" +
      '<nav class="subnav" aria-label="Bagian aktivitas"><div class="container"><ul>' +
        sub.map(function (x) { return '<li><a href="#' + x[0] + '"><span aria-hidden="true">' + x[1] + "</span> " + x[2] + "</a></li>"; }).join("") +
      "</ul></div></nav>" +
      '<div class="container">' + sectionsOrder.map(function (k) { return blocks[k]; }).join("") + "</div>";

    renderCases();
    renderHots();
    renderGame();
    renderSim();
    renderDebate();
    ui.timeline(document.getElementById("timeline-box"), "timeline");
    renderMap();
    renderFigures();

    // Buka timeline sesuai hash (#timeline-3)
    const ht = h.match(/^#timeline-(\d+)/);
    if (ht) {
      const btn = document.querySelector('#timeline-box .itl-btn[data-i="' + ht[1] + '"]');
      if (btn) btn.click();
    }
    const hr = h.match(/^#wilayah-(\w+)/);
    if (hr) selectRegion(hr[1], false);

    function block(id, ic, eyebrow, title, desc, inner) {
      return '<section class="act-section" id="' + id + '" aria-labelledby="h-' + id + '">' +
        '<div class="act-head"><span class="act-icon" aria-hidden="true">' + ic + "</span><div>" +
        '<p class="eyebrow">' + eyebrow + '</p><h2 id="h-' + id + '">' + esc(title) + '</h2><p class="muted">' + esc(desc) + "</p></div></div>" + inner + "</section>";
    }

    function lvToggle(name, current) {
      return '<div class="chip-row" role="group" aria-label="Jenjang">' + ["SMP", "SMA"].map(function (l) {
        return '<button type="button" class="chip-btn' + (current === l ? " active" : "") + '" data-' + name + '="' + l + '" aria-pressed="' + (current === l) + '">' + l + (l === lv ? " (jenjangmu)" : "") + "</button>";
      }).join("") + "</div>";
    }

    /* ================= CIVIC CASE ================= */
    function renderCases() {
      const box = document.getElementById("case-box");
      const s = CS.store.get();
      const list = CS.data.CASES.filter(function (c) { return c.lv === view.caseLv; });
      const answered = list.filter(function (c) { return s.cases[c.id]; }).length;
      box.innerHTML = '<div class="act-toolbar">' + lvToggle("caselv", view.caseLv) +
        '<span class="muted">' + answered + "/" + list.length + " kasus dijawab</span></div>" +
        '<div class="case-grid">' + list.map(function (c, i) {
          const rec = s.cases[c.id];
          return '<article class="case-card reveal' + (rec ? " answered" : "") + '" id="case-' + c.id + '">' +
            '<div class="case-top"><span class="case-no">CASE ' + String(i + 1).padStart(2, "0") + '</span><span class="cat-chip small">' + c.icon + " " + esc(c.theme) + "</span>" +
            (rec ? '<span class="status-pill ' + (rec.ok ? "st-done" : "st-progress") + '">' + (rec.ok ? "✓ Tepat" : "↻ Coba lagi") + "</span>" : "") + "</div>" +
            "<h3>" + esc(c.title) + "</h3>" +
            '<p class="case-story">' + esc(c.story) + "</p>" +
            '<button type="button" class="btn btn-primary btn-sm" data-case="' + c.id + '">' + (rec ? "Lihat / Jawab Lagi" : "Analisis Kasus →") + "</button>" +
          "</article>";
        }).join("") + "</div>";
      box.querySelectorAll("[data-caselv]").forEach(function (b) {
        b.addEventListener("click", function () { view.caseLv = b.dataset.caselv; renderCases(); });
      });
      box.querySelectorAll("[data-case]").forEach(function (b) {
        b.addEventListener("click", function () { openCase(b.dataset.case); });
      });
      ui.afterRender(box);
    }

    function openCase(id) {
      const c = CS.data.CASES.find(function (x) { return x.id === id; });
      const materi = CS.progress.getMateri(c.materi);
      const order = CS.Quiz.shuffle(c.options.map(function (_, i) { return i; }));
      const m = ui.openModal(
        '<p class="eyebrow">CIVIC CASE · ' + c.lv + " · " + esc(c.theme) + "</p>" +
        '<h2 id="modal-title">' + c.icon + " " + esc(c.title) + "</h2>" +
        '<p class="case-story">' + esc(c.story) + "</p>" +
        '<p class="think-q">❓ ' + esc(c.q) + "</p>" +
        '<div class="think-options" role="group" aria-label="Pilihan tindakan">' + order.map(function (oi, k) {
          return '<button type="button" class="think-opt" data-i="' + oi + '"><span class="opt-key">' + String.fromCharCode(65 + k) + "</span> " + esc(c.options[oi].t) + "</button>";
        }).join("") + "</div>" +
        '<div class="case-fb" aria-live="polite"></div>', { wide: true, onClose: renderCases });

      m.el.querySelectorAll(".think-opt").forEach(function (b) {
        b.addEventListener("click", function () {
          const i = Number(b.dataset.i);
          const o = c.options[i];
          const first = !CS.store.get().cases[c.id];
          m.el.querySelectorAll(".think-opt").forEach(function (x) {
            x.disabled = true;
            const opt = c.options[Number(x.dataset.i)];
            if (opt.ok) { x.classList.add("is-correct"); x.insertAdjacentHTML("beforeend", ' <span class="opt-status">✓ Paling tepat</span>'); }
            if (x === b && !o.ok) { x.classList.add("is-wrong"); x.insertAdjacentHTML("beforeend", ' <span class="opt-status">✗ Pilihanmu</span>'); }
          });
          CS.store.update(function (s) {
            const prev = s.cases[c.id];
            s.cases[c.id] = { choice: i, ok: (prev && prev.ok) || !!o.ok, date: new Date().toISOString(), attempts: ((prev && prev.attempts) || 0) + 1 };
          });
          let xp = 0;
          if (first) {
            xp = o.ok
              ? CS.game.award("case:" + c.id, CS.game.XP.caseCorrect, "Civic Case tepat: " + c.title, "case")
              : CS.game.award("case:" + c.id, CS.game.XP.caseTry, "Menganalisis Civic Case: " + c.title, "case");
          } else {
            CS.game.checkBadges(false);
          }
          m.el.querySelector(".case-fb").innerHTML = '<div class="feedback ' + (o.ok ? "feedback-ok" : "feedback-bad") + ' pop-in">' +
            "<strong>" + (o.ok ? "✓ Tindakan tepat!" : "✗ Belum tepat") + "</strong>" + (xp ? ' <span class="feedback-score">+' + xp + " XP</span>" : "") +
            "<p>" + esc(o.fb) + "</p>" +
            '<p class="lesson">📌 <b>Pelajaran:</b> ' + esc(c.lesson) + "</p>" +
            (materi ? '<p><a class="link" href="materi-detail.html?id=' + materi.id + '">Pelajari materi terkait: ' + esc(materi.title) + " →</a></p>" : "") +
            '<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" data-again>↻ Jawab ulang</button><button type="button" class="btn btn-primary btn-sm" data-close>Selesai</button></div></div>';
          m.el.querySelector("[data-again]").addEventListener("click", function () { m.close(); setTimeout(function () { openCase(c.id); }, 260); });
        });
      });
    }

    /* ================= THINK LIKE A CITIZEN ================= */
    function reasonQuality(text) {
      const t = ui.normalize(text);
      const crit = [
        { ok: text.trim().length >= 60, label: "Alasan cukup lengkap (≥ 60 karakter)" },
        { ok: /\b(karena|sebab|oleh karena itu|sehingga|maka)\b/.test(t), label: "Menggunakan penalaran sebab-akibat (karena/sehingga)" },
        { ok: /\b(data|fakta|bukti|sumber|pasal|uud|undang|aturan|hukum)\b/.test(t), label: "Merujuk bukti, data, atau aturan" },
        { ok: /\b(namun|tetapi|meskipun|walaupun|di sisi lain|sisi lain|sebaliknya)\b/.test(t), label: "Mempertimbangkan sudut pandang lain" }
      ];
      return { score: crit.filter(function (c) { return c.ok; }).length * 5, crit: crit };
    }

    function renderHots() {
      const box = document.getElementById("hots-box");
      const s = CS.store.get();
      const list = CS.data.HOTS.filter(function (x) { return x.lv === view.hotsLv; });
      const answered = list.filter(function (x) { return s.hots[x.id]; });
      const avg = answered.length ? Math.round(answered.reduce(function (a, x) { return a + s.hots[x.id].score; }, 0) / answered.length) : 0;
      box.innerHTML = '<div class="act-toolbar">' + lvToggle("hotslv", view.hotsLv) +
        '<div class="ct-score" aria-label="Skor critical thinking rata-rata"><span>Skor Critical Thinking</span><b>' + (answered.length ? avg : "–") + '</b><small>rata-rata dari ' + answered.length + " soal</small></div></div>" +
        '<div class="hots-legend"><span class="hl hl-c4">C4 · Analyze</span><span class="hl hl-c5">C5 · Evaluate</span><span class="hl hl-c6">C6 · Create</span></div>' +
        '<div class="hots-list">' + list.map(function (x) {
          const rec = s.hots[x.id];
          return '<article class="hots-card reveal" id="hots-' + x.id + '">' +
            '<div class="case-top"><span class="hl hl-' + x.hl.toLowerCase() + '">' + x.hl + "</span>" +
            (rec ? '<span class="status-pill st-done">Skor ' + rec.score + "</span>" : '<span class="status-pill st-new">Belum dijawab</span>') + "</div>" +
            "<h3>" + esc(x.title) + "</h3>" +
            '<div class="quiz-context"><span class="quiz-context-label">🧠 Situasi</span><p>' + esc(x.ctx) + "</p></div>" +
            '<p class="think-q">' + esc(x.q) + "</p>" +
            '<div class="hots-body" data-hots="' + x.id + '"></div>' +
          "</article>";
        }).join("") + "</div>";

      box.querySelectorAll("[data-hotslv]").forEach(function (b) {
        b.addEventListener("click", function () { view.hotsLv = b.dataset.hotslv; renderHots(); });
      });
      box.querySelectorAll("[data-hots]").forEach(function (el) { renderHotsItem(el, false); });
      ui.afterRender(box);
    }

    function renderHotsItem(el, fresh) {
      const x = CS.data.HOTS.find(function (h) { return h.id === el.dataset.hots; });
      const rec = fresh ? null : CS.store.get().hots[x.id];
      if (rec) {
        const o = x.options[rec.choice];
        const rq = reasonQuality(rec.reason);
        el.innerHTML = '<div class="feedback ' + (o.score >= 70 ? "feedback-ok" : "feedback-bad") + '">' +
          '<p><b>Pilihanmu:</b> ' + esc(o.t) + "</p><p>" + esc(o.fb) + "</p>" +
          '<p class="reason-quote"><b>Alasanmu:</b> “' + esc(rec.reason) + "”</p>" +
          '<div class="score-break"><span>Skor pilihan: <b>' + o.score + "</b> × 80%</span><span>Kualitas alasan: <b>" + rq.score + "/20</b></span><span class=\"total\">Skor Critical Thinking: <b>" + rec.score + "</b></span></div>" +
          '<ul class="crit-list">' + rq.crit.map(function (c) { return '<li class="' + (c.ok ? "ok" : "") + '">' + (c.ok ? "✓ " : "○ ") + esc(c.label) + "</li>"; }).join("") + "</ul>" +
          '<button type="button" class="btn btn-ghost btn-sm" data-redo>↻ Jawab ulang</button></div>';
        el.querySelector("[data-redo]").addEventListener("click", function () { renderHotsItem(el, true); });
        return;
      }
      el.innerHTML = '<form class="hots-form" novalidate>' +
        '<fieldset><legend class="sr-only">Pilih jawaban</legend>' + x.options.map(function (o, i) {
          return '<label class="radio-opt"><input type="radio" name="h-' + x.id + '" value="' + i + '"><span>' + esc(o.t) + "</span></label>";
        }).join("") + "</fieldset>" +
        '<label for="r-' + x.id + '" class="mt-2 block"><b>Alasanmu</b> <span class="muted">(gunakan kata “karena”, rujuk data/aturan, dan pertimbangkan sisi lain)</span></label>' +
        '<textarea id="r-' + x.id + '" class="input" rows="3" maxlength="600" placeholder="Aku memilih jawaban ini karena..."></textarea>' +
        '<p class="field-error" role="alert"></p>' +
        '<button type="submit" class="btn btn-primary btn-sm">Kirim Jawaban</button></form>';
      el.querySelector("form").addEventListener("submit", function (e) {
        e.preventDefault();
        const picked = el.querySelector("input:checked");
        const reason = el.querySelector("textarea").value.trim();
        const err = el.querySelector(".field-error");
        if (!picked) { err.textContent = "Pilih salah satu jawaban terlebih dahulu."; return; }
        if (reason.length < 20) { err.textContent = "Tulis alasan minimal 20 karakter."; el.querySelector("textarea").focus(); return; }
        const o = x.options[Number(picked.value)];
        const rq = reasonQuality(reason);
        const score = Math.round(o.score * 0.8 + rq.score);
        const first = !CS.store.get().hots[x.id];
        CS.store.update(function (s) { s.hots[x.id] = { choice: Number(picked.value), reason: reason, score: score, date: new Date().toISOString() }; });
        if (first) CS.game.award("hots:" + x.id, CS.game.XP.hotsBase + Math.round(score * 0.4), "Think Like a Citizen: " + x.title, "hots");
        else CS.game.checkBadges(false);
        renderHots();
        const again = document.querySelector('[data-hots="' + x.id + '"]');
        if (again) again.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    }

    /* ================= MINI GAME: TEBAK SILA ================= */
    function renderGame() {
      const box = document.getElementById("game-box");
      const best = CS.store.get().games.sila;
      box.innerHTML = '<div class="game-card"><div class="game-intro">' +
        '<div class="game-silas" aria-hidden="true"><span>⭐</span><span>⛓️</span><span>🌳</span><span>🐂</span><span>🌾</span></div>' +
        "<p>" + CS.data.SILA_GAME.length + " perilaku, 5 sila. Bisakah kamu menebak semuanya dengan benar?</p>" +
        (best ? '<p class="muted">Skor terbaikmu: <b>' + best.best + "/" + CS.data.SILA_GAME.length + "</b></p>" : "") +
        '<button type="button" class="btn btn-gold" id="game-start">▶ Main Sekarang</button></div></div>';
      box.querySelector("#game-start").addEventListener("click", playGame);
    }

    function playGame() {
      const box = document.getElementById("game-box");
      const items = CS.Quiz.shuffle(CS.data.SILA_GAME);
      const names = ["Ketuhanan", "Kemanusiaan", "Persatuan", "Kerakyatan", "Keadilan Sosial"];
      const icons = ["⭐", "⛓️", "🌳", "🐂", "🌾"];
      let i = 0, score = 0;
      function round() {
        const it = items[i];
        box.innerHTML = '<div class="game-card">' +
          '<div class="game-head"><span>Perilaku ' + (i + 1) + "/" + items.length + '</span><span>Skor: <b>' + score + "</b></span></div>" +
          ui.bar(i / items.length * 100, "Kemajuan permainan") +
          '<p class="game-behavior pop-in">“' + esc(it.t) + "”</p>" +
          '<p class="muted center">Perilaku ini mencerminkan sila ke...</p>' +
          '<div class="sila-buttons">' + names.map(function (n, k) {
            return '<button type="button" class="sila-btn" data-s="' + (k + 1) + '"><span aria-hidden="true">' + icons[k] + "</span><b>Sila " + (k + 1) + "</b><small>" + n + "</small></button>";
          }).join("") + "</div>" +
          '<div class="game-fb" aria-live="polite"></div></div>';
        ui.afterRender(box);
        box.querySelectorAll(".sila-btn").forEach(function (b) {
          b.addEventListener("click", function () {
            const pick = Number(b.dataset.s);
            const ok = pick === it.sila;
            if (ok) score++;
            box.querySelectorAll(".sila-btn").forEach(function (x) {
              x.disabled = true;
              if (Number(x.dataset.s) === it.sila) x.classList.add("is-correct");
              else if (x === b) x.classList.add("is-wrong");
            });
            box.querySelector(".game-fb").innerHTML = '<p class="' + (ok ? "fb-ok" : "fb-bad") + ' pop-in">' + (ok ? "✓ Benar!" : "✗ Jawaban tepat: Sila " + it.sila + " — " + names[it.sila - 1]) + "</p>";
            setTimeout(function () { i++; if (i < items.length) round(); else end(); }, ok ? 800 : 1500);
          });
        });
      }
      function end() {
        const prev = CS.store.get().games.sila;
        CS.store.update(function (s) { s.games.sila = { best: Math.max(score, prev ? prev.best : 0), last: score, date: new Date().toISOString() }; });
        const xp = CS.game.award("game:sila", CS.game.XP.game, "Mini Game Tebak Sila", "game");
        if (score >= 8) ui.confetti();
        box.innerHTML = '<div class="game-card center"><div class="modal-emoji" aria-hidden="true">' + (score >= 8 ? "🏆" : score >= 5 ? "👍" : "💪") + "</div>" +
          "<h3>Skor kamu: " + score + "/" + items.length + "</h3>" +
          "<p>" + (score >= 8 ? "Luar biasa! Kamu sangat memahami nilai-nilai Pancasila." : score >= 5 ? "Bagus! Pelajari lagi materi Nilai-nilai Pancasila agar makin mantap." : "Ayo pelajari materi Nilai-nilai Pancasila lalu main lagi!") + "</p>" +
          (xp ? '<p class="xp-inline">+' + xp + " XP</p>" : "") +
          '<div class="btn-row center"><button type="button" class="btn btn-gold" id="game-again">↻ Main Lagi</button><a class="btn btn-outline" href="materi-detail.html?id=nilai-pancasila">Materi Nilai Pancasila</a></div></div>';
        box.querySelector("#game-again").addEventListener("click", playGame);
      }
      round();
    }

    /* ================= SIMULASI ================= */
    function renderSim() {
      const box = document.getElementById("sim-box");
      const sim = CS.data.SIMULATION;
      const best = CS.store.get().games.sim;
      let r = 0;
      const meters = { trust: 50, justice: 50, sustain: 50 };
      const history = [];

      function meterHtml() {
        return '<div class="meters">' + sim.meters.map(function (mt) {
          const v = meters[mt.id];
          return '<div class="meter"><div class="meter-top"><span>' + mt.icon + " " + esc(mt.label) + "</span><b>" + v + "</b></div>" + ui.bar(v, mt.label, v >= 60 ? "progress-ok" : v < 40 ? "progress-bad" : "") + "</div>";
        }).join("") + "</div>";
      }
      function intro() {
        box.innerHTML = '<div class="sim-card"><p>Ada <b>' + sim.rounds.length + " situasi</b> yang menunggu keputusanmu. Tidak ada jawaban yang sempurna — setiap pilihan punya konsekuensi.</p>" +
          (best ? '<p class="muted">Hasil terakhir: rata-rata indikator <b>' + best.avg + "</b></p>" : "") +
          '<button type="button" class="btn btn-primary" id="sim-start">▶ Mulai Simulasi</button></div>';
        box.querySelector("#sim-start").addEventListener("click", function () { r = 0; meters.trust = meters.justice = meters.sustain = 50; history.length = 0; round(); });
      }
      function round() {
        const rd = sim.rounds[r];
        const order = CS.Quiz.shuffle(rd.choices.map(function (_, i) { return i; }));
        box.innerHTML = '<div class="sim-card">' + meterHtml() +
          '<p class="eyebrow">Situasi ' + (r + 1) + " dari " + sim.rounds.length + "</p>" +
          "<h3>" + esc(rd.title) + "</h3><p>" + esc(rd.text) + "</p>" +
          '<div class="think-options">' + order.map(function (ci) {
            return '<button type="button" class="think-opt" data-c="' + ci + '">' + esc(rd.choices[ci].t) + "</button>";
          }).join("") + "</div><div class=\"sim-fb\" aria-live=\"polite\"></div></div>";
        ui.afterRender(box);
        box.querySelectorAll("[data-c]").forEach(function (b) {
          b.addEventListener("click", function () {
            const ch = rd.choices[Number(b.dataset.c)];
            Object.keys(ch.fx).forEach(function (k) { meters[k] = Math.max(0, Math.min(100, meters[k] + ch.fx[k])); });
            history.push({ round: rd.title, choice: ch.t, fb: ch.fb });
            box.querySelectorAll("[data-c]").forEach(function (x) { x.disabled = true; });
            b.classList.add("selected");
            const fx = sim.meters.map(function (mt) {
              const d = ch.fx[mt.id];
              return '<span class="fx ' + (d > 0 ? "up" : d < 0 ? "down" : "") + '">' + mt.icon + " " + (d > 0 ? "+" : "") + d + "</span>";
            }).join("");
            box.querySelector(".sim-fb").innerHTML = '<div class="feedback pop-in"><p>' + esc(ch.fb) + '</p><p class="fx-row">' + fx + "</p>" +
              '<button type="button" class="btn btn-primary btn-sm" id="sim-next">' + (r < sim.rounds.length - 1 ? "Situasi berikutnya →" : "Lihat hasil") + "</button></div>";
            box.querySelector("#sim-next").focus();
            box.querySelector("#sim-next").addEventListener("click", function () { r++; if (r < sim.rounds.length) round(); else end(); });
          });
        });
      }
      function end() {
        const avg = Math.round((meters.trust + meters.justice + meters.sustain) / 3);
        CS.store.update(function (s) { s.games.sim = { avg: avg, meters: Object.assign({}, meters), date: new Date().toISOString() }; });
        const xp = CS.game.award("game:sim", CS.game.XP.simulation, "Simulasi Dewan Kota Muda", "game");
        const verdict = avg >= 75 ? ["🏛️", "Pemimpin Visioner", "Keputusanmu partisipatif, adil, dan berkelanjutan — ciri tata kelola yang baik (good governance)."]
          : avg >= 55 ? ["⚖️", "Pemimpin Seimbang", "Kamu cukup mampu menyeimbangkan kepentingan. Perhatikan indikator yang masih rendah."]
            : ["🧭", "Pemimpin Pembelajar", "Beberapa keputusan mengorbankan kepercayaan atau keadilan. Coba lagi dengan mempertimbangkan transparansi dan partisipasi."];
        box.innerHTML = '<div class="sim-card">' + meterHtml() +
          '<div class="center"><div class="modal-emoji" aria-hidden="true">' + verdict[0] + "</div><h3>" + verdict[1] + " · rata-rata " + avg + "</h3><p>" + verdict[2] + "</p>" +
          (xp ? '<p class="xp-inline">+' + xp + " XP</p>" : "") + "</div>" +
          '<details class="result-review"><summary>Lihat jejak keputusanmu</summary><ol class="review-list">' + history.map(function (hst) {
            return '<li class="review-item"><div><p class="review-q">' + esc(hst.round) + '</p><p class="review-a">' + esc(hst.choice) + '</p><p class="review-e">' + esc(hst.fb) + "</p></div></li>";
          }).join("") + "</ol></details>" +
          '<div class="btn-row center"><button type="button" class="btn btn-primary" id="sim-again">↻ Ulangi Simulasi</button></div></div>';
        ui.afterRender(box);
        box.querySelector("#sim-again").addEventListener("click", function () { r = 0; meters.trust = meters.justice = meters.sustain = 50; history.length = 0; round(); });
      }
      intro();
    }

    /* ================= ARENA ARGUMEN ================= */
    function renderDebate() {
      const box = document.getElementById("debate-box");
      const s = CS.store.get();
      const list = CS.data.DEBATES.slice().sort(function (a, b) { return (a.lv === lv ? -1 : 1) - (b.lv === lv ? -1 : 1); });
      box.innerHTML = '<div class="debate-grid">' + list.map(function (d) {
        const rec = s.debates[d.id];
        return '<article class="debate-card reveal" id="debat-' + d.id + '">' +
          '<div class="case-top"><span class="level-tag lt-' + d.lv.toLowerCase() + '">' + d.lv + "</span>" +
          (rec ? '<span class="status-pill st-done">✓ ' + (rec.side === "pro" ? "Pro" : "Kontra") + "</span>" : "") + "</div>" +
          '<p class="motion">“' + esc(d.motion) + "”</p><p class=\"muted\">" + esc(d.context) + "</p>" +
          '<button type="button" class="btn btn-primary btn-sm" data-debate="' + d.id + '">' + (rec ? "Lihat / Edit Argumen" : "Tulis Argumen →") + "</button></article>";
      }).join("") + "</div>";
      box.querySelectorAll("[data-debate]").forEach(function (b) {
        b.addEventListener("click", function () { openDebate(b.dataset.debate); });
      });
      ui.afterRender(box);
    }

    function openDebate(id) {
      const d = CS.data.DEBATES.find(function (x) { return x.id === id; });
      const rec = CS.store.get().debates[d.id] || {};
      const m = ui.openModal(
        '<p class="eyebrow">ARENA ARGUMEN · MOSI</p><h2 id="modal-title">“' + esc(d.motion) + "”</h2>" +
        '<form class="debate-form" novalidate>' +
          '<fieldset class="side-pick"><legend><b>Posisimu</b></legend>' +
            '<label class="radio-opt"><input type="radio" name="side" value="pro"' + (rec.side === "pro" ? " checked" : "") + "><span>👍 Pro (setuju)</span></label>" +
            '<label class="radio-opt"><input type="radio" name="side" value="kontra"' + (rec.side === "kontra" ? " checked" : "") + "><span>👎 Kontra (tidak setuju)</span></label>" +
          "</fieldset>" +
          '<p class="hint-box" id="side-hint">Pilih posisi untuk melihat petunjuk.</p>' +
          field("claim", "1. Klaim", "Pernyataan pendapatmu secara singkat.", rec.claim) +
          field("reason", "2. Alasan", "Mengapa klaimmu benar? Gunakan kata “karena”.", rec.reason) +
          field("evidence", "3. Bukti", "Data, fakta, contoh, atau rujukan aturan yang mendukung.", rec.evidence) +
          '<div class="arg-check" aria-live="polite"></div>' +
          '<p class="field-error" role="alert"></p>' +
          '<div class="btn-row"><button type="button" class="btn btn-ghost" data-close>Tutup</button><button type="submit" class="btn btn-primary">💾 Simpan Argumen</button></div>' +
        "</form>", { wide: true, onClose: renderDebate });

      function field(name, label, hint, val) {
        return '<div class="field"><label for="f-' + name + '"><b>' + label + '</b> <span class="muted">' + hint + "</span></label>" +
          '<textarea id="f-' + name + '" name="' + name + '" class="input" rows="2" maxlength="500">' + esc(val || "") + "</textarea></div>";
      }
      const form = m.el.querySelector("form");
      const hint = m.el.querySelector("#side-hint");
      function updHint() {
        const side = (form.querySelector("input[name=side]:checked") || {}).value;
        hint.textContent = side ? "💡 " + (side === "pro" ? d.pro : d.kontra) : "Pilih posisi untuk melihat petunjuk.";
      }
      function check() {
        const v = { claim: form.claim.value.trim(), reason: form.reason.value.trim(), evidence: form.evidence.value.trim() };
        const n = function (t) { return ui.normalize(t); };
        const items = [
          [v.claim.length >= 15, "Klaim jelas (≥ 15 karakter)"],
          [/\b(karena|sebab|sehingga|maka)\b/.test(n(v.reason)), "Alasan memakai penalaran sebab-akibat"],
          [v.evidence.length >= 20, "Bukti cukup rinci (≥ 20 karakter)"],
          [/\b(data|fakta|survei|penelitian|pasal|uud|undang|contoh|kasus|persen|%)/.test(n(v.evidence)), "Bukti merujuk data/aturan/contoh"]
        ];
        m.el.querySelector(".arg-check").innerHTML = '<ul class="crit-list">' + items.map(function (it) {
          return '<li class="' + (it[0] ? "ok" : "") + '">' + (it[0] ? "✓ " : "○ ") + it[1] + "</li>";
        }).join("") + "</ul>";
        return { v: v, passed: items.filter(function (it) { return it[0]; }).length };
      }
      form.querySelectorAll("input[name=side]").forEach(function (r) { r.addEventListener("change", updHint); });
      form.querySelectorAll("textarea").forEach(function (t) { t.addEventListener("input", check); });
      updHint();
      check();
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const side = (form.querySelector("input[name=side]:checked") || {}).value;
        const res = check();
        const err = form.querySelector(".field-error");
        if (!side) { err.textContent = "Pilih posisi Pro atau Kontra."; return; }
        if (!res.v.claim || !res.v.reason || !res.v.evidence) { err.textContent = "Lengkapi klaim, alasan, dan bukti."; return; }
        err.textContent = "";
        CS.store.update(function (s) {
          s.debates[d.id] = { side: side, claim: res.v.claim, reason: res.v.reason, evidence: res.v.evidence, quality: res.passed, date: new Date().toISOString(), motion: d.motion };
        });
        const xp = CS.game.award("debate:" + d.id, CS.game.XP.debate, "Arena Argumen: " + d.motion, "debate");
        if (!xp) ui.toast("💾 Argumen diperbarui. Kualitas: " + res.passed + "/4 kriteria.", "ok");
        else ui.toast("Kualitas argumen: " + res.passed + "/4 kriteria terpenuhi.", "info");
        m.close();
      });
    }

    /* ================= EXPLORE INDONESIA ================= */
    function renderMap() {
      const box = document.getElementById("map-box");
      const s = CS.store.get();
      const R = CS.data.REGIONS;
      const explored = Object.keys(s.regions).length;
      // Peta SVG sederhana (bentuk pulau disederhanakan, bukan peta skala)
      const shapes = {
        sumatra: '<path d="M40 60 C70 40 110 70 140 110 C165 140 190 170 200 200 C205 215 190 222 176 212 C150 190 120 160 95 130 C70 100 45 90 32 76 C26 70 30 64 40 60Z"/>',
        jawa: '<path d="M210 232 C250 226 300 228 350 234 C372 237 382 244 370 250 C330 254 280 252 238 248 C214 246 198 240 210 232Z"/>',
        kalimantan: '<path d="M245 95 C270 60 330 55 365 80 C385 95 380 130 370 160 C360 190 330 205 300 200 C270 196 245 180 238 150 C232 128 234 110 245 95Z"/>',
        sulawesi: '<path d="M420 100 C440 92 470 92 486 98 C494 102 488 110 476 110 L452 112 C446 128 450 140 462 150 C474 158 490 160 492 170 C494 178 480 180 468 174 L450 166 C452 184 458 200 452 212 C446 222 434 218 432 206 C430 190 428 172 420 160 C412 148 404 150 400 164 C398 176 386 178 386 166 C388 146 400 128 410 112 C412 106 414 102 420 100Z"/>',
        nusra: '<path d="M380 252 C392 248 404 250 404 256 C404 262 392 262 382 260 C376 258 374 254 380 252Z M414 254 C428 250 446 252 448 258 C448 264 430 264 418 262 C410 260 408 256 414 254Z M458 256 C474 252 498 254 504 260 C506 268 486 268 470 266 C458 264 452 260 458 256Z M514 262 C530 256 556 258 560 266 C560 274 538 274 524 272 C512 270 508 266 514 262Z"/>',
        maluku: '<path d="M530 110 C538 104 548 108 546 118 C544 128 534 130 530 122 C527 116 527 113 530 110Z M560 150 C574 144 594 148 596 156 C596 164 578 166 566 162 C556 158 554 154 560 150Z M548 186 C556 182 564 186 562 192 C560 198 550 198 546 194 C544 190 545 188 548 186Z M600 200 C608 196 616 200 614 208 C612 214 602 214 600 208 C598 204 598 202 600 200Z"/>',
        papua: '<path d="M620 130 C640 118 668 120 690 132 C720 146 760 150 790 165 C812 176 820 200 810 222 C798 246 770 254 740 248 C712 242 690 228 672 210 C656 194 640 186 628 172 C616 158 606 144 620 130Z"/>'
      };
      const labelPos = { sumatra: [100, 150], jawa: [290, 270], kalimantan: [305, 135], sulawesi: [450, 140], nusra: [470, 292], maluku: [565, 130], papua: [720, 200] };

      box.innerHTML = '<div class="map-wrap">' +
        '<div class="map-card card">' +
          '<div class="map-top"><span class="muted">Wilayah dijelajahi: <b>' + explored + "/" + R.length + "</b></span>" + ui.bar(explored / R.length * 100, "Wilayah dijelajahi") + "</div>" +
          '<svg class="indo-map" viewBox="0 0 840 320" role="group" aria-label="Peta Indonesia sederhana. Pilih wilayah.">' +
            '<rect x="0" y="0" width="840" height="320" rx="18" class="sea"/>' +
            R.map(function (r) {
              const seen = !!s.regions[r.id];
              const lp = labelPos[r.id];
              return '<g class="region' + (seen ? " seen" : "") + '" data-region="' + r.id + '" tabindex="0" role="button" aria-label="' + esc(r.name) + (seen ? " (sudah dijelajahi)" : "") + '">' +
                shapes[r.id] + '<text x="' + lp[0] + '" y="' + lp[1] + '" text-anchor="middle">' + esc(r.name) + "</text></g>";
            }).join("") +
          "</svg>" +
          '<p class="tiny muted">Peta disederhanakan untuk keperluan belajar, bukan peta berskala.</p>' +
          '<div class="region-chips" role="group" aria-label="Daftar wilayah">' + R.map(function (r) {
            return '<button type="button" class="chip-btn" data-region-btn="' + r.id + '" aria-pressed="false">' + r.icon + " " + esc(r.name) + (s.regions[r.id] ? " ✓" : "") + "</button>";
          }).join("") + "</div>" +
        "</div>" +
        '<div class="region-info card" id="region-info" aria-live="polite">' +
          '<div class="center muted region-empty"><div class="modal-emoji" aria-hidden="true">🗺️</div><p>Pilih satu wilayah pada peta atau tombol di bawah peta untuk mulai menjelajah.</p></div>' +
        "</div></div>";

      box.querySelectorAll("[data-region]").forEach(function (g) {
        g.addEventListener("click", function () { selectRegion(g.dataset.region, true); });
        g.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); selectRegion(g.dataset.region, true); }
        });
      });
      box.querySelectorAll("[data-region-btn]").forEach(function (b) {
        b.addEventListener("click", function () { selectRegion(b.dataset.regionBtn, true); });
      });
      ui.afterRender(box);
    }

    function selectRegion(id, award) {
      const r = CS.data.REGIONS.find(function (x) { return x.id === id; });
      if (!r) return;
      const first = !CS.store.get().regions[id];
      // Hanya pilihan langsung siswa yang dihitung sebagai "dijelajahi" (bukan tautan pencarian)
      if (first && award) CS.store.update(function (s) { s.regions[id] = new Date().toISOString(); });
      document.querySelectorAll("[data-region]").forEach(function (g) {
        g.classList.toggle("active", g.dataset.region === id);
        if (g.dataset.region === id && award) g.classList.add("seen");
      });
      document.querySelectorAll("[data-region-btn]").forEach(function (b) {
        b.classList.toggle("active", b.dataset.regionBtn === id);
        b.setAttribute("aria-pressed", String(b.dataset.regionBtn === id));
      });
      const info = document.getElementById("region-info");
      const rows = [["🏘️", "Budaya & Masyarakat", r.budaya], ["🗣️", "Bahasa Daerah", r.bahasa], ["🏠", "Rumah Adat", r.rumah], ["🎭", "Kesenian", r.kesenian], ["🍛", "Makanan Khas", r.makanan]];
      info.innerHTML = '<div class="fade-in" id="wilayah-' + r.id + '"><div class="region-head"><span class="region-icon" aria-hidden="true">' + r.icon + "</span><div><h3>" + esc(r.name) + '</h3><p class="tiny muted">' + esc(r.provinsi) + "</p></div></div>" +
        '<dl class="region-dl">' + rows.map(function (x) { return "<div><dt>" + x[0] + " " + x[1] + "</dt><dd>" + esc(x[2]) + "</dd></div>"; }).join("") + "</dl>" +
        '<div class="fact-box">💡 <b>Fakta keberagaman:</b> ' + esc(r.fakta) + "</div>" +
        '<p class="tiny muted">Bhinneka Tunggal Ika: berbeda-beda budaya, tetap satu Indonesia.</p></div>';
      if (first && award) {
        CS.game.award("region:" + id, CS.game.XP.region, "Menjelajahi wilayah " + r.name, "explore");
        const meter = document.querySelector(".map-top");
        const n = Object.keys(CS.store.get().regions).length;
        if (meter) meter.innerHTML = '<span class="muted">Wilayah dijelajahi: <b>' + n + "/" + CS.data.REGIONS.length + "</b></span>" + ui.bar(n / CS.data.REGIONS.length * 100, "Wilayah dijelajahi");
        const chip = document.querySelector('[data-region-btn="' + id + '"]');
        if (chip && chip.textContent.indexOf("✓") === -1) chip.textContent += " ✓";
        ui.afterRender(document.getElementById("explore"));
      }
      if (window.innerWidth < 900 && award) info.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    /* ================= CIVIC FIGURES ================= */
    function renderFigures() {
      const box = document.getElementById("fig-box");
      const s = CS.store.get();
      box.innerHTML = CS.data.FIGURES.map(function (f) {
        const initials = f.name.replace(/^(Ir\.|Drs\.|Mr\.|Prof\.|K\.H\.|Ki)\s*/g, "").replace(/(Mr\.|Dr\.|Abdul)\s*/g, "").split(" ").filter(Boolean).slice(0, 2).map(function (w) { return w[0]; }).join("");
        return '<article class="fig-card reveal" id="tokoh-' + f.id + '">' +
          '<div class="fig-photo" style="--c:' + f.color + '" role="img" aria-label="Ilustrasi placeholder foto ' + esc(f.name) + '"><span>' + esc(initials) + "</span></div>" +
          '<div class="fig-body"><h3>' + esc(f.name) + '</h3><p class="fig-years">' + esc(f.years) + "</p>" +
          '<p class="fig-role">' + esc(f.role) + "</p>" +
          "<p>" + esc(f.contribution) + "</p>" +
          '<details class="fig-more"' + (s.figures[f.id] ? "" : "") + ' data-fig="' + f.id + '"><summary>🕰️ Timeline singkat</summary><ol class="fig-tl">' +
            f.timeline.map(function (t) { return "<li><b>" + esc(t[0]) + "</b><span>" + esc(t[1]) + "</span></li>"; }).join("") +
          "</ol></details></div></article>";
      }).join("");
      box.querySelectorAll("[data-fig]").forEach(function (det) {
        det.addEventListener("toggle", function () {
          if (det.open && !CS.store.get().figures[det.dataset.fig]) {
            const f = CS.data.FIGURES.find(function (x) { return x.id === det.dataset.fig; });
            CS.store.update(function (st) { st.figures[f.id] = new Date().toISOString(); });
            CS.game.award("figure:" + f.id, CS.game.XP.figure, "Mengenal tokoh: " + f.name, "explore");
          }
        });
      });
      const hf = window.location.hash.match(/^#tokoh-([\w-]+)/);
      if (hf) { const det = box.querySelector('[data-fig="' + hf[1] + '"]'); if (det) det.open = true; }
    }
  };
})(window.CS = window.CS || {});
