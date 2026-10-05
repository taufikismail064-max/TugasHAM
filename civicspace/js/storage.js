/* =========================================================
   CIVICSPACE — storage.js
   Satu sumber state yang disimpan di localStorage.
   Jika localStorage tidak tersedia (mode privat / diblokir),
   aplikasi tetap berjalan dengan penyimpanan sementara di memori.
   ========================================================= */
(function (CS) {
  "use strict";

  const KEY = "civicspace_state_v1";

  function defaultState() {
    return {
      version: 1,
      user: null,               // { name, jenjang: "SMP"|"SMA", kelas, createdAt }
      xp: 0,
      completedMateri: {},      // { materiId: isoDate }
      materiQuiz: {},           // { materiId: { score, correct, total, date } }
      think: {},                // { materiId: { choice, ok } }
      lastMateri: null,
      quizResults: {},          // { setKey: { best, last, attempts, date } }
      cases: {},                // { caseId: { choice, ok, date } }
      hots: {},                 // { hotsId: { choice, reason, score, date } }
      challenges: {},           // { challengeId: { date, note } }
      daily: {},                // { "YYYY-MM-DD": { id, note, date } } challenge harian
      reflections: {},          // { materiId: { a1, a2, date } }
      regions: {},              // { regionId: isoDate }
      figures: {},              // { figureId: isoDate }
      timelineSeen: {},         // { indexPeristiwa: true }
      games: {},                // { gameId: { best, date } }
      debates: {},              // { debateId: { side, claim, reason, evidence, date } }
      badges: {},               // { badgeId: isoDate }
      streak: { count: 0, last: null },
      log: [],                  // [{ type, label, xp, date }]
      awarded: {}               // kunci XP yang sudah diberikan (anti-dobel)
    };
  }

  let memory = null;
  let persistent = true;

  function load() {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const base = defaultState();
        Object.keys(base).forEach(function (k) {
          if (parsed[k] !== undefined && parsed[k] !== null) base[k] = parsed[k];
        });
        if (parsed.user) base.user = parsed.user;
        return base;
      }
    } catch (e) {
      persistent = false;
    }
    return defaultState();
  }

  function todayStr(d) {
    const date = d || new Date();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + m + "-" + day;
  }

  CS.today = todayStr;

  CS.store = {
    KEY: KEY,
    get: function () {
      if (!memory) memory = load();
      return memory;
    },
    save: function () {
      try {
        window.localStorage.setItem(KEY, JSON.stringify(memory));
        persistent = true;
      } catch (e) {
        persistent = false;
      }
    },
    update: function (fn) {
      const s = this.get();
      fn(s);
      this.save();
      return s;
    },
    reset: function () {
      memory = defaultState();
      try { window.localStorage.removeItem(KEY); } catch (e) { /* abaikan */ }
    },
    reload: function () {
      memory = load();
      return memory;
    },
    isPersistent: function () {
      return persistent;
    },
    exportJSON: function () {
      return JSON.stringify(this.get(), null, 2);
    },
    importJSON: function (text) {
      const parsed = JSON.parse(text);
      if (!parsed || typeof parsed !== "object" || !("xp" in parsed)) {
        throw new Error("Format data tidak dikenali");
      }
      const base = defaultState();
      Object.keys(base).forEach(function (k) {
        if (parsed[k] !== undefined && parsed[k] !== null) base[k] = parsed[k];
      });
      base.user = parsed.user || null;
      memory = base;
      this.save();
    }
  };

  // Sinkronisasi antar-tab: jika tab lain mengubah data, muat ulang state.
  window.addEventListener("storage", function (e) {
    if (e.key === KEY) {
      memory = load();
      document.dispatchEvent(new CustomEvent("cs:state-changed"));
    }
  });
})(window.CS = window.CS || {});
