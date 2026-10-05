/* =========================================================
   CIVICSPACE — progress.js
   Menghitung progres materi, learning path, streak,
   dan Overall Progress berdasarkan state di localStorage.
   ========================================================= */
(function (CS) {
  "use strict";

  const CHALLENGE_TARGET = 10;
  const WEIGHTS = { materi: 0.4, quiz: 0.25, challenge: 0.15, activity: 0.2 };

  function state() { return CS.store.get(); }

  function level() {
    const s = state();
    return (s.user && s.user.jenjang) || "SMP";
  }

  function materiFor(lv) {
    return CS.data.MATERI.filter(function (m) { return m.level === (lv || level()); });
  }

  function getMateri(id) {
    return CS.data.MATERI.find(function (m) { return m.id === id; }) || null;
  }

  function getCategory(id) {
    return CS.data.CATEGORIES.find(function (c) { return c.id === id; }) || null;
  }

  /* Langkah belajar di setiap materi: Think, Quiz, Reflect, Selesai */
  function materiSteps(id) {
    const s = state();
    return {
      think: !!s.think[id],
      quiz: !!s.materiQuiz[id],
      reflect: !!s.reflections[id],
      done: !!s.completedMateri[id]
    };
  }

  function materiPercent(id) {
    const st = materiSteps(id);
    if (st.done) {
      // selesai, tetapi refleksi opsional tetap dihitung agar terlihat jujur
      return st.reflect ? 100 : 90;
    }
    let p = 10; // sudah dibuka
    if (st.think) p += 25;
    if (st.quiz) p += 35;
    if (st.reflect) p += 20;
    return Math.min(p, 90);
  }

  function materiStatus(id) {
    const s = state();
    if (s.completedMateri[id]) return "completed";
    const st = materiSteps(id);
    if (st.think || st.quiz || st.reflect || s.lastMateri === id) return "progress";
    return "new";
  }

  /* Learning path: kategori berurutan. Kategori pertama yang belum
     selesai = "current"; kategori setelahnya = "locked" (soft lock). */
  function path(lv) {
    const s = state();
    const list = materiFor(lv);
    let foundCurrent = false;
    return CS.data.CATEGORIES.map(function (cat) {
      const items = list.filter(function (m) { return m.cat === cat.id; });
      const done = items.filter(function (m) { return s.completedMateri[m.id]; }).length;
      const started = items.some(function (m) { return materiStatus(m.id) !== "new"; });
      let status;
      if (items.length && done === items.length) {
        status = "completed";
      } else if (!foundCurrent) {
        status = "current";
        foundCurrent = true;
      } else if (started) {
        status = "current";
      } else {
        status = "locked";
      }
      return { cat: cat, items: items, done: done, total: items.length, status: status };
    });
  }

  function isLocked(materiId) {
    const m = getMateri(materiId);
    if (!m || m.level !== level()) return false;
    const node = path().find(function (p) { return p.cat.id === m.cat; });
    return !!node && node.status === "locked";
  }

  function nextMateri() {
    const s = state();
    if (s.lastMateri && !s.completedMateri[s.lastMateri] && getMateri(s.lastMateri)) {
      return getMateri(s.lastMateri);
    }
    const p = path();
    for (let i = 0; i < p.length; i++) {
      const next = p[i].items.find(function (m) { return !s.completedMateri[m.id]; });
      if (next) return next;
    }
    return null;
  }

  function quizSetKey(cat, lv) { return cat + ":" + lv; }

  function overall() {
    const s = state();
    const lv = level();
    const materiList = materiFor(lv);
    const materiDone = materiList.filter(function (m) { return s.completedMateri[m.id]; }).length;

    const quizCatsDone = CS.data.CATEGORIES.filter(function (c) {
      return Object.keys(s.quizResults).some(function (k) { return k.indexOf(c.id + ":") === 0; });
    }).length;

    const chDone = Object.keys(s.challenges).length;

    const cases = CS.data.CASES.filter(function (c) { return c.lv === lv; });
    const hots = CS.data.HOTS.filter(function (h) { return h.lv === lv; });
    const actDone = cases.filter(function (c) { return s.cases[c.id]; }).length +
      hots.filter(function (h) { return s.hots[h.id]; }).length;
    const actTotal = cases.length + hots.length;

    const r = {
      materi: { done: materiDone, total: materiList.length },
      quiz: { done: quizCatsDone, total: CS.data.CATEGORIES.length },
      challenge: { done: Math.min(chDone, CHALLENGE_TARGET), total: CHALLENGE_TARGET, raw: chDone },
      activity: { done: actDone, total: actTotal }
    };
    function ratio(x) { return x.total ? x.done / x.total : 0; }
    r.pct = Math.round(100 * (
      ratio(r.materi) * WEIGHTS.materi +
      ratio(r.quiz) * WEIGHTS.quiz +
      ratio(r.challenge) * WEIGHTS.challenge +
      ratio(r.activity) * WEIGHTS.activity
    ));
    return r;
  }

  function daysBetween(a, b) {
    const da = new Date(a + "T00:00:00");
    const db = new Date(b + "T00:00:00");
    return Math.round((db - da) / 86400000);
  }

  /* Dipanggil setiap ada aktivitas belajar yang menghasilkan XP. */
  function bumpStreak(s) {
    const today = CS.today();
    const st = s.streak || { count: 0, last: null };
    if (st.last === today) return;
    if (st.last && daysBetween(st.last, today) === 1) {
      st.count += 1;
    } else {
      st.count = 1;
    }
    st.last = today;
    s.streak = st;
  }

  function streak() {
    const st = state().streak || { count: 0, last: null };
    if (!st.last) return { count: 0, activeToday: false };
    const diff = daysBetween(st.last, CS.today());
    if (diff === 0) return { count: st.count, activeToday: true };
    if (diff === 1) return { count: st.count, activeToday: false };
    return { count: 0, activeToday: false };
  }

  /* Challenge harian: dipilih deterministik berdasarkan tanggal,
     sehingga semua halaman menampilkan challenge yang sama hari itu. */
  function dailyChallenge(dateStr) {
    const key = dateStr || CS.today();
    let h = 0;
    for (let i = 0; i < key.length; i++) h = (h * 31 + key.charCodeAt(i)) >>> 0;
    const list = CS.data.CHALLENGES;
    return list[h % list.length];
  }

  CS.progress = {
    dailyChallenge: dailyChallenge,
    CHALLENGE_TARGET: CHALLENGE_TARGET,
    WEIGHTS: WEIGHTS,
    level: level,
    materiFor: materiFor,
    getMateri: getMateri,
    getCategory: getCategory,
    materiSteps: materiSteps,
    materiPercent: materiPercent,
    materiStatus: materiStatus,
    path: path,
    isLocked: isLocked,
    nextMateri: nextMateri,
    quizSetKey: quizSetKey,
    overall: overall,
    bumpStreak: bumpStreak,
    streak: streak
  };
})(window.CS = window.CS || {});
