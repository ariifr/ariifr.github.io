/**
 * Interactive controller for Arif Rahman's CleanOS-inspired Resume Webpage.
 * Supports EN/ID localization, Light/Dark theme switching, scroll-spy OS tabs,
 * monochrome geometric covers, study detail modal, interactive 2012-Now Gantt,
 * stacked certification spotlight, clipboard copy, and ATS PDF/print output.
 */

(function () {
  "use strict";

  const DATA = window.RESUME_DATA;
  if (!DATA) return;

  const state = {
    lang: "en",
    theme: "light",
    showAllWork: false,
    historyFilter: "all",
    activeCertIndex: 0,
    activeGanttId: null,
    activeNavId: "hero",
    emailCopiedActive: false,
    ribbonPaused: false,
    ribbonOffset: 0,
    lastFocusedBeforeModal: null
  };

  function safeGetStorage(key, fallback) {
    try {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSetStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Storage may be restricted under strict file:// or privacy policies.
    }
  }

  function t(val) {
    if (val && typeof val === "object" && !Array.isArray(val)) {
      if (Object.prototype.hasOwnProperty.call(val, state.lang)) {
        return val[state.lang];
      }
      if (Object.prototype.hasOwnProperty.call(val, "en")) {
        return val.en;
      }
    }
    return val;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* Monochrome CleanOS cover SVG generator */
  function buildCoverSvg(type) {
    const ink = "var(--cover-ink)";
    const muted = "var(--cover-muted)";
    const fillBg = "var(--cover-fill)";

    if (type === "contours") {
      const rects = [20, 44, 68, 92, 116, 140, 164].map(function (inset, idx) {
        const w = 360 - inset * 2;
        const h = 230 - inset * 1.1;
        const y = (250 - h) / 2;
        const x = (400 - w) / 2;
        const rot = (idx - 3) * 3.5;
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${Math.max(12, 34 - idx * 3)}" transform="rotate(${rot} 200 125)" fill="none" stroke="${idx % 2 === 0 ? ink : muted}" stroke-width="1.6" opacity="${(0.85 - idx * 0.08).toFixed(2)}"/>`;
      }).join("");
      return `<svg viewBox="0 0 400 250" role="presentation"><rect width="400" height="250" fill="${fillBg}"/><g class="cover-spin-slow">${rects}</g></svg>`;
    }

    if (type === "halftone") {
      let cells = "";
      const cols = 10;
      const rows = 6;
      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const factor = (c / (cols - 1)) * 0.65 + (r / (rows - 1)) * 0.35;
          const size = 4 + factor * 18;
          const cx = 46 + c * 34;
          const cy = 36 + r * 35;
          const x = cx - size / 2;
          const y = cy - size / 2;
          cells += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${size.toFixed(1)}" height="${size.toFixed(1)}" rx="${(size * 0.28).toFixed(1)}" fill="${ink}" opacity="${(0.28 + factor * 0.68).toFixed(2)}"/>`;
        }
      }
      return `<svg viewBox="0 0 400 250" role="presentation"><rect width="400" height="250" fill="${fillBg}"/><g class="cover-pulse-group">${cells}</g></svg>`;
    }

    if (type === "radial") {
      let pills = "";
      const count = 24;
      for (let i = 0; i < count; i += 1) {
        const angle = (360 / count) * i;
        const opacity = 0.2 + ((i % count) / count) * 0.78;
        pills += `<rect x="195" y="24" width="10" height="48" rx="5" fill="${ink}" opacity="${opacity.toFixed(2)}" transform="rotate(${angle} 200 125)"/>`;
      }
      return `<svg viewBox="0 0 400 250" role="presentation"><rect width="400" height="250" fill="${fillBg}"/><g class="cover-spin-slow">${pills}</g></svg>`;
    }

    if (type === "rings") {
      return `
        <svg viewBox="0 0 400 250" role="presentation">
          <rect width="400" height="250" fill="${fillBg}"/>
          <g class="cover-pulse-group">
            <circle cx="155" cy="118" r="64" fill="${ink}" opacity="0.14" stroke="${ink}" stroke-width="1.5"/>
            <circle cx="245" cy="118" r="64" fill="${ink}" opacity="0.22" stroke="${ink}" stroke-width="1.5"/>
            <circle cx="200" cy="158" r="56" fill="${ink}" opacity="0.34" stroke="${ink}" stroke-width="1.5"/>
          </g>
        </svg>`;
    }

    // halfrings
    const arcs = [36, 56, 76, 96, 116].map(function (rad, idx) {
      return `<path d="M ${200 - rad} 180 A ${rad} ${rad} 0 0 1 ${200 + rad} 180" fill="none" stroke="${idx % 2 === 0 ? ink : muted}" stroke-width="9" stroke-linecap="round" opacity="${(0.88 - idx * 0.12).toFixed(2)}"/>`;
    }).join("");
    return `<svg viewBox="0 0 400 250" role="presentation"><rect width="400" height="250" fill="${fillBg}"/><g class="cover-pulse-group">${arcs}</g></svg>`;
  }

  /* Theme and language controls */
  const LOGO_PATH_D = "m 83.871017,57.422356 0.03956,0.125045 h -0.107609 c 0,0 -33.465095,103.174659 -35.331917,107.396729 -1.866819,4.22209 1.305988,11.25229 4.786035,13.7806 3.480049,2.52832 12.831167,9.32206 12.831167,9.32206 l 30.149042,-91.642278 4.426335,13.953998 -27.298095,82.9759 20.35257,14.78679 32.489175,-98.75624 4.72534,14.89524 -13.07019,39.72861 -0.15864,-0.1174 -16.21716,49.89382 20.35257,14.78721 8.4265,-25.61339 13.39366,10.42258 12.87218,-8.40654 c 7.82408,23.22757 0.0449,0.76892 7.77449,23.79428 20.01158,-14.96224 0.16517,0.0221 20.16968,-14.92161 l -28.37034,-89.434 4.94439,-15.0288 31.31867,98.72817 c 0,0 36.52051,-26.5333 40.31146,-29.28766 3.79094,-2.75436 6.56501,-9.70983 5.23768,-13.89404 C 236.59024,160.7272 203.58803,57.547401 203.58803,57.547401 h -24.85929 l 32.39049,102.105629 c 0.65189,2.05499 0.71397,4.26383 -0.8495,5.41916 l -5.19901,3.84185 -31.39014,-98.954004 h -25.07834 c -0.0255,0.0764 -8.2e-4,0.0011 -0.0272,0.07953 l 0.0957,0.302404 -4.94396,15.028373 -25.80034,0.07502 -8.74696,-27.462438 h 0.0646 v -0.159071 h -0.11478 l -0.0247,-0.07741 -0.14929,-0.0021 0.0651,-0.196922 c -8.38408,0.05555 -16.76634,-0.0174 -25.149377,-0.12503 z m 59.440203,105.860834 4.80761,15.52009 -4.48919,5.06343 -5.48184,-4.88781 z";

  function updateFavicon(isDark) {
    const link = document.getElementById("site-favicon");
    if (!link) return;
    const fill = isDark ? "#ffffff" : "#1c2732";
    const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='36 36 214 214'><path fill='${fill}' d='${LOGO_PATH_D}'/></svg>`;
    link.setAttribute("href", "data:image/svg+xml," + encodeURIComponent(svg).replace(/%20/g, " "));
  }

  function applyTheme(nextTheme) {
    state.theme = nextTheme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    safeSetStorage("ar_resume_theme", state.theme);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", state.theme === "dark" ? "#0f1115" : "#f5f5f5");
    }

    const isDark = state.theme === "dark";
    updateFavicon(isDark);
    const labelText = isDark
      ? (state.lang === "id" ? "Terang" : "Light")
      : (state.lang === "id" ? "Gelap" : "Dark");

    ["desktop", "mobile"].forEach(function (suffix) {
      const btn = document.getElementById("theme-toggle-" + suffix);
      const lbl = document.getElementById("theme-label-" + suffix);
      if (btn) {
        btn.setAttribute("aria-pressed", String(isDark));
        btn.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
      }
      if (lbl) lbl.textContent = labelText;
    });
  }

  function applyLanguage(nextLang) {
    state.lang = nextLang === "id" ? "id" : "en";
    document.documentElement.lang = state.lang;
    safeSetStorage("ar_resume_lang", state.lang);

    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      const active = btn.getAttribute("data-lang-btn") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update theme label text in active language
    applyTheme(state.theme);

    // Update static i18n keys
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      if (DATA.ui[key]) {
        el.textContent = t(DATA.ui[key]);
      }
    });

    // Update nav labels (sidebar + footer)
    DATA.nav.forEach(function (item) {
      document.querySelectorAll(`[data-nav-label="${item.id}"]`).forEach(function (el) {
        el.textContent = t(item.label);
      });
    });

    // Update profile role & location
    document.querySelectorAll('[data-profile="role"]').forEach(function (el) {
      el.textContent = t(DATA.profile.role);
    });
    const locEl = document.getElementById("live-location");
    if (locEl) locEl.textContent = t(DATA.profile.location);

    // Hero copy
    document.getElementById("hero-status").textContent = t(DATA.profile.status);
    document.getElementById("hero-lead").textContent = t(DATA.profile.hero.headlineLead);
    document.getElementById("hero-muted").textContent = t(DATA.profile.hero.headlineMuted);
    const heroSummaryEl = document.getElementById("hero-summary");
    if (heroSummaryEl) heroSummaryEl.textContent = t(DATA.profile.hero.summary);
    document.getElementById("hero-cta-primary").textContent = t(DATA.profile.hero.ctaPrimary);
    document.getElementById("hero-cta-secondary-text").textContent = t(DATA.profile.hero.ctaSecondary);

    const ribbonPath = document.getElementById("ribbon-textpath");
    if (ribbonPath) {
      const kws = t(DATA.profile.hero.marqueeKeywords);
      const sep = "\u00A0\u00A0\u00A0\u00A0\u00A0•\u00A0\u00A0\u00A0\u00A0\u00A0";
      const cycle = kws.join(sep) + sep;
      ribbonPath.dataset.cycleLen = String(cycle.length);
      ribbonPath.textContent = cycle + cycle + cycle;
      state.ribbonOffset = 0;
      ribbonPath.setAttribute("startOffset", "0%");
    }
    updateRibbonButtonLabel();

    // Legend labels
    Object.keys(DATA.ui.legend).forEach(function (k) {
      document.querySelectorAll(`[data-legend="${k}"]`).forEach(function (el) {
        el.textContent = t(DATA.ui.legend[k]);
      });
    });

    // Render all dynamic blocks
    renderWork();
    renderGantt();
    renderHistoryFilters();
    renderHistoryList();
    renderSkills();
    renderCertifications();
    renderAbout();
    renderPrintSheet();
    updateLiveClock();

    if (state.emailCopiedActive) {
      const feedback = document.getElementById("action-feedback");
      const copyLbl = document.getElementById("copy-email-label");
      if (feedback) feedback.textContent = DATA.profile.email + " · " + t(DATA.ui.emailCopied);
      if (copyLbl) copyLbl.textContent = t(DATA.ui.emailCopied);
    }
  }

  /* Work grid, toggle, and study detail modal */
  function renderWork() {
    const grid = document.getElementById("work-grid");
    const items = state.showAllWork
      ? DATA.projects
      : DATA.projects.filter(function (p) { return p.featured; });

    grid.innerHTML = items.map(function (project) {
      return `
        <article class="work-card">
          <button type="button" class="work-card-trigger" data-project-id="${escapeHtml(project.id)}" aria-label="${escapeHtml(t(project.title))}, ${escapeHtml(t(DATA.ui.viewDetails))}">
            <div class="work-cover">${buildCoverSvg(project.coverType)}</div>
            <div class="work-meta-row">
              <h3 class="work-title">${escapeHtml(t(project.title))}</h3>
              <span class="category-pill">${escapeHtml(t(project.category))}</span>
            </div>
            <p class="work-desc">${escapeHtml(t(project.summary))}</p>
          </button>
        </article>`;
    }).join("");

    const topBtn = document.getElementById("toggle-all-work");
    const topLabel = document.getElementById("toggle-all-work-label");
    const bottomBtn = document.getElementById("work-bottom-toggle");
    const bottomLabel = document.getElementById("work-bottom-toggle-label");

    if (topBtn && topLabel) {
      topBtn.setAttribute("aria-expanded", String(state.showAllWork));
      topLabel.textContent = state.showAllWork
        ? t(DATA.ui.featuredWork)
        : `${t(DATA.ui.allWork)} (${DATA.projects.length})`;
    }
    if (bottomBtn && bottomLabel) {
      bottomBtn.setAttribute("aria-expanded", String(state.showAllWork));
      bottomLabel.textContent = state.showAllWork
        ? t(DATA.ui.backToFeatured)
        : t(DATA.ui.viewAllWork);
    }

    grid.querySelectorAll("[data-project-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        openProjectModal(btn.getAttribute("data-project-id"), btn);
      });
    });
  }

  function openProjectModal(projectId, triggerEl) {
    const project = DATA.projects.find(function (p) { return p.id === projectId; });
    if (!project) return;

    state.lastFocusedBeforeModal = triggerEl || document.activeElement;
    const modal = document.getElementById("project-modal");

    document.getElementById("modal-category").textContent = t(project.category);
    document.getElementById("modal-cover").innerHTML = buildCoverSvg(project.coverType);
    document.getElementById("modal-title").textContent = t(project.title);
    document.getElementById("modal-summary").textContent = t(project.summary);
    document.getElementById("modal-scope-label").textContent = t(DATA.ui.modalLabels.scope);
    document.getElementById("modal-tools-label").textContent = t(DATA.ui.modalLabels.tools);

    const closeBtn = document.getElementById("modal-close-btn");
    closeBtn.setAttribute("aria-label", t(DATA.ui.closeModal));

    document.getElementById("modal-meta-grid").innerHTML = `
      <div class="modal-meta-item">
        <dt>${escapeHtml(t(DATA.ui.modalLabels.company))}</dt>
        <dd>${escapeHtml(project.company)}</dd>
      </div>
      <div class="modal-meta-item">
        <dt>${escapeHtml(t(DATA.ui.modalLabels.period))}</dt>
        <dd>${escapeHtml(t(project.period))}</dd>
      </div>
      <div class="modal-meta-item">
        <dt>${escapeHtml(t(DATA.ui.modalLabels.location))}</dt>
        <dd>${escapeHtml(project.location)}</dd>
      </div>`;

    document.getElementById("modal-bullets").innerHTML = t(project.deliverables)
      .map(function (line) { return `<li>${escapeHtml(line)}</li>`; })
      .join("");

    document.getElementById("modal-tools").innerHTML = project.tools
      .map(function (tool) { return `<span class="skill-pill">${escapeHtml(tool)}</span>`; })
      .join("");

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (state.lastFocusedBeforeModal && typeof state.lastFocusedBeforeModal.focus === "function") {
      state.lastFocusedBeforeModal.focus();
    }
  }

  /* Gantt timeline (2012-Now) */
  function pctForYear(year) {
    const span = DATA.gantt.endYear - DATA.gantt.startYear;
    const raw = ((year - DATA.gantt.startYear) / span) * 100;
    return Math.max(0, Math.min(100, raw));
  }

  function inspectGanttItem(item) {
    state.activeGanttId = item.id;
    document.getElementById("inspector-period").textContent = t(item.period);
    document.getElementById("inspector-title").textContent = t(item.title);
    document.getElementById("inspector-detail").textContent = t(item.detail);

    document.querySelectorAll("[data-gantt-id]").forEach(function (el) {
      el.classList.toggle("is-selected", el.getAttribute("data-gantt-id") === item.id);
    });
  }

  function renderGantt() {
    const board = document.getElementById("gantt-board");
    const years = [2012, 2014, 2016, 2018, 2020, 2022, 2024, 2026];

    const gridlines = years.map(function (yr) {
      return `<div class="gantt-gridline" style="left:${pctForYear(yr).toFixed(3)}%"></div>`;
    }).join("");

    const yearTicks = years.map(function (yr) {
      return `<span class="gantt-year-tick" style="left:${pctForYear(yr).toFixed(3)}%">${yr}</span>`;
    }).join("");

    const rowsHtml = [0, 1, 2, 3].map(function (rowIndex) {
      const barsInRow = DATA.gantt.bars.filter(function (b) { return b.row === rowIndex; });
      const barsMarkup = barsInRow.map(function (bar) {
        const left = pctForYear(bar.start);
        const right = pctForYear(bar.end);
        const width = Math.max(4, right - left);
        const selectedClass = state.activeGanttId === bar.id ? " is-selected" : "";
        return `
          <button
            type="button"
            class="gantt-bar${selectedClass}"
            data-gantt-id="${escapeHtml(bar.id)}"
            style="left:${left.toFixed(3)}%; width:${width.toFixed(3)}%;"
            aria-label="${escapeHtml(t(bar.title))} (${escapeHtml(t(bar.period))})"
          >
            <span class="gantt-bar-fill track-${bar.track}">
              <span class="gantt-pill">
                <span class="gantt-pill-tick" aria-hidden="true"></span>
                <span>${escapeHtml(t(bar.shortLabel))}</span>
              </span>
            </span>
          </button>`;
      }).join("");
      return `<div class="gantt-row">${barsMarkup}</div>`;
    }).join("");

    // Stagger pins into two alternating vertical sub-lanes to prevent any overlap
    const milestonesMarkup = DATA.gantt.milestones.map(function (ms, idx) {
      const left = pctForYear(ms.year);
      const laneTop = idx % 2 === 0 ? 0 : 44;
      const selectedClass = state.activeGanttId === ms.id ? " is-selected" : "";
      return `
        <button
          type="button"
          class="gantt-pin${selectedClass}"
          data-gantt-id="${escapeHtml(ms.id)}"
          style="left:${left.toFixed(3)}%; top:${laneTop}px;"
          aria-label="${escapeHtml(t(ms.title))} (${escapeHtml(t(ms.period))})"
        ><span class="gantt-pin-pill">${escapeHtml(ms.shortLabel)}</span></button>`;
    }).join("");

    board.innerHTML = `
      ${gridlines}
      <div class="gantt-now-line" style="left:100%">
        <span class="gantt-now-badge">NOW</span>
        <span class="gantt-now-dot"></span>
      </div>
      <div class="gantt-rows">
        ${rowsHtml}
        <div class="gantt-milestones-row" style="height:90px;">${milestonesMarkup}</div>
      </div>
      <div class="gantt-axis">
        <div class="gantt-axis-dots" aria-hidden="true"></div>
        ${yearTicks}
      </div>
    `;

    const allItems = DATA.gantt.bars.concat(DATA.gantt.milestones);
    board.querySelectorAll("[data-gantt-id]").forEach(function (el) {
      const id = el.getAttribute("data-gantt-id");
      const item = allItems.find(function (x) { return x.id === id; });
      if (!item) return;
      el.addEventListener("mouseenter", function () { inspectGanttItem(item); });
      el.addEventListener("focus", function () { inspectGanttItem(item); });
      el.addEventListener("click", function () { inspectGanttItem(item); });
    });

    if (!state.activeGanttId) {
      document.getElementById("inspector-period").textContent = state.lang === "id" ? "2012 – Sekarang" : "2012 – Now";
      document.getElementById("inspector-title").textContent = state.lang === "id" ? "Peta Karir & Kompetensi Interaktif" : "Interactive Career & Competency Map";
      document.getElementById("inspector-detail").textContent = t(DATA.ui.timelineHint);
    } else {
      const selected = allItems.find(function (x) { return x.id === state.activeGanttId; });
      if (selected) inspectGanttItem(selected);
    }
  }

  /* History filter, vertical timeline, and skills */
  function renderHistoryFilters() {
    const wrap = document.getElementById("history-filters");
    wrap.innerHTML = DATA.ui.filters.map(function (f) {
      const isActive = state.historyFilter === f.key;
      return `<button type="button" class="filter-pill${isActive ? " is-active" : ""}" data-filter-key="${f.key}" aria-pressed="${isActive}">${escapeHtml(t(f.label))}</button>`;
    }).join("");

    wrap.querySelectorAll("[data-filter-key]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.historyFilter = btn.getAttribute("data-filter-key");
        renderHistoryFilters();
        renderHistoryList();
      });
    });
  }

  function renderHistoryList() {
    const list = document.getElementById("history-list");
    const emptyBox = document.getElementById("history-empty");

    const filtered = state.historyFilter === "all"
      ? DATA.historyEntries
      : DATA.historyEntries.filter(function (item) { return item.category === state.historyFilter; });

    if (filtered.length === 0) {
      list.innerHTML = "";
      emptyBox.hidden = false;
      return;
    }

    emptyBox.hidden = true;
    list.innerHTML = filtered.map(function (entry) {
      return `
        <li class="history-item">
          <span class="history-dot dot-${entry.dotColor}" aria-hidden="true"></span>
          <div class="history-top">
            <div class="history-heading-group">
              <h4 class="history-title">${escapeHtml(t(entry.title))}</h4>
              <span class="history-badge">${escapeHtml(t(entry.badge))}</span>
            </div>
            <span class="history-period">${escapeHtml(t(entry.period))}</span>
          </div>
          <p class="history-summary">${escapeHtml(t(entry.summary))}</p>
        </li>`;
    }).join("");
  }

  function renderSkills() {
    const container = document.getElementById("skills-rows");
    container.innerHTML = DATA.skills.map(function (row) {
      const tags = row.items.map(function (skill) {
        return `<span class="skill-pill">${escapeHtml(skill)}</span>`;
      }).join("");
      return `
        <div class="skill-row">
          <span class="skill-group-label">${escapeHtml(t(row.group))}</span>
          <div class="skill-tags">${tags}</div>
        </div>`;
    }).join("");
  }

  /* Certifications and highlights stacked spotlight */
  function selectCertification(nextIndex, focusTab) {
    const items = DATA.certifications;
    if (nextIndex < 0 || nextIndex >= items.length || nextIndex === state.activeCertIndex) {
      return;
    }
    const direction = nextIndex > state.activeCertIndex ? 1 : -1;
    state.activeCertIndex = nextIndex;
    renderCertifications({ animate: true, direction: direction });
    if (focusTab) {
      const target = document.getElementById("cert-tab-" + nextIndex);
      if (target) target.focus();
    }
  }

  function renderCertifications(options) {
    const tablist = document.getElementById("cert-tablist");
    const items = DATA.certifications;
    if (!tablist || !items.length) return;
    if (state.activeCertIndex >= items.length) state.activeCertIndex = 0;

    const current = items[state.activeCertIndex];
    const panel = document.getElementById("spotlight-panel");
    const stackLayer = document.querySelector(".spotlight-stack-layer");
    panel.setAttribute("aria-labelledby", "cert-tab-" + state.activeCertIndex);

    if (options && options.animate && panel) {
      panel.style.setProperty("--spotlight-dir", (options.direction >= 0 ? 10 : -10) + "px");
      panel.classList.remove("is-entering");
      void panel.offsetWidth;
      panel.classList.add("is-entering");

      if (stackLayer) {
        stackLayer.classList.remove("is-nudging");
        void stackLayer.offsetWidth;
        stackLayer.classList.add("is-nudging");
      }
    }

    document.getElementById("spotlight-tag").textContent = t(current.tag);
    document.getElementById("spotlight-headline").textContent = t(current.headline);
    document.getElementById("spotlight-copy").textContent = t(current.body);
    document.getElementById("spotlight-badge").textContent = current.badgeText;
    document.getElementById("spotlight-issuer").textContent = current.issuer;
    document.getElementById("spotlight-period").textContent = t(current.meta);

    const needsBuild = tablist.childElementCount !== items.length || tablist.dataset.lang !== state.lang;
    if (needsBuild) {
      tablist.dataset.lang = state.lang;
      tablist.innerHTML = items.map(function (cert, idx) {
        const selected = idx === state.activeCertIndex;
        return `
          <button
            type="button"
            role="tab"
            id="cert-tab-${idx}"
            aria-controls="spotlight-panel"
            aria-selected="${selected}"
            tabindex="${selected ? "0" : "-1"}"
            class="spotlight-tab"
            data-cert-index="${idx}"
          >
            <span class="spotlight-tab-icon" aria-hidden="true">${escapeHtml(cert.badgeText)}</span>
            <span class="spotlight-tab-text">
              <span class="spotlight-tab-title">${escapeHtml(t(cert.tag))}</span>
              <span class="spotlight-tab-sub">${escapeHtml(cert.issuer)}</span>
            </span>
          </button>`;
      }).join("");

      const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
      tabs.forEach(function (tab, idx) {
        tab.addEventListener("click", function () {
          selectCertification(idx, false);
        });

        tab.addEventListener("keydown", function (e) {
          let next = null;
          if (e.key === "ArrowDown" || e.key === "ArrowRight") {
            next = (idx + 1) % tabs.length;
          } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
            next = (idx - 1 + tabs.length) % tabs.length;
          } else if (e.key === "Home") {
            next = 0;
          } else if (e.key === "End") {
            next = tabs.length - 1;
          }
          if (next !== null) {
            e.preventDefault();
            selectCertification(next, true);
          }
        });
      });
    } else {
      Array.from(tablist.querySelectorAll('[role="tab"]')).forEach(function (tab, idx) {
        const selected = idx === state.activeCertIndex;
        tab.setAttribute("aria-selected", String(selected));
        tab.setAttribute("tabindex", selected ? "0" : "-1");
      });
    }
  }

  /* About card, photo slot fallback, copy email, and download CV */
  function renderAbout() {
    document.getElementById("about-bio").textContent = t(DATA.profile.about.bio);
    document.getElementById("about-facts").innerHTML = t(DATA.profile.about.facts).map(function (fact) {
      return `
        <div class="fact-box">
          <dt>${escapeHtml(fact.label)}</dt>
          <dd>${escapeHtml(fact.value)}</dd>
        </div>`;
    }).join("");
  }

  function setupAvatarSlot() {
    const frame = document.getElementById("about-photo-frame");
    const img = document.getElementById("about-photo");
    if (!frame || !img) return;

    function showFallback() {
      frame.classList.add("is-fallback");
    }

    function showPhoto() {
      frame.classList.remove("is-fallback");
    }

    img.addEventListener("error", showFallback);
    img.addEventListener("load", function () {
      if (img.naturalWidth > 0) showPhoto();
      else showFallback();
    });

    if (img.complete) {
      if (img.naturalWidth === 0) showFallback();
      else showPhoto();
    }
  }

  function handleCopyEmail() {
    const email = DATA.profile.email;
    const label = document.getElementById("copy-email-label");
    const feedback = document.getElementById("action-feedback");

    function markCopied() {
      state.emailCopiedActive = true;
      feedback.dataset.state = "success";
      label.textContent = t(DATA.ui.emailCopied);
      feedback.textContent = email + " · " + t(DATA.ui.emailCopied);
      window.setTimeout(function () {
        state.emailCopiedActive = false;
        label.textContent = t(DATA.ui.copyEmail);
      }, 2200);
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(markCopied).catch(fallbackCopy);
    } else {
      fallbackCopy();
    }

    function fallbackCopy() {
      const ta = document.createElement("textarea");
      ta.value = email;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.left = "-9999px";
      document.body.appendChild(ta);
      ta.select();
      try {
        const ok = document.execCommand("copy");
        if (ok) {
          markCopied();
        } else {
          feedback.dataset.state = "error";
          feedback.textContent = t(DATA.ui.copyError) + email;
        }
      } catch (_) {
        feedback.dataset.state = "error";
        feedback.textContent = t(DATA.ui.copyError) + email;
      }
      document.body.removeChild(ta);
    }
  }

  function handleDownloadCv() {
    const btn = document.getElementById("download-cv-btn");
    const btnLabel = document.getElementById("download-cv-label");
    const feedback = document.getElementById("action-feedback");
    const pdfPath = DATA.profile.cvPdfPath;

    function triggerPdfDownload() {
      const link = document.createElement("a");
      link.href = pdfPath;
      link.download = "CV-Arif-Rahman.pdf";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      feedback.dataset.state = "success";
      feedback.textContent = "CV-Arif-Rahman.pdf";
    }

    function triggerPrintResume() {
      feedback.dataset.state = "success";
      feedback.textContent = t(DATA.ui.printCvNote);
      try {
        window.print();
      } catch (_) {
        feedback.dataset.state = "error";
        feedback.textContent = t(DATA.ui.printError);
      }
    }

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      if (btn) {
        btn.disabled = true;
        btn.setAttribute("aria-busy", "true");
      }
      if (btnLabel) btnLabel.textContent = t(DATA.ui.checkingCv);
      feedback.dataset.state = "loading";
      feedback.textContent = t(DATA.ui.checkingCv);

      fetch(pdfPath, { method: "HEAD" })
        .then(function (res) {
          if (res.ok) {
            triggerPdfDownload();
          } else {
            triggerPrintResume();
          }
        })
        .catch(function () {
          triggerPrintResume();
        })
        .finally(function () {
          if (btn) {
            btn.disabled = false;
            btn.removeAttribute("aria-busy");
          }
          if (btnLabel) btnLabel.textContent = t(DATA.ui.downloadCv);
        });
    } else {
      triggerPdfDownload();
    }
  }

  /* ATS print-ready resume markup */
  function renderPrintSheet() {
    const el = document.getElementById("print-resume");
    if (!el) return;

    const expItems = DATA.historyEntries.filter(function (h) {
      return h.category === "experience" || h.category === "training";
    });
    const eduItems = DATA.historyEntries.filter(function (h) {
      return h.category === "education" || h.category === "organization";
    });

    el.innerHTML = `
      <header class="print-header">
        <h1>${escapeHtml(DATA.profile.fullName)}</h1>
        <p class="print-contact">${escapeHtml(t(DATA.profile.role))} | ${escapeHtml(DATA.profile.email)} | linkedin.com/in/reevrm | arifr.id/resume | ${escapeHtml(t(DATA.profile.location))}</p>
      </header>
      <div class="print-sec">
        <h2>${state.lang === "id" ? "Ringkasan Profil" : "Profile Summary"}</h2>
        <p>${escapeHtml(t(DATA.profile.about.bio))}</p>
      </div>
      <div class="print-sec">
        <h2>${state.lang === "id" ? "Pengalaman, Magang & Pelatihan K3" : "Experience, Internships & OHS Training"}</h2>
        ${expItems.map(function (item) {
          return `<div class="print-entry"><div class="print-entry-head"><span>${escapeHtml(t(item.title))}</span><span>${escapeHtml(t(item.period))}</span></div><p>${escapeHtml(t(item.summary))}</p></div>`;
        }).join("")}
      </div>
      <div class="print-sec">
        <h2>${state.lang === "id" ? "Pendidikan & Organisasi" : "Education & Leadership"}</h2>
        ${eduItems.map(function (item) {
          return `<div class="print-entry"><div class="print-entry-head"><span>${escapeHtml(t(item.title))}</span><span>${escapeHtml(t(item.period))}</span></div><p>${escapeHtml(t(item.summary))}</p></div>`;
        }).join("")}
      </div>
      <div class="print-sec">
        <h2>${escapeHtml(t(DATA.ui.skillsHeading))}</h2>
        ${DATA.skills.map(function (row) {
          return `<p><strong>${escapeHtml(t(row.group))}:</strong> ${escapeHtml(row.items.join(", "))}</p>`;
        }).join("")}
      </div>
    `;
  }

  /* Scroll-spy OS navigation, curved ribbon marquee, and live WIB clock */
  function setActiveNav(sectionId) {
    if (state.activeNavId === sectionId) return;
    state.activeNavId = sectionId;

    document.querySelectorAll("[data-nav]").forEach(function (link) {
      const match = link.getAttribute("data-nav") === sectionId;
      link.classList.toggle("is-active", match);
      if (match) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function initScrollSpy() {
    const sectionIds = DATA.nav.map(function (n) { return n.id; });
    const sections = sectionIds
      .map(function (id) { return document.getElementById(id); })
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length > 0) {
      const observer = new IntersectionObserver(function (entries) {
        let best = null;
        entries.forEach(function (entry) {
          if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
            best = entry;
          }
        });
        if (best && best.target && best.target.id) {
          setActiveNav(best.target.id);
        }
      }, {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0.05, 0.25, 0.5]
      });

      sections.forEach(function (sec) { observer.observe(sec); });
    }

    document.querySelectorAll("[data-nav]").forEach(function (link) {
      link.addEventListener("click", function () {
        const id = link.getAttribute("data-nav");
        setActiveNav(id);
      });
    });
  }

  function updateRibbonButtonLabel() {
    const btn = document.getElementById("ribbon-toggle");
    const lbl = document.getElementById("ribbon-toggle-label");
    if (!btn || !lbl) return;
    const text = state.ribbonPaused ? t(DATA.ui.playRibbon) : t(DATA.ui.pauseRibbon);
    btn.setAttribute("aria-pressed", String(state.ribbonPaused));
    btn.setAttribute("aria-label", text);
    lbl.textContent = text;
  }

  function initRibbonAnimation() {
    const textPath = document.getElementById("ribbon-textpath");
    const toggleBtn = document.getElementById("ribbon-toggle");
    const heroSection = document.getElementById("hero");
    if (!textPath || !toggleBtn) return;

    const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      state.ribbonPaused = true;
    }
    updateRibbonButtonLabel();

    let rafId = null;
    let lastTime = 0;
    let heroVisible = true;

    function stopLoop() {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = 0;
    }

    function startLoop() {
      if (state.ribbonPaused || !heroVisible || rafId !== null) return;
      rafId = window.requestAnimationFrame(step);
    }

    function measureCyclePct() {
      try {
        const wave = document.getElementById("hero-wave-path");
        const cycleLen = Number(textPath.dataset.cycleLen || 0);
        if (wave && cycleLen > 0 && typeof textPath.getSubStringLength === "function" && typeof wave.getTotalLength === "function") {
          const subPx = textPath.getSubStringLength(0, cycleLen);
          const pathPx = wave.getTotalLength();
          if (subPx > 0 && pathPx > 0) {
            return (subPx / pathPx) * 100;
          }
        }
      } catch (_) {
        // Ignore SVG text measurement errors before layout settles.
      }
      return 95;
    }

    function step(ts) {
      if (state.ribbonPaused || !heroVisible) {
        stopLoop();
        return;
      }
      if (!lastTime) lastTime = ts;
      const dt = Math.min(64, ts - lastTime);
      lastTime = ts;

      const cyclePct = measureCyclePct();
      state.ribbonOffset -= dt * 0.0042;
      if (state.ribbonOffset <= -cyclePct) {
        state.ribbonOffset += cyclePct;
      }
      textPath.setAttribute("startOffset", state.ribbonOffset.toFixed(2) + "%");
      rafId = window.requestAnimationFrame(step);
    }

    if ("IntersectionObserver" in window && heroSection) {
      const heroObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          heroVisible = entry.isIntersecting;
          if (heroVisible) startLoop();
          else stopLoop();
        });
      }, { threshold: 0.01 });
      heroObserver.observe(heroSection);
    }

    startLoop();

    toggleBtn.addEventListener("click", function () {
      state.ribbonPaused = !state.ribbonPaused;
      updateRibbonButtonLabel();
      if (state.ribbonPaused) stopLoop();
      else startLoop();
    });
  }

  function updateLiveClock() {
    const clockEl = document.getElementById("live-time");
    if (!clockEl) return;

    try {
      const now = new Date();
      const fmt = new Intl.DateTimeFormat(state.lang === "id" ? "id-ID" : "en-US", {
        timeZone: DATA.profile.timezone,
        hour: "2-digit",
        minute: "2-digit",
        hour12: state.lang !== "id"
      });
      clockEl.textContent = fmt.format(now) + " WIB";
    } catch (_) {
      clockEl.textContent = "WIB (UTC+7)";
    }
  }

  function initLiveClock() {
    updateLiveClock();
    window.setInterval(updateLiveClock, 15000);
  }

  /* Modal keyboard trap and event wiring */
  function initEventListeners() {
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang-btn"));
      });
    });

    ["theme-toggle-desktop", "theme-toggle-mobile"].forEach(function (id) {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", function () {
          applyTheme(state.theme === "dark" ? "light" : "dark");
        });
      }
    });

    function toggleAllWork() {
      state.showAllWork = !state.showAllWork;
      renderWork();
    }
    const topWorkBtn = document.getElementById("toggle-all-work");
    const bottomWorkBtn = document.getElementById("work-bottom-toggle");
    if (topWorkBtn) topWorkBtn.addEventListener("click", toggleAllWork);
    if (bottomWorkBtn) bottomWorkBtn.addEventListener("click", toggleAllWork);

    const resetFilterBtn = document.getElementById("reset-history-filter");
    if (resetFilterBtn) {
      resetFilterBtn.addEventListener("click", function () {
        state.historyFilter = "all";
        renderHistoryFilters();
        renderHistoryList();
      });
    }

    const copyBtn = document.getElementById("copy-email-btn");
    if (copyBtn) copyBtn.addEventListener("click", handleCopyEmail);

    const downloadBtn = document.getElementById("download-cv-btn");
    if (downloadBtn) downloadBtn.addEventListener("click", handleDownloadCv);

    const modal = document.getElementById("project-modal");
    const modalClose = document.getElementById("modal-close-btn");
    if (modalClose) modalClose.addEventListener("click", closeProjectModal);
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeProjectModal();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (modal && !modal.hidden) {
        if (e.key === "Escape") {
          e.preventDefault();
          closeProjectModal();
          return;
        }
        if (e.key === "Tab") {
          const focusables = modal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])');
          if (focusables.length > 0) {
            const first = focusables[0];
            const last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      }
    });
  }

  /* Boot */
  function init() {
    const savedTheme = safeGetStorage("ar_resume_theme", "light");
    const savedLang = safeGetStorage("ar_resume_lang", "en");

    state.theme = savedTheme === "dark" ? "dark" : "light";
    state.lang = savedLang === "id" ? "id" : "en";

    initEventListeners();
    setupAvatarSlot();
    applyLanguage(state.lang);
    initScrollSpy();
    initRibbonAnimation();
    initLiveClock();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
