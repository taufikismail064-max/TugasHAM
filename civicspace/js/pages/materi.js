/* CIVICSPACE — Daftar Materi & Learning Path */
(function (CS) {
  "use strict";

  const view = { mode: null, cat: "all", q: "" };

  CS.pages.materi = function () {
    const ui = CS.ui, esc = ui.esc;
    const s = CS.store.get();
    const lv = CS.progress.level();
    if (view.mode === null) view.mode = ui.qs("view") === "all" ? "all" : "path";
    const root = document.getElementById("page-root");
    const path = CS.progress.path();

    const pathNodes = ['<li class="lpath-node lpath-start"><span class="lpath-dot" aria-hidden="true">🚀</span><span class="lpath-name">START</span></li>'];
    path.forEach(function (p) {
      const label = p.status === "completed" ? "✓ Completed" : p.status === "current" ? "▶ Continue" : "🔒 Locked";
      pathNodes.push('<li class="lpath-node lpath-' + p.status + '"><a href="#cat-' + p.cat.id + '">' +
        '<span class="lpath-dot" aria-hidden="true">' + p.cat.icon + "</span>" +
        '<span class="lpath-name">' + esc(p.cat.short) + "</span>" +
        '<span class="lpath-status">' + label + "</span>" +
        '<span class="lpath-count">' + p.done + "/" + p.total + "</span></a></li>");
    });
    pathNodes.push('<li class="lpath-node lpath-end"><span class="lpath-dot" aria-hidden="true">👑</span><span class="lpath-name">CIVIC LEADER</span></li>');

    root.innerHTML =
      '<section class="page-hero">' +
        '<div class="container">' +
          '<p class="eyebrow">Learning Path · Jenjang ' + lv + "</p>" +
          "<h1>Materi PPKn</h1>" +
          '<p class="lead">' + (lv === "SMP"
            ? "Belajar langkah demi langkah dengan cerita, gambar, dan contoh dari kehidupan sekolahmu."
            : "Analisis isu kewarganegaraan, konstitusi, dan demokrasi melalui studi kasus dan pertanyaan HOTS.") + "</p>" +
          '<div class="view-toggle" role="tablist" aria-label="Tampilan materi">' +
            '<button type="button" role="tab" data-view="path" aria-selected="' + (view.mode === "path") + '" class="' + (view.mode === "path" ? "active" : "") + '">🧭 Jalur ' + lv + "</button>" +
            '<button type="button" role="tab" data-view="all" aria-selected="' + (view.mode === "all") + '" class="' + (view.mode === "all" ? "active" : "") + '">📚 Lihat Semua Materi</button>' +
          "</div>" +
        "</div>" +
      "</section>" +
      '<div class="container">' +
        '<nav class="card lpath-card reveal" aria-label="Learning path"><ol class="lpath">' + pathNodes.join("") + "</ol></nav>" +
        '<div class="filter-bar">' +
          '<label class="search-inline"><span class="sr-only">Saring materi</span>' + ui.icon("search") +
            '<input type="search" id="materi-filter" placeholder="Saring materi berdasarkan judul..." value="' + esc(view.q) + '"></label>' +
          '<div class="chip-row" role="group" aria-label="Kategori">' +
            '<button type="button" class="chip-btn' + (view.cat === "all" ? " active" : "") + '" data-cat="all" aria-pressed="' + (view.cat === "all") + '">Semua</button>' +
            CS.data.CATEGORIES.map(function (c) {
              return '<button type="button" class="chip-btn' + (view.cat === c.id ? " active" : "") + '" data-cat="' + c.id + '" aria-pressed="' + (view.cat === c.id) + '">' + c.icon + " " + esc(c.short) + "</button>";
            }).join("") +
          "</div>" +
        "</div>" +
        '<p class="view-note" id="view-note"></p>' +
        '<div id="materi-sections"></div>' +
      "</div>";

    renderList();

    root.querySelectorAll("[data-view]").forEach(function (b) {
      b.addEventListener("click", function () {
        view.mode = b.dataset.view;
        try {
          const url = new URL(window.location.href);
          if (view.mode === "all") url.searchParams.set("view", "all"); else url.searchParams.delete("view");
          window.history.replaceState(null, "", url.toString());
        } catch (e) { /* abaikan pada file:// lama */ }
        CS.pages.materi();
        ui.afterRender(root);
      });
    });
    root.querySelectorAll("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        view.cat = b.dataset.cat;
        root.querySelectorAll("[data-cat]").forEach(function (x) {
          x.classList.toggle("active", x === b);
          x.setAttribute("aria-pressed", String(x === b));
        });
        renderList();
      });
    });
    document.getElementById("materi-filter").addEventListener("input", function (e) {
      view.q = e.target.value;
      renderList();
    });

    function renderList() {
      const q = ui.normalize(view.q.trim());
      const list = CS.data.MATERI.filter(function (m) {
        if (view.mode === "path" && m.level !== lv) return false;
        if (view.cat !== "all" && m.cat !== view.cat) return false;
        if (q && ui.normalize(m.title + " " + m.desc).indexOf(q) === -1) return false;
        return true;
      });
      document.getElementById("view-note").textContent = view.mode === "path"
        ? "Menampilkan " + list.length + " materi jalur " + lv + ". Materi berlabel 🔒 tetap bisa dibuka kapan saja."
        : "Menampilkan " + list.length + " materi dari semua jenjang (SMP & SMA).";

      const html = CS.data.CATEGORIES.map(function (cat) {
        const items = list.filter(function (m) { return m.cat === cat.id; });
        if (!items.length) return "";
        const node = path.find(function (p) { return p.cat.id === cat.id; });
        return '<section class="cat-section reveal" id="cat-' + cat.id + '" aria-labelledby="h-' + cat.id + '">' +
          '<div class="cat-head"><span class="cat-badge" style="--c:' + cat.color + '" aria-hidden="true">' + cat.icon + "</span>" +
          '<div><h2 id="h-' + cat.id + '">' + esc(cat.name) + "</h2><p class=\"muted\">" + esc(cat.desc) + "</p></div>" +
          (node && node.total ? '<span class="cat-progress">' + node.done + "/" + node.total + " selesai</span>" : "") + "</div>" +
          '<div class="materi-grid">' + items.map(card).join("") + "</div></section>";
      }).join("");
      const box = document.getElementById("materi-sections");
      box.innerHTML = html || '<div class="empty-state"><p>😕 Tidak ada materi yang cocok dengan filter.</p></div>';
      box.querySelectorAll("[data-locked]").forEach(function (a) {
        a.addEventListener("click", function (e) {
          e.preventDefault();
          confirmLocked(a.getAttribute("href"));
        });
      });
      ui.afterRender(box);
    }

    function card(m) {
      const status = CS.progress.materiStatus(m.id);
      const locked = view.mode === "path" && status === "new" && CS.progress.isLocked(m.id);
      const pct = status === "new" ? 0 : CS.progress.materiPercent(m.id);
      let label, cls;
      if (status === "completed") { label = "✓ Completed"; cls = "st-done"; }
      else if (status === "progress") { label = "▶ Continue"; cls = "st-progress"; }
      else if (locked) { label = "🔒 Locked"; cls = "st-locked"; }
      else { label = "● Baru"; cls = "st-new"; }
      const other = m.level !== lv;
      return '<a class="materi-card ' + cls + '" href="materi-detail.html?id=' + m.id + '"' + (locked ? " data-locked" : "") + ">" +
        '<div class="mc-top"><span class="status-pill ' + cls + '">' + label + "</span>" +
        '<span class="level-tag lt-' + m.level.toLowerCase() + '">' + m.level + (other ? " · jenjang lain" : "") + "</span></div>" +
        "<h3>" + esc(m.title) + "</h3><p>" + esc(m.desc) + "</p>" +
        '<div class="mc-foot"><span class="muted">⏱ ' + m.duration + " menit</span><span class=\"muted\">" + pct + "%</span></div>" +
        ui.bar(pct, "Progress " + m.title) + "</a>";
    }

    function confirmLocked(href) {
      ui.openModal(
        '<div class="center"><div class="modal-emoji" aria-hidden="true">🔒</div>' +
        '<h2 id="modal-title">Materi ini belum terbuka di jalurmu</h2>' +
        '<p class="muted">Jalur belajar menyarankan urutan tertentu agar konsep saling terhubung. Tapi kamu tetap boleh membukanya sekarang.</p>' +
        '<div class="btn-row center"><button type="button" class="btn btn-ghost" data-close>Kembali ke jalur</button>' +
        '<a class="btn btn-primary" href="' + href + '">Tetap Buka</a></div></div>', { small: true });
    }
  };
})(window.CS = window.CS || {});
