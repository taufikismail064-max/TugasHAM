/* =========================================================
   CIVICSPACE — app.js
   Shell aplikasi: navbar, footer, pencarian, onboarding,
   mode SMP/SMA, notifikasi XP/badge, dan helper UI.
   Setiap halaman mendaftarkan renderer di CS.pages[nama].
   ========================================================= */
(function (CS) {
  "use strict";

  CS.pages = CS.pages || {};

  const NAV = [
    { id: "home", label: "Beranda", href: "index.html", icon: "home" },
    { id: "materi", label: "Materi", href: "materi.html", icon: "book-open" },
    { id: "aktivitas", label: "Aktivitas", href: "aktivitas.html", icon: "compass" },
    { id: "kuis", label: "Kuis", href: "kuis.html", icon: "list-checks" },
    { id: "challenge", label: "Challenge", href: "challenge.html", icon: "flag" },
    { id: "dashboard", label: "Progress", href: "dashboard.html", icon: "bar-chart-3" },
    { id: "profil", label: "Profil", href: "profil.html", icon: "user" }
  ];

  /* ---------------- Helper umum ---------------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  function qs(name) {
    try { return new URLSearchParams(window.location.search).get(name); } catch (e) { return null; }
  }
  function fmt(n) { return Number(n || 0).toLocaleString("id-ID"); }
  function fmtDate(iso, withTime) {
    if (!iso) return "-";
    const d = new Date(iso.length === 10 ? iso + "T00:00:00" : iso);
    const opt = { day: "numeric", month: "short", year: "numeric" };
    if (withTime) { opt.hour = "2-digit"; opt.minute = "2-digit"; }
    try { return d.toLocaleDateString("id-ID", opt); } catch (e) { return iso; }
  }
  function icon(name, cls) {
    return '<i data-lucide="' + name + '" class="ic ' + (cls || "") + '" aria-hidden="true"></i>';
  }
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      try { window.lucide.createIcons(); } catch (e) { /* abaikan */ }
    }
  }
  function userName() {
    const s = CS.store.get();
    return (s.user && s.user.name) || "Sahabat Civic";
  }
  function reducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }
  function normalize(t) {
    return String(t || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  /* ---------------- Notifikasi ---------------- */
  function ensureLayer() {
    let layer = document.getElementById("cs-toast-layer");
    if (!layer) {
      layer = document.createElement("div");
      layer.id = "cs-toast-layer";
      layer.className = "toast-layer";
      layer.setAttribute("aria-live", "polite");
      layer.setAttribute("role", "status");
      document.body.appendChild(layer);
    }
    return layer;
  }

  function toast(message, type) {
    const layer = ensureLayer();
    const t = document.createElement("div");
    t.className = "toast toast-" + (type || "info");
    t.innerHTML = message;
    layer.appendChild(t);
    setTimeout(function () { t.classList.add("leaving"); }, 3200);
    setTimeout(function () { t.remove(); }, 3700);
  }

  function xpPopup(amount, label) {
    const layer = ensureLayer();
    const t = document.createElement("div");
    t.className = "xp-popup";
    t.innerHTML = '<span class="xp-amount">+' + fmt(amount) + ' XP</span><span class="xp-label">' + esc(label) + "</span>";
    layer.appendChild(t);
    setTimeout(function () { t.classList.add("leaving"); }, 2600);
    setTimeout(function () { t.remove(); }, 3100);
    const chip = document.querySelector(".user-chip");
    if (chip) { chip.classList.remove("bump"); void chip.offsetWidth; chip.classList.add("bump"); }
  }

  function levelUp(level) {
    toast('<strong>🎉 Level Up!</strong> Kamu sekarang <b>Level ' + level.lv + " — " + esc(level.name) + "</b>", "level");
    confetti();
  }

  const badgeQueue = [];
  let badgeOpen = false;
  function badgeUnlock(badge) {
    badgeQueue.push(badge);
    if (!badgeOpen) nextBadge();
  }
  function nextBadge() {
    const b = badgeQueue.shift();
    if (!b) { badgeOpen = false; return; }
    badgeOpen = true;
    const m = openModal(
      '<div class="badge-unlock">' +
        '<p class="eyebrow">BADGE BARU TERBUKA</p>' +
        '<div class="badge-medal pop-big" aria-hidden="true">' + b.icon + "</div>" +
        '<h2 id="modal-title">🏅 ' + esc(b.name) + "</h2>" +
        "<p>" + esc(b.desc) + "</p>" +
        '<button type="button" class="btn btn-primary" data-close>Keren!</button>' +
      "</div>", { onClose: function () { setTimeout(nextBadge, 250); }, small: true });
    confetti();
    return m;
  }

  function confetti() {
    if (reducedMotion()) return;
    const colors = ["#1D4ED8", "#0B1F4B", "#DC2626", "#F5B301", "#22C55E", "#38BDF8"];
    const wrap = document.createElement("div");
    wrap.className = "confetti";
    wrap.setAttribute("aria-hidden", "true");
    for (let i = 0; i < 48; i++) {
      const p = document.createElement("span");
      p.style.left = Math.random() * 100 + "%";
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.4) + "s";
      p.style.animationDuration = (1.6 + Math.random() * 1.2) + "s";
      p.style.transform = "rotate(" + Math.random() * 360 + "deg)";
      wrap.appendChild(p);
    }
    document.body.appendChild(wrap);
    setTimeout(function () { wrap.remove(); }, 3200);
  }

  function countUp(el) {
    if (!el) return;
    const target = Number(el.dataset.count || 0);
    if (reducedMotion() || target === 0) { el.textContent = fmt(target); return; }
    const start = performance.now();
    const dur = 900;
    function tick(now) {
      const p = Math.min((now - start) / dur, 1);
      el.textContent = fmt(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------- Modal ---------------- */
  function openModal(html, opts) {
    const options = opts || {};
    const prevFocus = document.activeElement;
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.innerHTML = '<div class="modal ' + (options.small ? "modal-sm" : "") + (options.wide ? " modal-wide" : "") +
      '" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
      (options.noClose ? "" : '<button type="button" class="modal-x" aria-label="Tutup" data-close>✕</button>') +
      '<div class="modal-body">' + html + "</div></div>";
    document.body.appendChild(overlay);
    document.body.classList.add("no-scroll");
    requestAnimationFrame(function () { overlay.classList.add("open"); });

    function close() {
      overlay.classList.remove("open");
      document.removeEventListener("keydown", onKey);
      setTimeout(function () {
        overlay.remove();
        if (!document.querySelector(".modal-overlay")) document.body.classList.remove("no-scroll");
        if (prevFocus && prevFocus.focus) prevFocus.focus();
        if (options.onClose) options.onClose();
      }, 200);
    }
    function onKey(e) {
      if (e.key === "Escape" && !options.noClose) close();
      if (e.key === "Tab") {
        const f = overlay.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        const list = Array.prototype.filter.call(f, function (x) { return !x.disabled && x.offsetParent !== null; });
        if (!list.length) return;
        const first = list[0], last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    document.addEventListener("keydown", onKey);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay && !options.noClose) close();
      if (e.target.closest("[data-close]")) close();
    });
    setTimeout(function () {
      const target = overlay.querySelector("[autofocus]") || overlay.querySelector(".modal button, .modal input, .modal a");
      if (target) target.focus();
    }, 60);
    refreshIcons();
    return { el: overlay, close: close };
  }

  /* ---------------- Header & Footer ---------------- */
  function renderHeader() {
    const holder = document.getElementById("site-header");
    if (!holder) return;
    const page = document.body.dataset.page;
    const links = NAV.map(function (n) {
      const active = n.id === page;
      return '<li><a href="' + n.href + '" class="nav-link' + (active ? " active" : "") + '"' +
        (active ? ' aria-current="page"' : "") + ">" + icon(n.icon) + "<span>" + n.label + "</span></a></li>";
    }).join("");

    holder.className = "site-header";
    holder.innerHTML =
      '<div class="container nav-wrap">' +
        '<a href="index.html" class="brand" aria-label="CivicSpace — Beranda">' +
          '<span class="brand-mark" aria-hidden="true">' + brandSVG() + "</span>" +
          '<span class="brand-text">CIVIC<b>SPACE</b></span></a>' +
        '<nav class="main-nav" id="main-nav" aria-label="Navigasi utama"><ul>' + links + "</ul></nav>" +
        '<div class="nav-actions">' +
          '<button type="button" class="btn-search" id="open-search" aria-label="Cari (tekan /)">' + icon("search") + '<span>Cari</span><kbd>/</kbd></button>' +
          '<a href="profil.html" class="user-chip" id="user-chip" aria-label="Profil dan XP"></a>' +
          '<button type="button" class="hamburger" id="hamburger" aria-label="Buka menu" aria-expanded="false" aria-controls="main-nav">' +
            "<span></span><span></span><span></span></button>" +
        "</div>" +
      "</div>";

    refreshHeader();

    const ham = document.getElementById("hamburger");
    const nav = document.getElementById("main-nav");
    ham.addEventListener("click", function () {
      const open = nav.classList.toggle("open");
      ham.classList.toggle("open", open);
      ham.setAttribute("aria-expanded", String(open));
      ham.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
      document.body.classList.toggle("nav-open", open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        nav.classList.remove("open");
        ham.classList.remove("open");
        ham.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) ham.click();
    });
    document.getElementById("open-search").addEventListener("click", openSearch);

    window.addEventListener("scroll", function () {
      holder.classList.toggle("scrolled", window.scrollY > 8);
    }, { passive: true });
  }

  function refreshHeader() {
    const chip = document.getElementById("user-chip");
    if (!chip) return;
    const s = CS.store.get();
    const lvl = CS.game.levelFor(s.xp);
    const initial = (userName().trim()[0] || "C").toUpperCase();
    chip.innerHTML = '<span class="avatar avatar-sm" aria-hidden="true">' + esc(initial) + "</span>" +
      '<span class="chip-info"><b>' + fmt(s.xp) + ' XP</b><small>Lv ' + lvl.lv + "</small></span>";
    chip.title = userName() + " — " + lvl.name;
  }

  function brandSVG() {
    return '<svg viewBox="0 0 40 40" width="34" height="34" focusable="false"><defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#2563EB"/><stop offset="1" stop-color="#0B1F4B"/></linearGradient></defs>' +
      '<rect x="1" y="1" width="38" height="38" rx="11" fill="url(#bm)"/>' +
      '<path d="M20 8.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L20 23.4l-5.8 3 1.1-6.5-4.7-4.6 6.5-.9z" fill="#F5B301"/>' +
      '<rect x="11" y="29" width="18" height="2.6" rx="1.3" fill="#fff"/><rect x="13.5" y="32.6" width="13" height="2" rx="1" fill="#F87171"/></svg>';
  }

  function renderFooter() {
    const holder = document.getElementById("site-footer");
    if (!holder) return;
    holder.className = "site-footer";
    holder.innerHTML =
      '<div class="container footer-grid">' +
        '<div class="footer-brand">' +
          '<a href="index.html" class="brand brand-light"><span class="brand-mark" aria-hidden="true">' + brandSVG() + '</span><span class="brand-text">CIVIC<b>SPACE</b></span></a>' +
          '<p class="footer-tagline">“Belajar PPKn. Berpikir Kritis. Menjadi Warga Negara Aktif.”</p>' +
          '<p class="footer-small">Prototype platform pembelajaran interaktif PPKn untuk SMP dan SMA. Progres belajarmu tersimpan di perangkat ini (localStorage).</p>' +
        "</div>" +
        '<nav class="footer-nav" aria-label="Menu footer"><h3>Menu</h3><ul>' +
          '<li><a href="materi.html">Materi</a></li>' +
          '<li><a href="kuis.html">Kuis</a></li>' +
          '<li><a href="challenge.html">Challenge</a></li>' +
          '<li><a href="index.html#tentang">Tentang</a></li>' +
          '<li><a href="index.html#sumber">Sumber</a></li>' +
        "</ul></nav>" +
        '<nav class="footer-nav" aria-label="Aktivitas"><h3>Aktivitas</h3><ul>' +
          '<li><a href="aktivitas.html#civic-case">Civic Case</a></li>' +
          '<li><a href="aktivitas.html#think">Think Like a Citizen</a></li>' +
          '<li><a href="aktivitas.html#explore">Explore Indonesia</a></li>' +
          '<li><a href="aktivitas.html#tokoh">Civic Figures</a></li>' +
        "</ul></nav>" +
      "</div>" +
      '<div class="container footer-bottom"><p>© 2026 CivicSpace — Interactive PPKn Learning Platform</p>' +
      '<p class="footer-small">Konten disusun untuk pembelajaran. Selalu rujuk sumber resmi untuk teks peraturan lengkap.</p></div>';
  }

  /* ---------------- Pencarian ---------------- */
  let searchIndex = null;
  function buildIndex() {
    const d = CS.data;
    const idx = [];
    d.MATERI.forEach(function (m) {
      const cat = CS.progress.getCategory(m.cat);
      idx.push({ type: "Materi", icon: cat.icon, title: m.title, text: m.desc + " · " + cat.name + " · " + m.level,
        hay: [m.title, m.desc, cat.name, m.level, m.explore.join(" "), (m.terms || []).map(function (t) { return t.join(" "); }).join(" ")].join(" "),
        href: "materi-detail.html?id=" + m.id });
    });
    d.CASES.forEach(function (c) {
      idx.push({ type: "Civic Case", icon: c.icon, title: c.title, text: c.theme + " · " + c.lv,
        hay: [c.title, c.theme, c.story, c.lv].join(" "), href: "aktivitas.html#case-" + c.id });
    });
    d.HOTS.forEach(function (h) {
      idx.push({ type: "Think Like a Citizen", icon: "🧠", title: h.title, text: h.hl + " · " + h.lv,
        hay: [h.title, h.ctx, h.q, h.hl].join(" "), href: "aktivitas.html#hots-" + h.id });
    });
    d.CATEGORIES.forEach(function (c) {
      idx.push({ type: "Kuis", icon: "📝", title: "Kuis " + c.name, text: "Uji pemahamanmu tentang " + c.name,
        hay: "kuis quiz soal " + c.name + " " + c.desc, href: "kuis.html?cat=" + c.id });
    });
    d.QUIZ_BANK.forEach(function (q) {
      const cat = CS.progress.getCategory(q.cat);
      idx.push({ type: "Soal Kuis", icon: "❓", title: q.q, text: cat.name + " · " + CS.Quiz.TYPE_LABEL[q.type],
        hay: [q.q, q.ctx || "", cat.name].join(" "), href: "kuis.html?cat=" + q.cat, weak: true });
    });
    d.CHALLENGES.forEach(function (c) {
      idx.push({ type: "Challenge", icon: c.icon, title: c.title, text: c.text,
        hay: [c.title, c.text, c.tip].join(" "), href: "challenge.html#" + c.id });
    });
    d.FIGURES.forEach(function (f) {
      idx.push({ type: "Tokoh", icon: "👤", title: f.name, text: f.role,
        hay: [f.name, f.role, f.contribution, f.timeline.map(function (t) { return t.join(" "); }).join(" ")].join(" "),
        href: "aktivitas.html#tokoh-" + f.id });
    });
    d.REGIONS.forEach(function (r) {
      idx.push({ type: "Explore Indonesia", icon: r.icon, title: r.name, text: r.rumah,
        hay: [r.name, r.provinsi, r.budaya, r.bahasa, r.rumah, r.kesenian, r.makanan, r.fakta].join(" "),
        href: "aktivitas.html#wilayah-" + r.id });
    });
    d.TIMELINE.forEach(function (t, i) {
      idx.push({ type: "Timeline", icon: "🕰️", title: t.title + " (" + t.date + ")", text: t.text,
        hay: [t.title, t.date, t.text, t.detail].join(" "), href: "aktivitas.html#timeline-" + i });
    });
    idx.forEach(function (it) { it.n = normalize(it.hay + " " + it.title); it.nt = normalize(it.title); });
    return idx;
  }

  function highlight(text, tokens) {
    let out = esc(text);
    tokens.forEach(function (t) {
      if (t.length < 2) return;
      const re = new RegExp("(" + t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig");
      out = out.replace(re, "<mark>$1</mark>");
    });
    return out;
  }

  function search(query) {
    if (!searchIndex) searchIndex = buildIndex();
    const tokens = normalize(query).split(/\s+/).filter(Boolean);
    if (!tokens.length) return [];
    return searchIndex
      .filter(function (it) { return tokens.every(function (t) { return it.n.indexOf(t) !== -1; }); })
      .map(function (it) {
        let score = it.weak ? 0 : 10;
        tokens.forEach(function (t) { if (it.nt.indexOf(t) !== -1) score += 5; });
        return { it: it, score: score };
      })
      .sort(function (a, b) { return b.score - a.score; })
      .slice(0, 40)
      .map(function (x) { return x.it; });
  }

  function openSearch() {
    const m = openModal(
      '<h2 id="modal-title" class="sr-only">Pencarian</h2>' +
      '<div class="search-box">' + icon("search") +
        '<input type="search" id="search-input" placeholder="Cari materi PPKn..." autocomplete="off" aria-label="Cari materi PPKn" autofocus></div>' +
      '<div class="search-filters" role="group" aria-label="Filter jenis">' +
        ["Semua", "Materi", "Civic Case", "Kuis", "Challenge", "Tokoh", "Explore Indonesia"].map(function (f, i) {
          return '<button type="button" class="chip-btn' + (i === 0 ? " active" : "") + '" data-f="' + f + '" aria-pressed="' + (i === 0) + '">' + f + "</button>";
        }).join("") +
      "</div>" +
      '<p class="search-count" id="search-count" aria-live="polite">Ketik kata kunci, misalnya “hoaks”, “Soekarno”, “pemilu”, atau “toleransi”.</p>' +
      '<ul class="search-results" id="search-results"></ul>', { wide: true });

    const input = m.el.querySelector("#search-input");
    const list = m.el.querySelector("#search-results");
    const count = m.el.querySelector("#search-count");
    let filter = "Semua";

    function run() {
      const q = input.value.trim();
      if (!q) { list.innerHTML = ""; count.textContent = "Ketik kata kunci, misalnya “hoaks”, “Soekarno”, “pemilu”, atau “toleransi”."; return; }
      const tokens = normalize(q).split(/\s+/).filter(Boolean);
      let res = search(q);
      if (filter !== "Semua") {
        res = res.filter(function (r) { return r.type === filter || (filter === "Kuis" && r.type === "Soal Kuis"); });
      }
      count.textContent = res.length ? res.length + " hasil ditemukan untuk “" + q + "”" : "Tidak ada hasil untuk “" + q + "”. Coba kata kunci lain.";
      list.innerHTML = res.map(function (r) {
        return '<li><a class="search-item" href="' + r.href + '"><span class="si-icon" aria-hidden="true">' + r.icon + "</span>" +
          '<span class="si-body"><span class="si-type">' + esc(r.type) + "</span>" +
          '<span class="si-title">' + highlight(r.title, tokens) + "</span>" +
          '<span class="si-text">' + highlight(r.text, tokens) + "</span></span></a></li>";
      }).join("");
    }
    input.addEventListener("input", run);
    m.el.querySelectorAll("[data-f]").forEach(function (b) {
      b.addEventListener("click", function () {
        filter = b.dataset.f;
        m.el.querySelectorAll("[data-f]").forEach(function (x) {
          x.classList.toggle("active", x === b);
          x.setAttribute("aria-pressed", String(x === b));
        });
        run();
      });
    });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        const first = list.querySelector("a");
        if (first) { e.preventDefault(); first.focus(); }
      }
    });
    list.addEventListener("keydown", function (e) {
      const links = Array.prototype.slice.call(list.querySelectorAll("a"));
      const i = links.indexOf(document.activeElement);
      if (e.key === "ArrowDown" && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
      if (e.key === "ArrowUp") { e.preventDefault(); if (i > 0) links[i - 1].focus(); else input.focus(); }
    });
    list.addEventListener("click", function (e) {
      const a = e.target.closest("a");
      if (!a) return;
      // tautan ke halaman yang sama dengan hash berbeda: tutup modal lalu biarkan halaman menangani hash
      const url = new URL(a.href, window.location.href);
      if (url.pathname === window.location.pathname && url.search === window.location.search) {
        m.close();
      }
    });
  }

  /* ---------------- Onboarding ---------------- */
  function openOnboarding(opts) {
    const options = opts || {};
    const s = CS.store.get();
    const data = { jenjang: (s.user && s.user.jenjang) || null, kelas: (s.user && s.user.kelas) || null, name: (s.user && s.user.name) || "" };
    const KELAS = { SMP: ["VII", "VIII", "IX"], SMA: ["X", "XI", "XII"] };
    let step = s.user && options.edit ? 1 : 0;

    const m = openModal('<div class="onboarding" id="onboarding"></div>', {
      small: false,
      onClose: function () { if (options.onClose) options.onClose(); }
    });
    const root = m.el.querySelector("#onboarding");

    function dots() {
      return '<div class="ob-steps" aria-hidden="true">' + [0, 1, 2, 3].map(function (i) {
        return '<span class="' + (i <= step ? "on" : "") + '"></span>';
      }).join("") + "</div>";
    }

    function render() {
      let html = "";
      if (step === 0) {
        html = dots() +
          '<div class="ob-hero" aria-hidden="true">🇮🇩</div>' +
          '<h2 id="modal-title">Selamat Datang di CivicSpace!</h2>' +
          '<p class="lead">Platform belajar PPKn yang interaktif: materi singkat, studi kasus, kuis, challenge, dan badge.</p>' +
          '<ul class="ob-list"><li>📚 Materi berbeda untuk SMP dan SMA</li><li>🧠 Latihan berpikir kritis (HOTS)</li><li>🏅 XP, level, dan badge otomatis</li></ul>' +
          '<button type="button" class="btn btn-primary btn-lg" data-next>Ayo Mulai →</button>' +
          '<button type="button" class="btn btn-link" data-close>Nanti saja</button>';
      } else if (step === 1) {
        html = dots() +
          '<h2 id="modal-title">Kamu belajar di jenjang mana?</h2>' +
          '<p class="muted">Materi, bahasa, dan aktivitas akan disesuaikan dengan jenjangmu.</p>' +
          '<div class="ob-choice-grid" role="radiogroup" aria-label="Jenjang">' +
            choice("SMP", "🎒", "SMP", "Kelas VII–IX · visual, cerita, mini game", data.jenjang === "SMP", "jenjang") +
            choice("SMA", "🎓", "SMA", "Kelas X–XII / SMK / MA · studi kasus, analisis, debat", data.jenjang === "SMA", "jenjang") +
          "</div>" +
          (data.jenjang ? '<p class="ob-sub">Pilih kelasmu:</p><div class="ob-kelas" role="radiogroup" aria-label="Kelas">' +
            KELAS[data.jenjang].map(function (k) {
              return '<button type="button" role="radio" class="kelas-btn' + (data.kelas === k ? " active" : "") + '" aria-checked="' + (data.kelas === k) + '" data-kelas="' + k + '">' + k + "</button>";
            }).join("") + "</div>" : "") +
          '<div class="ob-nav"><button type="button" class="btn btn-ghost" data-back' + (options.edit ? " hidden" : "") + '>← Kembali</button>' +
          '<button type="button" class="btn btn-primary" data-next ' + (data.jenjang && data.kelas ? "" : "disabled") + ">Lanjut →</button></div>";
      } else if (step === 2) {
        html = dots() +
          '<h2 id="modal-title">Apa nama kamu?</h2>' +
          '<p class="muted">Nama hanya disimpan di perangkat ini.</p>' +
          '<label class="sr-only" for="ob-name">Nama</label>' +
          '<input type="text" id="ob-name" class="input input-lg" maxlength="30" placeholder="Tulis nama panggilanmu" value="' + esc(data.name) + '" autofocus autocomplete="given-name">' +
          '<p class="field-error" id="ob-err" role="alert"></p>' +
          '<div class="ob-nav"><button type="button" class="btn btn-ghost" data-back>← Kembali</button>' +
          '<button type="button" class="btn btn-primary" data-next>Simpan →</button></div>';
      } else {
        const lvlText = data.jenjang === "SMP"
          ? "Jalur belajarmu berisi materi visual, cerita, dan mini game seru."
          : "Jalur belajarmu berisi studi kasus, analisis isu, debat, dan simulasi keputusan.";
        html = dots() +
          '<div class="ob-hero wave" aria-hidden="true">👋</div>' +
          '<h2 id="modal-title">Selamat datang, ' + esc(data.name) + "! 👋</h2>" +
          '<p class="lead">Kamu terdaftar sebagai siswa <b>' + data.jenjang + " kelas " + data.kelas + "</b>.</p>" +
          '<p class="muted">' + lvlText + "</p>" +
          '<a class="btn btn-primary btn-lg" href="dashboard.html" data-finish>Masuk Dashboard →</a>' +
          '<button type="button" class="btn btn-link" data-close>Tetap di halaman ini</button>';
      }
      root.innerHTML = html;
      bind();
      refreshIcons();
      const af = root.querySelector("[autofocus]") || root.querySelector("h2");
      if (af) { if (af.tagName === "H2") af.setAttribute("tabindex", "-1"); af.focus(); }
    }

    function choice(val, emoji, title, sub, active, group) {
      return '<button type="button" role="radio" aria-checked="' + active + '" class="ob-choice' + (active ? " active" : "") + '" data-' + group + '="' + val + '">' +
        '<span class="ob-emoji" aria-hidden="true">' + emoji + "</span><b>" + title + "</b><small>" + sub + "</small></button>";
    }

    function bind() {
      root.querySelectorAll("[data-jenjang]").forEach(function (b) {
        b.addEventListener("click", function () {
          if (data.jenjang !== b.dataset.jenjang) data.kelas = null;
          data.jenjang = b.dataset.jenjang;
          render();
        });
      });
      root.querySelectorAll("[data-kelas]").forEach(function (b) {
        b.addEventListener("click", function () { data.kelas = b.dataset.kelas; render(); });
      });
      const back = root.querySelector("[data-back]");
      if (back) back.addEventListener("click", function () { step--; render(); });
      const next = root.querySelector("[data-next]");
      if (next) next.addEventListener("click", function () {
        if (step === 2) {
          const v = root.querySelector("#ob-name").value.trim().replace(/\s+/g, " ");
          if (v.length < 2) {
            root.querySelector("#ob-err").textContent = "Nama minimal 2 huruf, ya.";
            root.querySelector("#ob-name").focus();
            return;
          }
          data.name = v;
          save();
        }
        step++;
        render();
      });
      const nameInput = root.querySelector("#ob-name");
      if (nameInput) nameInput.addEventListener("keydown", function (e) {
        if (e.key === "Enter") { e.preventDefault(); root.querySelector("[data-next]").click(); }
      });
      const finish = root.querySelector("[data-finish]");
      if (finish && document.body.dataset.page === "dashboard") {
        finish.addEventListener("click", function (e) { e.preventDefault(); m.close(); });
      }
    }

    function save() {
      const isNew = !CS.store.get().user;
      CS.store.update(function (st) {
        const prevLevel = st.user && st.user.jenjang;
        st.user = {
          name: data.name, jenjang: data.jenjang, kelas: data.kelas,
          createdAt: (st.user && st.user.createdAt) || new Date().toISOString()
        };
        if (isNew) {
          st.log.unshift({ type: "join", label: "Bergabung di CivicSpace sebagai siswa " + data.jenjang + " kelas " + data.kelas, xp: 0, date: new Date().toISOString() });
        } else if (prevLevel !== data.jenjang) {
          st.log.unshift({ type: "profile", label: "Mengubah jenjang menjadi " + data.jenjang, xp: 0, date: new Date().toISOString() });
        }
      });
      applyMode();
      refreshHeader();
      document.dispatchEvent(new CustomEvent("cs:user-changed"));
    }

    render();
    return m;
  }

  function applyMode() {
    const lv = CS.progress.level();
    document.body.classList.toggle("mode-smp", lv === "SMP");
    document.body.classList.toggle("mode-sma", lv === "SMA");
  }

  /* ---------------- Animasi saat scroll ---------------- */
  let observer = null;
  function observeReveal(scope) {
    const root = scope || document;
    const els = root.querySelectorAll(".reveal:not(.visible), .progress[data-animate] > span");
    if (!("IntersectionObserver" in window) || reducedMotion()) {
      els.forEach(function (el) { show(el); });
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { show(en.target); observer.unobserve(en.target); }
        });
      }, { threshold: 0.12 });
    }
    els.forEach(function (el) { observer.observe(el); });
  }
  function show(el) {
    if (el.classList.contains("reveal")) el.classList.add("visible");
    if (el.dataset && el.dataset.w) el.style.width = el.dataset.w + "%";
  }

  /* Komponen progress bar dengan animasi lebar */
  function bar(pct, label, cls) {
    const p = Math.max(0, Math.min(100, Math.round(pct)));
    return '<div class="progress ' + (cls || "") + '" data-animate role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + p + '"' +
      (label ? ' aria-label="' + esc(label) + '"' : "") + '><span data-w="' + p + '"></span></div>';
  }

  /* Timeline interaktif Sejarah Pancasila (dipakai di materi & aktivitas) */
  function timeline(el, idPrefix) {
    const items = CS.data.TIMELINE;
    const pre = idPrefix || "tl";
    el.innerHTML =
      '<div class="itl">' +
        '<ol class="itl-track" role="tablist" aria-label="Peristiwa sejarah Pancasila">' +
          items.map(function (t, i) {
            return '<li role="presentation"' + (pre === "timeline" ? ' id="timeline-' + i + '"' : "") + '><button type="button" role="tab" class="itl-btn" id="' + pre + "-tab-" + i + '" aria-controls="' + pre + '-panel" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-i="' + i + '">' +
              '<span class="itl-dot" aria-hidden="true">' + (i + 1) + '</span><span class="itl-label">' + esc(t.short) + '</span><span class="itl-date">' + esc(t.date) + "</span></button></li>";
          }).join("") +
        "</ol>" +
        '<div class="itl-panel" id="' + pre + '-panel" role="tabpanel" aria-live="polite"></div>' +
        '<div class="itl-nav"><button type="button" class="btn btn-ghost btn-sm" data-dir="-1">← Sebelumnya</button>' +
        '<span class="itl-pos" aria-hidden="true"></span>' +
        '<button type="button" class="btn btn-outline btn-sm" data-dir="1">Berikutnya →</button></div>' +
      "</div>";
    let cur = 0;
    const btns = el.querySelectorAll(".itl-btn");
    const panel = el.querySelector(".itl-panel");
    function select(i, focus) {
      cur = (i + items.length) % items.length;
      btns.forEach(function (b, j) {
        const on = j === cur;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
        b.classList.toggle("active", on);
        b.classList.toggle("passed", j < cur);
      });
      const t = items[cur];
      panel.setAttribute("aria-labelledby", pre + "-tab-" + cur);
      panel.innerHTML = '<div class="itl-card pop-in"><p class="itl-when">' + esc(t.date) + "</p><h4>" + esc(t.title) + "</h4><p>" + esc(t.text) + '</p><p class="itl-detail">💡 ' + esc(t.detail) + "</p></div>";
      el.querySelector(".itl-pos").textContent = (cur + 1) + " / " + items.length;
      if (focus) btns[cur].focus();
      CS.store.update(function (s) { s.timelineSeen = s.timelineSeen || {}; s.timelineSeen[cur] = true; });
    }
    btns.forEach(function (b) {
      b.addEventListener("click", function () { select(Number(b.dataset.i)); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); select(cur + 1, true); }
        if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); select(cur - 1, true); }
      });
    });
    el.querySelectorAll("[data-dir]").forEach(function (b) {
      b.addEventListener("click", function () { select(cur + Number(b.dataset.dir)); });
    });
    select(0);
    return { select: select };
  }

  /* Setelah render dinamis: ikon, animasi, dan scroll ke hash */
  function afterRender(scope) {
    refreshIcons();
    observeReveal(scope);
  }

  function scrollToHash() {
    const h = decodeURIComponent(window.location.hash || "").slice(1);
    if (!h) return;
    const el = document.getElementById(h);
    if (!el) return;
    setTimeout(function () {
      el.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth", block: "start" });
      el.classList.add("flash");
      setTimeout(function () { el.classList.remove("flash"); }, 2200);
    }, 120);
  }

  function renderPage() {
    const page = document.body.dataset.page;
    if (CS.pages[page]) {
      try { CS.pages[page](); } catch (err) {
        console.error(err);
        const main = document.getElementById("main");
        if (main) main.insertAdjacentHTML("afterbegin", '<div class="container"><p class="alert">Terjadi kesalahan saat memuat halaman. Coba muat ulang.</p></div>');
      }
    }
    afterRender(document);
  }

  function init() {
    applyMode();
    renderHeader();
    renderFooter();
    renderPage();
    scrollToHash();

    if (!CS.store.isPersistent()) {
      toast("⚠️ Penyimpanan browser tidak tersedia. Progres hanya tersimpan selama halaman terbuka.", "warn");
    }
    if (!CS.store.get().user) {
      setTimeout(function () { openOnboarding(); }, 350);
    }

    document.addEventListener("cs:user-changed", function () { renderPage(); });
    document.addEventListener("cs:state-changed", function () { applyMode(); refreshHeader(); renderPage(); });
    window.addEventListener("hashchange", scrollToHash);
    document.addEventListener("keydown", function (e) {
      const tag = (e.target.tagName || "").toLowerCase();
      if (e.key === "/" && tag !== "input" && tag !== "textarea" && tag !== "select" && !document.querySelector(".modal-overlay")) {
        e.preventDefault();
        openSearch();
      }
    });
    // Badge yang mungkin terbuka dari aktivitas sebelumnya
    CS.game.checkBadges(false);
  }

  CS.ui = {
    esc: esc, qs: qs, fmt: fmt, fmtDate: fmtDate, icon: icon, refreshIcons: refreshIcons,
    userName: userName, toast: toast, xpPopup: xpPopup, levelUp: levelUp, badgeUnlock: badgeUnlock,
    confetti: confetti, countUp: countUp, openModal: openModal, openSearch: openSearch,
    openOnboarding: openOnboarding, refreshHeader: refreshHeader, bar: bar, afterRender: afterRender,
    applyMode: applyMode, renderPage: renderPage, scrollToHash: scrollToHash, normalize: normalize,
    timeline: timeline
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window.CS = window.CS || {});
