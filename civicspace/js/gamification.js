/* =========================================================
   CIVICSPACE — gamification.js
   XP, level, badge, dan log pencapaian.
   Setiap pemberian XP memakai "kunci" unik agar tidak bisa
   didapat berulang kali dari aktivitas yang sama.
   ========================================================= */
(function (CS) {
  "use strict";

  const XP = {
    materi: 50,
    materiQuiz: 20,
    think: 10,
    reflection: 30,
    quiz: 100,
    quizBonus: 50,
    caseCorrect: 75,
    caseTry: 35,
    hotsBase: 20,
    challenge: 100,
    daily: 150,
    region: 5,
    figure: 5,
    game: 50,
    simulation: 75,
    debate: 60
  };

  const LEVELS = [
    { lv: 1, name: "Citizen Beginner", min: 0, icon: "🌱" },
    { lv: 2, name: "Citizen Explorer", min: 300, icon: "🧭" },
    { lv: 3, name: "Civic Thinker", min: 800, icon: "🧠" },
    { lv: 4, name: "Democracy Defender", min: 1500, icon: "🛡️" },
    { lv: 5, name: "Civic Leader", min: 2500, icon: "🏛️" },
    { lv: 6, name: "Civic Master", min: 4000, icon: "👑" }
  ];

  function countDoneIn(s, cat) {
    return CS.data.MATERI.filter(function (m) { return m.cat === cat && s.completedMateri[m.id]; }).length;
  }

  const BADGES = [
    { id: "pancasila-explorer", name: "Pancasila Explorer", icon: "⭐",
      desc: "Selesaikan 2 materi kategori Pancasila.",
      check: function (s) { return countDoneIn(s, "pancasila") >= 2; },
      progress: function (s) { return [Math.min(countDoneIn(s, "pancasila"), 2), 2]; } },
    { id: "critical-thinker", name: "Critical Thinker", icon: "🧠",
      desc: "Jawab 3 soal Think Like a Citizen dengan rata-rata skor minimal 70.",
      check: function (s) {
        const v = Object.values(s.hots);
        if (v.length < 3) return false;
        const avg = v.reduce(function (a, b) { return a + b.score; }, 0) / v.length;
        return avg >= 70;
      },
      progress: function (s) { return [Math.min(Object.keys(s.hots).length, 3), 3]; } },
    { id: "democracy-defender", name: "Democracy Defender", icon: "🗳️",
      desc: "Selesaikan 2 materi Demokrasi dan raih skor minimal 70 di kuis Demokrasi.",
      check: function (s) {
        const quizOk = Object.keys(s.quizResults).some(function (k) {
          return k.indexOf("demokrasi:") === 0 && s.quizResults[k].best >= 70;
        });
        return countDoneIn(s, "demokrasi") >= 2 && quizOk;
      },
      progress: function (s) {
        const quizOk = Object.keys(s.quizResults).some(function (k) {
          return k.indexOf("demokrasi:") === 0 && s.quizResults[k].best >= 70;
        });
        return [Math.min(countDoneIn(s, "demokrasi"), 2) + (quizOk ? 1 : 0), 3];
      } },
    { id: "digital-citizen", name: "Digital Citizen", icon: "💻",
      desc: "Selesaikan 3 materi Kewarganegaraan Digital.",
      check: function (s) { return countDoneIn(s, "digital") >= 3; },
      progress: function (s) { return [Math.min(countDoneIn(s, "digital"), 3), 3]; } },
    { id: "unity-builder", name: "Unity Builder", icon: "🌏",
      desc: "Selesaikan 2 materi Bhinneka Tunggal Ika dan jelajahi 4 wilayah di Explore Indonesia.",
      check: function (s) { return countDoneIn(s, "bhinneka") >= 2 && Object.keys(s.regions).length >= 4; },
      progress: function (s) {
        return [Math.min(countDoneIn(s, "bhinneka"), 2) + Math.min(Object.keys(s.regions).length, 4), 6];
      } },
    { id: "quiz-master", name: "Quiz Master", icon: "🏆",
      desc: "Raih skor minimal 80 pada 3 kuis kategori yang berbeda.",
      check: function (s) { return quizHigh(s) >= 3; },
      progress: function (s) { return [Math.min(quizHigh(s), 3), 3]; } },
    { id: "consistent-learner", name: "Consistent Learner", icon: "🔥",
      desc: "Belajar 3 hari berturut-turut.",
      check: function (s) { return (s.streak && s.streak.count >= 3); },
      progress: function (s) { return [Math.min((s.streak && s.streak.count) || 0, 3), 3]; } },
    { id: "case-solver", name: "Case Solver", icon: "🔎",
      desc: "Jawab benar 5 Civic Case.",
      check: function (s) { return casesOk(s) >= 5; },
      progress: function (s) { return [Math.min(casesOk(s), 5), 5]; } },
    { id: "reflective-mind", name: "Reflective Mind", icon: "📓",
      desc: "Tulis refleksi di 3 materi.",
      check: function (s) { return Object.keys(s.reflections).length >= 3; },
      progress: function (s) { return [Math.min(Object.keys(s.reflections).length, 3), 3]; } },
    { id: "civic-leader", name: "Civic Leader", icon: "🏛️",
      desc: "Capai Level 5 — Civic Leader.",
      check: function (s) { return s.xp >= 2500; },
      progress: function (s) { return [Math.min(s.xp, 2500), 2500]; } }
  ];

  function quizHigh(s) {
    const cats = {};
    const valid = CS.data.CATEGORIES.map(function (c) { return c.id; });
    Object.keys(s.quizResults).forEach(function (k) {
      const cat = k.split(":")[0];
      if (valid.indexOf(cat) !== -1 && s.quizResults[k].best >= 80) cats[cat] = true;
    });
    return Object.keys(cats).length;
  }

  function casesOk(s) {
    return Object.values(s.cases).filter(function (c) { return c.ok; }).length;
  }

  function levelFor(xp) {
    let cur = LEVELS[0];
    LEVELS.forEach(function (l) { if (xp >= l.min) cur = l; });
    const next = LEVELS.find(function (l) { return l.min > xp; }) || null;
    const pct = next ? Math.round(((xp - cur.min) / (next.min - cur.min)) * 100) : 100;
    return { lv: cur.lv, name: cur.name, icon: cur.icon, min: cur.min, next: next, pct: pct };
  }

  function checkBadges(silent) {
    const unlocked = [];
    CS.store.update(function (s) {
      BADGES.forEach(function (b) {
        if (!s.badges[b.id] && b.check(s)) {
          s.badges[b.id] = new Date().toISOString();
          s.log.unshift({ type: "badge", label: "Badge terbuka: " + b.name, xp: 0, date: new Date().toISOString() });
          unlocked.push(b);
        }
      });
    });
    if (!silent && CS.ui) {
      unlocked.forEach(function (b) { CS.ui.badgeUnlock(b); });
    }
    return unlocked;
  }

  /* Memberi XP satu kali per kunci. Mengembalikan jumlah XP yang didapat. */
  function award(key, amount, label, type, opts) {
    const options = opts || {};
    let gained = 0;
    let levelUp = null;
    CS.store.update(function (s) {
      if (key && s.awarded[key]) return;
      const before = levelFor(s.xp);
      s.xp += amount;
      gained = amount;
      if (key) s.awarded[key] = true;
      s.log.unshift({ type: type || "xp", label: label, xp: amount, date: new Date().toISOString() });
      if (s.log.length > 200) s.log.length = 200;
      CS.progress.bumpStreak(s);
      const after = levelFor(s.xp);
      if (after.lv > before.lv) {
        levelUp = after;
        s.log.unshift({ type: "level", label: "Naik ke Level " + after.lv + " — " + after.name, xp: 0, date: new Date().toISOString() });
      }
    });
    if (gained && CS.ui) {
      if (!options.silent) CS.ui.xpPopup(gained, label);
      if (levelUp) CS.ui.levelUp(levelUp);
    }
    checkBadges(false);
    if (CS.ui && CS.ui.refreshHeader) CS.ui.refreshHeader();
    return gained;
  }

  function hasAwarded(key) {
    return !!CS.store.get().awarded[key];
  }

  CS.game = {
    XP: XP,
    LEVELS: LEVELS,
    BADGES: BADGES,
    levelFor: levelFor,
    award: award,
    hasAwarded: hasAwarded,
    checkBadges: checkBadges
  };
})(window.CS = window.CS || {});
