/* CIVICSPACE — Civic Challenge */
(function (CS) {
  "use strict";

  const filter = { cat: "all", status: "all" };
  let timer = null;

  CS.pages.challenge = function () {
    const ui = CS.ui, esc = ui.esc;
    const root = document.getElementById("page-root");
    const s = CS.store.get();
    const today = CS.today();
    const daily = CS.progress.dailyChallenge();
    const doneToday = s.daily[today];
    const total = CS.data.CHALLENGES.length;
    const doneCount = Object.keys(s.challenges).length;

    // 7 hari terakhir
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = CS.today(d);
      days.push({ key: key, label: d.toLocaleDateString("id-ID", { weekday: "short" }), date: d.getDate(), done: !!s.daily[key], today: i === 0 });
    }

    root.innerHTML =
      '<section class="page-hero">' +
        '<div class="container">' +
          '<p class="eyebrow">Aksi Nyata</p><h1>Civic Challenge</h1>' +
          '<p class="lead">Nilai Pancasila paling terasa saat dipraktikkan. Selesaikan challenge harian dan kumpulkan XP!</p>' +
          '<div class="xp-rules"><span>🌟 Today\'s Challenge: <b>+' + CS.game.XP.daily + ' XP</b></span><span>🚩 Challenge lain: <b>+' + CS.game.XP.challenge + " XP</b></span><span>✅ Selesai: <b>" + doneCount + "/" + total + "</b></span></div>" +
        "</div>" +
      "</section>" +
      '<div class="container">' +
        '<section class="today-big reveal" id="today" aria-labelledby="today-h">' +
          '<div class="today-left">' +
            '<p class="eyebrow">Today\'s Challenge · ' + ui.fmtDate(today) + "</p>" +
            '<div class="today-icon" aria-hidden="true">' + daily.icon + "</div>" +
            '<h2 id="today-h">' + esc(daily.title) + "</h2>" +
            '<p class="today-text">“' + esc(daily.text) + "”</p>" +
            '<p class="today-tip">💡 ' + esc(daily.tip) + "</p>" +
          "</div>" +
          '<div class="today-right" id="today-action"></div>' +
        "</section>" +

        '<section class="card week-card reveal" aria-labelledby="week-h"><h2 id="week-h">7 Hari Terakhir</h2><ol class="week">' +
          days.map(function (d) {
            return '<li class="' + (d.done ? "done" : "") + (d.today ? " today" : "") + '"><span class="wk-day">' + esc(d.label) + '</span><span class="wk-dot">' + (d.done ? "✓" : d.date) + '</span><span class="sr-only">' + (d.done ? "selesai" : "belum") + "</span></li>";
          }).join("") +
        '</ol><p class="muted tiny">Streak belajar saat ini: <b>' + CS.progress.streak().count + " hari 🔥</b></p></section>" +

        '<section class="cat-section" aria-labelledby="all-h">' +
          '<div class="cat-head"><div><h2 id="all-h">Semua Challenge</h2><p class="muted">' + total + " tantangan untuk dipraktikkan kapan saja.</p></div></div>" +
          '<div class="filter-bar">' +
            '<div class="chip-row" role="group" aria-label="Kategori challenge">' +
              '<button type="button" class="chip-btn' + (filter.cat === "all" ? " active" : "") + '" data-cat="all" aria-pressed="' + (filter.cat === "all") + '">Semua</button>' +
              CS.data.CATEGORIES.map(function (c) {
                return '<button type="button" class="chip-btn' + (filter.cat === c.id ? " active" : "") + '" data-cat="' + c.id + '" aria-pressed="' + (filter.cat === c.id) + '">' + c.icon + " " + esc(c.short) + "</button>";
              }).join("") +
            "</div>" +
            '<label class="select-inline">Status <select id="ch-status">' +
              '<option value="all"' + (filter.status === "all" ? " selected" : "") + ">Semua</option>" +
              '<option value="todo"' + (filter.status === "todo" ? " selected" : "") + ">Belum selesai</option>" +
              '<option value="done"' + (filter.status === "done" ? " selected" : "") + ">Selesai</option>" +
            "</select></label>" +
          "</div>" +
          '<div class="challenge-grid" id="ch-grid"></div>' +
        "</section>" +
      "</div>";

    renderToday();
    renderGrid();

    root.querySelectorAll("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        filter.cat = b.dataset.cat;
        root.querySelectorAll("[data-cat]").forEach(function (x) {
          x.classList.toggle("active", x === b);
          x.setAttribute("aria-pressed", String(x === b));
        });
        renderGrid();
      });
    });
    document.getElementById("ch-status").addEventListener("change", function (e) { filter.status = e.target.value; renderGrid(); });

    function renderToday() {
      const box = document.getElementById("today-action");
      const st = CS.store.get();
      const done = st.daily[today];
      if (timer) { clearInterval(timer); timer = null; }
      if (done) {
        box.innerHTML = '<div class="today-done pop-in"><div class="done-medal" aria-hidden="true">✓</div>' +
          "<h3>Challenge hari ini selesai!</h3>" +
          (done.note ? '<p class="note-quote">“' + esc(done.note) + "”</p>" : "") +
          '<p class="muted">Challenge baru dalam <b id="countdown">--:--:--</b></p></div>';
        const cd = document.getElementById("countdown");
        const tick = function () {
          const now = new Date();
          const mid = new Date(now); mid.setHours(24, 0, 0, 0);
          let sec = Math.max(0, Math.floor((mid - now) / 1000));
          const h = Math.floor(sec / 3600); sec -= h * 3600;
          const mi = Math.floor(sec / 60); const se = sec - mi * 60;
          if (cd) cd.textContent = [h, mi, se].map(function (x) { return String(x).padStart(2, "0"); }).join(":");
          if (CS.today() !== today) { clearInterval(timer); CS.pages.challenge(); ui.afterRender(root); }
        };
        tick();
        timer = setInterval(tick, 1000);
        return;
      }
      box.innerHTML = '<form class="today-form" novalidate>' +
        '<label for="today-note"><b>Ceritakan apa yang kamu lakukan atau temukan</b></label>' +
        '<textarea id="today-note" class="input" rows="4" maxlength="500" placeholder="Contoh: Aku melihat teman-teman kelas bermusyawarah menentukan jadwal piket..."></textarea>' +
        '<p class="field-error" role="alert"></p>' +
        '<button type="submit" class="btn btn-gold btn-lg">✓ Complete Challenge</button>' +
        '<p class="muted tiny">Catatanmu disimpan di jurnal profil.</p></form>';
      const form = box.querySelector("form");
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        const note = form.querySelector("textarea").value.trim();
        if (note.length < 10) {
          form.querySelector(".field-error").textContent = "Tulis catatan minimal 10 karakter sebagai bukti challenge-mu.";
          form.querySelector("textarea").focus();
          return;
        }
        complete(daily, note, true);
      });
    }

    function renderGrid() {
      const st = CS.store.get();
      const list = CS.data.CHALLENGES.filter(function (c) {
        if (filter.cat !== "all" && c.cat !== filter.cat) return false;
        const done = !!st.challenges[c.id];
        if (filter.status === "todo" && done) return false;
        if (filter.status === "done" && !done) return false;
        return true;
      });
      const grid = document.getElementById("ch-grid");
      grid.innerHTML = list.map(function (c) {
        const rec = st.challenges[c.id];
        const cat = CS.progress.getCategory(c.cat);
        const isDaily = c.id === daily.id;
        return '<article class="challenge-card reveal' + (rec ? " done" : "") + '" id="' + c.id + '">' +
          '<div class="cc-top"><span class="cc-icon" aria-hidden="true">' + c.icon + "</span>" +
          '<span class="cat-chip small">' + cat.icon + " " + esc(cat.short) + "</span>" +
          (isDaily ? '<span class="status-pill st-gold">🌟 Hari ini</span>' : "") + "</div>" +
          "<h3>" + esc(c.title) + "</h3><p>" + esc(c.text) + "</p>" +
          '<details class="tip"><summary>💡 Tips</summary><p>' + esc(c.tip) + "</p></details>" +
          (rec
            ? '<div class="cc-done"><span class="status-pill st-done">✓ Selesai · ' + ui.fmtDate(rec.date) + "</span>" + (rec.note ? '<p class="note-quote small">“' + esc(rec.note) + "”</p>" : "") + "</div>"
            : '<button type="button" class="btn btn-primary btn-sm" data-complete="' + c.id + '">Complete Challenge (+' + (isDaily ? CS.game.XP.daily : CS.game.XP.challenge) + " XP)</button>") +
        "</article>";
      }).join("") || '<div class="empty-state"><p>Tidak ada challenge untuk filter ini.</p></div>';

      grid.querySelectorAll("[data-complete]").forEach(function (b) {
        b.addEventListener("click", function () {
          const c = CS.data.CHALLENGES.find(function (x) { return x.id === b.dataset.complete; });
          if (c.id === daily.id && !CS.store.get().daily[today]) {
            document.getElementById("today").scrollIntoView({ behavior: "smooth" });
            setTimeout(function () { const t = document.getElementById("today-note"); if (t) t.focus(); }, 400);
            return;
          }
          const m = ui.openModal(
            '<h2 id="modal-title">' + c.icon + " " + esc(c.title) + "</h2><p>" + esc(c.text) + "</p>" +
            '<form novalidate><label for="ch-note"><b>Catatan singkat</b> (apa yang kamu lakukan/temukan?)</label>' +
            '<textarea id="ch-note" class="input" rows="4" maxlength="500" autofocus></textarea>' +
            '<p class="field-error" role="alert"></p>' +
            '<div class="btn-row"><button type="button" class="btn btn-ghost" data-close>Batal</button><button type="submit" class="btn btn-primary">✓ Complete Challenge</button></div></form>');
          m.el.querySelector("form").addEventListener("submit", function (e) {
            e.preventDefault();
            const note = m.el.querySelector("textarea").value.trim();
            if (note.length < 10) {
              m.el.querySelector(".field-error").textContent = "Tulis catatan minimal 10 karakter.";
              return;
            }
            m.close();
            complete(c, note, false);
          });
        });
      });
      ui.afterRender(grid);
    }

    function complete(c, note, isDaily) {
      const now = new Date().toISOString();
      CS.store.update(function (st) {
        if (!st.challenges[c.id]) st.challenges[c.id] = { date: now, note: note };
        if (isDaily) st.daily[today] = { id: c.id, note: note, date: now };
      });
      if (isDaily) {
        CS.game.award("daily:" + today, CS.game.XP.daily, "Today's Challenge: " + c.title, "challenge");
      } else {
        CS.game.award("challenge:" + c.id, CS.game.XP.challenge, "Challenge: " + c.title, "challenge");
      }
      ui.confetti();
      CS.pages.challenge();
      ui.afterRender(root);
    }
  };
})(window.CS = window.CS || {});
