/* =========================================================
   CIVICSPACE — quiz.js
   Mesin kuis yang dapat dipakai ulang (halaman Kuis dan
   mini kuis di halaman materi). Mendukung: mc, tf, match,
   case, hots. Setiap soal punya skor; hasil akhir 0–100.
   ========================================================= */
(function (CS) {
  "use strict";

  const TYPE_LABEL = {
    mc: "Pilihan Ganda",
    tf: "Benar / Salah",
    match: "Menjodohkan",
    "case": "Studi Kasus",
    hots: "HOTS"
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function resultMessage(score) {
    if (score >= 85) return { title: "Excellent!", text: "Pemahamanmu terhadap materi sudah sangat baik.", icon: "🏆" };
    if (score >= 70) return { title: "Bagus!", text: "Kamu sudah memahami sebagian besar materi. Pelajari lagi penjelasan soal yang terlewat.", icon: "🎯" };
    if (score >= 50) return { title: "Cukup Baik", text: "Pemahamanmu mulai terbentuk. Baca ulang materi lalu coba lagi, ya.", icon: "📘" };
    return { title: "Terus Semangat!", text: "Jangan menyerah. Pelajari kembali materinya, lalu ulangi kuis ini.", icon: "💪" };
  }

  function QuizRunner(container, questions, opts) {
    this.el = container;
    this.opts = opts || {};
    this.questions = questions.map(function (q) {
      const copy = Object.assign({}, q);
      if (q.type === "mc" || q.type === "case" || q.type === "hots") {
        copy._order = shuffle(q.o.map(function (_, i) { return i; }));
      }
      if (q.type === "match") {
        copy._rights = shuffle(q.pairs.map(function (p) { return p[1]; }));
      }
      return copy;
    });
    this.index = 0;
    this.answers = [];
    this.selected = null;
    this.checked = false;
    this.render();
  }

  QuizRunner.prototype.maxScore = function () {
    return this.questions.reduce(function (a, q) { return a + (q.s || 10); }, 0);
  };

  QuizRunner.prototype.render = function () {
    const q = this.questions[this.index];
    const esc = CS.ui.esc;
    const total = this.questions.length;
    const pct = Math.round((this.index / total) * 100);
    const typeLabel = TYPE_LABEL[q.type] + (q.type === "hots" && q.hl ? " · " + q.hl : "");
    let body = "";

    if (q.ctx) {
      body += '<div class="quiz-context"><span class="quiz-context-label">' +
        (q.type === "hots" ? "🧠 Situasi" : "📂 Kasus") + "</span><p>" + esc(q.ctx) + "</p></div>";
    }
    body += '<h3 class="quiz-question" tabindex="-1" id="quiz-q">' + esc(q.q) + "</h3>";

    if (q.type === "tf") {
      body += '<div class="quiz-options quiz-options-tf" role="group" aria-label="Pilihan jawaban">' +
        '<button type="button" class="quiz-option" data-val="true"><span class="opt-key">B</span><span>Benar</span></button>' +
        '<button type="button" class="quiz-option" data-val="false"><span class="opt-key">S</span><span>Salah</span></button>' +
        "</div>";
    } else if (q.type === "match") {
      body += '<p class="quiz-hint">Pilih pasangan yang tepat untuk setiap item.</p><div class="quiz-match">';
      q.pairs.forEach(function (p, i) {
        body += '<div class="match-row" data-row="' + i + '"><label class="match-left" for="match-' + i + '">' + esc(p[0]) + "</label>" +
          '<span class="match-arrow" aria-hidden="true">→</span>' +
          '<select class="match-select" id="match-' + i + '"><option value="">— pilih —</option>' +
          q._rights.map(function (r) { return '<option value="' + esc(r) + '">' + esc(r) + "</option>"; }).join("") +
          '</select><span class="match-mark" aria-hidden="true"></span></div>';
      });
      body += "</div>";
    } else {
      body += '<div class="quiz-options" role="group" aria-label="Pilihan jawaban">';
      q._order.forEach(function (orig, i) {
        body += '<button type="button" class="quiz-option" data-val="' + orig + '"><span class="opt-key">' +
          String.fromCharCode(65 + i) + "</span><span>" + esc(q.o[orig]) + "</span></button>";
      });
      body += "</div>";
    }

    this.el.innerHTML =
      '<div class="quiz-card fade-in">' +
        '<div class="quiz-top">' +
          '<div class="quiz-meta"><span class="chip chip-type">' + esc(typeLabel) + '</span>' +
          '<span class="quiz-count">Soal ' + (this.index + 1) + " / " + total + "</span></div>" +
          (this.opts.title ? '<div class="quiz-title">' + esc(this.opts.title) + "</div>" : "") +
          '<div class="progress" role="progressbar" aria-label="Kemajuan kuis" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + pct + '"><span style="width:' + pct + '%"></span></div>' +
        "</div>" +
        '<div class="quiz-body">' + body + "</div>" +
        '<div class="quiz-feedback" aria-live="polite"></div>' +
        '<div class="quiz-actions">' +
          (this.opts.onExit ? '<button type="button" class="btn btn-ghost" data-act="exit">Keluar</button>' : "<span></span>") +
          '<button type="button" class="btn btn-primary" data-act="check" disabled>Periksa Jawaban</button>' +
        "</div>" +
      "</div>";

    this.selected = null;
    this.checked = false;
    this.bind();
    const h = this.el.querySelector("#quiz-q");
    if (h && this.index > 0) h.focus({ preventScroll: false });
  };

  QuizRunner.prototype.bind = function () {
    const self = this;
    const q = this.questions[this.index];
    const checkBtn = this.el.querySelector('[data-act="check"]');

    this.el.querySelectorAll(".quiz-option").forEach(function (btn) {
      btn.setAttribute("aria-pressed", "false");
      btn.addEventListener("click", function () {
        if (self.checked) return;
        self.el.querySelectorAll(".quiz-option").forEach(function (b) {
          b.classList.remove("selected");
          b.setAttribute("aria-pressed", "false");
        });
        btn.classList.add("selected");
        btn.setAttribute("aria-pressed", "true");
        self.selected = btn.dataset.val;
        checkBtn.disabled = false;
      });
    });

    if (q.type === "match") {
      const selects = this.el.querySelectorAll(".match-select");
      selects.forEach(function (sel) {
        sel.addEventListener("change", function () {
          const all = Array.prototype.every.call(selects, function (s) { return s.value; });
          checkBtn.disabled = !all;
        });
      });
    }

    checkBtn.addEventListener("click", function () {
      if (!self.checked) self.check(); else self.next();
    });
    const exit = this.el.querySelector('[data-act="exit"]');
    if (exit) exit.addEventListener("click", function () {
      if (self.index === 0 || window.confirm("Keluar dari kuis? Jawabanmu pada sesi ini tidak akan disimpan.")) {
        self.opts.onExit();
      }
    });
  };

  QuizRunner.prototype.check = function () {
    const q = this.questions[this.index];
    const esc = CS.ui.esc;
    const max = q.s || 10;
    let earned = 0;
    let ok = false;
    let detail = "";

    if (q.type === "match") {
      let right = 0;
      this.el.querySelectorAll(".match-row").forEach(function (row) {
        const i = Number(row.dataset.row);
        const sel = row.querySelector("select");
        const good = sel.value === q.pairs[i][1];
        if (good) right++;
        sel.disabled = true;
        row.classList.add(good ? "is-correct" : "is-wrong");
        row.querySelector(".match-mark").textContent = good ? "✓" : "✗ " + q.pairs[i][1];
      });
      ok = right === q.pairs.length;
      earned = Math.round(max * right / q.pairs.length);
      detail = right + " dari " + q.pairs.length + " pasangan benar. ";
    } else {
      const correctVal = q.type === "tf" ? String(q.a) : String(q.a);
      ok = this.selected === correctVal;
      earned = ok ? max : 0;
      this.el.querySelectorAll(".quiz-option").forEach(function (b) {
        b.disabled = true;
        if (b.dataset.val === correctVal) {
          b.classList.add("is-correct");
          b.insertAdjacentHTML("beforeend", '<span class="opt-status">✓ Benar</span>');
        } else if (b.classList.contains("selected")) {
          b.classList.add("is-wrong");
          b.insertAdjacentHTML("beforeend", '<span class="opt-status">✗ Jawabanmu</span>');
        }
      });
    }

    this.answers.push({ id: q.id, ok: ok, earned: earned, max: max });
    this.checked = true;

    const fb = this.el.querySelector(".quiz-feedback");
    fb.innerHTML = '<div class="feedback ' + (ok ? "feedback-ok" : "feedback-bad") + ' pop-in">' +
      '<strong>' + (ok ? "✓ Jawaban tepat!" : (earned > 0 ? "◐ Sebagian benar" : "✗ Belum tepat")) + "</strong> " +
      '<span class="feedback-score">+' + earned + " poin</span>" +
      "<p>" + esc(detail) + esc(q.e) + "</p></div>";

    const btn = this.el.querySelector('[data-act="check"]');
    btn.textContent = this.index < this.questions.length - 1 ? "Soal Berikutnya →" : "Lihat Hasil";
    btn.disabled = false;
    btn.focus();
  };

  QuizRunner.prototype.next = function () {
    if (this.index < this.questions.length - 1) {
      this.index++;
      this.render();
    } else {
      this.finish();
    }
  };

  QuizRunner.prototype.finish = function () {
    const esc = CS.ui.esc;
    const earned = this.answers.reduce(function (a, b) { return a + b.earned; }, 0);
    const max = this.maxScore();
    const score = Math.round((earned / max) * 100);
    const correct = this.answers.filter(function (a) { return a.ok; }).length;
    const result = { score: score, correct: correct, wrong: this.answers.length - correct, earned: earned, max: max, answers: this.answers };
    const outcome = (this.opts.onFinish && this.opts.onFinish(result)) || { xp: 0 };
    const msg = resultMessage(score);
    const self = this;

    let review = "";
    this.questions.forEach(function (q, i) {
      const a = self.answers[i];
      let answerText = "";
      if (q.type === "tf") answerText = q.a ? "Benar" : "Salah";
      else if (q.type === "match") answerText = q.pairs.map(function (p) { return p[0] + " → " + p[1]; }).join("; ");
      else answerText = q.o[q.a];
      review += '<li class="review-item ' + (a.ok ? "ok" : "bad") + '"><span class="review-mark" aria-hidden="true">' + (a.ok ? "✓" : "✗") + "</span>" +
        '<div><p class="review-q"><span class="sr-only">' + (a.ok ? "Benar: " : "Salah: ") + "</span>" + esc(q.q) + "</p>" +
        '<p class="review-a"><strong>Jawaban:</strong> ' + esc(answerText) + "</p>" +
        '<p class="review-e">' + esc(q.e) + "</p></div></li>";
    });

    const actions = (this.opts.actions || []).map(function (a, i) {
      return a.href
        ? '<a class="btn ' + (a.primary ? "btn-primary" : "btn-outline") + '" href="' + a.href + '">' + esc(a.label) + "</a>"
        : '<button type="button" class="btn ' + (a.primary ? "btn-primary" : "btn-outline") + '" data-custom="' + i + '">' + esc(a.label) + "</button>";
    }).join("");

    this.el.innerHTML =
      '<div class="quiz-card quiz-result fade-in">' +
        '<p class="eyebrow">QUIZ RESULT</p>' +
        (this.opts.title ? '<h3 class="result-title">' + esc(this.opts.title) + "</h3>" : "") +
        '<div class="score-ring" style="--val:' + score + '" role="img" aria-label="Skor ' + score + ' dari 100">' +
          '<div class="score-ring-inner"><span class="score-num" data-count="' + score + '">0</span><span class="score-max">/100</span></div></div>' +
        '<div class="result-stats">' +
          '<div class="result-stat"><span class="rs-label">Score</span><span class="rs-val">' + score + "/100</span></div>" +
          '<div class="result-stat ok"><span class="rs-label">Correct</span><span class="rs-val">✓ ' + correct + "</span></div>" +
          '<div class="result-stat bad"><span class="rs-label">Wrong</span><span class="rs-val">✗ ' + result.wrong + "</span></div>" +
          '<div class="result-stat xp"><span class="rs-label">XP Earned</span><span class="rs-val">+' + (outcome.xp || 0) + " XP</span></div>" +
        "</div>" +
        '<div class="result-msg"><span class="result-icon" aria-hidden="true">' + msg.icon + "</span><div><strong>" + msg.title + "</strong> " + esc(msg.text) + "</div></div>" +
        (outcome.note ? '<p class="result-note">' + esc(outcome.note) + "</p>" : "") +
        '<div class="result-actions"><button type="button" class="btn btn-outline" data-act="retry">↻ Ulangi Kuis</button>' + actions + "</div>" +
        '<details class="result-review"><summary>Lihat pembahasan semua soal</summary><ol class="review-list">' + review + "</ol></details>" +
      "</div>";

    CS.ui.countUp(this.el.querySelector(".score-num"));
    if (score >= 80) CS.ui.confetti();

    this.el.querySelector('[data-act="retry"]').addEventListener("click", function () {
      const again = new QuizRunner(self.el, self.questions, self.opts);
      return again;
    });
    this.el.querySelectorAll("[data-custom]").forEach(function (b) {
      b.addEventListener("click", function () { self.opts.actions[Number(b.dataset.custom)].onClick(); });
    });
    const top = this.el.querySelector(".quiz-result");
    if (top) top.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  CS.Quiz = {
    Runner: QuizRunner,
    TYPE_LABEL: TYPE_LABEL,
    shuffle: shuffle,
    /* Ambil soal untuk satu set kuis kategori. */
    buildSet: function (cat, lv, limit) {
      const pool = CS.data.QUIZ_BANK.filter(function (q) {
        return (cat === "all" || q.cat === cat) && (lv === "ALL" || q.lv === lv || q.lv === "ALL");
      });
      return shuffle(pool).slice(0, limit || 10);
    },
    forMateri: function (materiId) {
      return CS.data.QUIZ_BANK.filter(function (q) { return q.m === materiId; });
    }
  };
})(window.CS = window.CS || {});
