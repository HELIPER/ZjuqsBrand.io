(() => {
  "use strict";

  const STORAGE_KEY = "qingsu-brand-ops-v1";
  const seed = window.QINGSU_CONTENT;
  if (!seed) {
    console.error("QINGSU_CONTENT is missing. Check data/content.js.");
    return;
  }

  const clone = (value) => JSON.parse(JSON.stringify(value));
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const pad = (value) => String(value).padStart(2, "0");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const el = {
    header: $("#site-header"),
    menuBtn: $("#menu-btn"),
    mobileMenu: $("#mobile-menu"),
    editToggle: $("#edit-toggle"),
    editBar: $("#edit-bar"),
    importFile: $("#import-file"),
    heroBg: $("#hero-bg"),
    heroTitle: $("#hero-title"),
    heroIntro: $("#hero-intro"),
    heroLocation: $("#hero-location"),
    heroStats: $("#hero-stats"),
    deck: $("#dept-deck"),
    deckIndex: $("#deck-index"),
    deckTotal: $("#deck-total"),
    deckProgress: $("#deck-progress"),
    deckName: $("#deck-name"),
    deckEn: $("#deck-en"),
    deckTagline: $("#deck-tagline"),
    deckPrev: $("#deck-prev"),
    deckNext: $("#deck-next"),
    heroStage: $(".hero-stage"),
    deptTabs: $("#dept-tabs"),
    deptPanel: $("#dept-panel"),
    deptCount: $("#dept-count"),
    calMonth: $("#cal-month"),
    calGrid: $("#cal-grid"),
    calLegend: $("#cal-legend"),
    calPrev: $("#cal-prev"),
    calNext: $("#cal-next"),
    calToday: $("#cal-today"),
    selectedDateLabel: $("#selected-date-label"),
    selectedCount: $("#selected-count"),
    selectedEvents: $("#selected-events"),
    eventCount: $("#event-count"),
    typeFilters: $("#type-filters"),
    yearFilters: $("#year-filters"),
    materialGrid: $("#material-grid"),
    materialCount: $("#material-count"),
    materialsEmpty: $("#materials-empty"),
    inspirationGrid: $("#inspiration-grid"),
    inspirationCount: $("#inspiration-count"),
    brandList: $("#brand-list"),
    brandCount: $("#brand-count"),
    footerEyebrow: $("#footer-eyebrow"),
    footerTitle: $("#footer-title"),
    footerIntro: $("#footer-intro"),
    footerMail: $("#footer-mail"),
    footerLinks: $("#footer-links"),
    footerNote: $("#footer-note"),
    footerYear: $("#footer-year"),
    editorDialog: $("#editor-dialog"),
    editorForm: $("#editor-form"),
    editorFields: $("#editor-fields"),
    editorTitle: $("#editor-dialog-title"),
    editorKicker: $("#editor-dialog-kicker"),
    editorSubmit: $("#editor-submit"),
    confirmDialog: $("#confirm-dialog"),
    confirmTitle: $("#confirm-title"),
    confirmText: $("#confirm-text"),
    confirmOk: $("[data-confirm-ok]"),
    lightbox: $("#lightbox"),
    lightboxImg: $("#lightbox-img"),
    lightboxType: $("#lightbox-type"),
    lightboxYear: $("#lightbox-year"),
    lightboxTitle: $("#lightbox-title"),
    lightboxDesc: $("#lightbox-desc"),
    lightboxTags: $("#lightbox-tags"),
    lightboxCount: $("#lightbox-count"),
    lightboxPrev: $("#lightbox-prev"),
    lightboxNext: $("#lightbox-next"),
    lightboxClose: $("#lightbox-close"),
    toast: $("#toast")
  };

  let content = loadContent();
  let editing = false;
  let activeDept = content.departments[0]?.id || null;
  let deckPosition = 0;
  let deckTimer = null;
  let lightboxContext = null;
  let materialType = "全部";
  let materialYear = "全部";
  let calFilter = "all";
  let now = new Date();
  let calCursor = new Date(now.getFullYear(), now.getMonth(), 1);
  let selectedDate = isoDate(now);
  let toastTimer = null;
  let currentFields = [];
  let currentSubmit = null;
  let confirmResolve = null;
  let deckWasSwiped = false;
  let touchStart = null;

  /* ------------------------------------------------------------
     Content helpers
     ------------------------------------------------------------ */

  function loadContent() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return normalizeContent(JSON.parse(raw));
      }
    } catch (error) {
      console.warn("Draft could not be loaded.", error);
    }
    return normalizeContent(clone(seed));
  }

  function normalizeContent(input) {
    if (!input || typeof input !== "object") return clone(seed);
    const base = clone(seed);
    const next = Object.assign({}, base, input);
    next.meta = Object.assign({}, base.meta, input.meta || {});
    next.sections = Object.assign({}, base.sections, input.sections || {});
    next.footer = Object.assign({}, base.footer, input.footer || {});
    ["departments", "calendar", "materials", "inspirations", "brandYears"].forEach((key) => {
      next[key] = Array.isArray(input[key]) ? input[key] : base[key];
    });
    if (!Array.isArray(next.meta.stats)) next.meta.stats = base.meta.stats;
    if (!Array.isArray(next.footer.social)) next.footer.social = base.footer.social;
    return next;
  }

  function saveDraft(quiet = false) {
    content.meta.updated = isoDate(new Date());
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
      if (!quiet) showToast("已保存到本机草稿 · 导出 content.js 后可提交到 GitHub");
      return true;
    } catch (error) {
      console.warn("Draft save failed.", error);
      showToast("草稿保存失败：图片可能过大，请改用 assets/ 路径");
      return false;
    }
  }

  function hasDraft() {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return false;
    }
  }

  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    }[character]));
  }

  function safeColor(value) {
    const color = String(value || "").trim();
    return /^#[0-9a-f]{3,8}$/i.test(color) ? color : "#d8ff63";
  }

  function safeImage(value) {
    const src = String(value || "").trim();
    if (!src) return "";
    if (/^(https?:\/\/|data:image\/|\.{0,2}\/|\/)/i.test(src)) return src;
    if (/^[a-z0-9][a-z0-9._/-]*\.(png|jpe?g|webp|gif|svg|avif)(\?.*)?$/i.test(src)) return src;
    if (/^assets\//i.test(src)) return src;
    return "";
  }

  function safeHref(value) {
    const href = String(value || "").trim();
    if (!href) return "#";
    if (/^(https?:\/\/|mailto:|tel:|#|\/|\.{0,2}\/)/i.test(href)) return href;
    return "#";
  }

  function isExternal(href) {
    return /^https?:\/\//i.test(href);
  }

  function splitLines(value) {
    return String(value || "")
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
  }

  function splitTags(value) {
    return String(value || "")
      .split(/[\n,，、]/)
      .map((item) => item.trim())
      .filter(Boolean);
  }

  function isoDate(date) {
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  }

  function parseISO(value) {
    const match = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!match) return null;
    const date = new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function formatLongDate(value) {
    const date = parseISO(value);
    if (!date) return value;
    const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
    return `${date.getMonth() + 1} 月 ${date.getDate()} 日 · 周${weekdays[date.getDay()]}`;
  }

  function deptById(id) {
    return content.departments.find((dept) => dept.id === id) || null;
  }

  function deptName(id) {
    return deptById(id)?.name || "未分组";
  }

  function deptColor(id) {
    return safeColor(deptById(id)?.color);
  }

  function showToast(message) {
    if (!el.toast) return;
    clearTimeout(toastTimer);
    el.toast.textContent = message;
    el.toast.classList.add("is-visible");
    toastTimer = setTimeout(() => {
      el.toast.classList.remove("is-visible");
    }, 3600);
  }

  let deckFrostTimer = null;

  function glassSwap(target, update, options = {}) {
    if (!target || typeof update !== "function" || prefersReduced.matches) {
      update?.();
      return;
    }

    document.querySelectorAll(".glass-veil").forEach((veil) => veil.remove());
    const rect = target.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) {
      update();
      return;
    }

    const top = Math.max(rect.top, 0) - 4;
    const left = Math.max(rect.left, 0) - 4;
    const right = Math.min(rect.right, window.innerWidth) + 4;
    const bottom = Math.min(rect.bottom, window.innerHeight) + 4;
    if (bottom <= 0 || top >= window.innerHeight || right - left < 8 || bottom - top < 8) {
      update();
      return;
    }

    const veil = document.createElement("div");
    veil.className = "glass-veil";
    veil.setAttribute("aria-hidden", "true");
    veil.style.top = `${top}px`;
    veil.style.left = `${left}px`;
    veil.style.width = `${right - left}px`;
    veil.style.height = `${bottom - top}px`;
    veil.style.borderRadius = options.radius || "18px";
    document.body.appendChild(veil);

    requestAnimationFrame(() => {
      veil.classList.add("is-active");
    });

    window.setTimeout(() => {
      try {
        update();
      } finally {
        veil.classList.add("is-revealing");
      }
    }, 110);

    window.setTimeout(() => {
      veil.remove();
    }, 780);
  }

  function frostDeck() {
    if (prefersReduced.matches || !el.deck) return;
    clearTimeout(deckFrostTimer);
    el.deck.classList.remove("is-frosting");
    void el.deck.offsetWidth;
    el.deck.classList.add("is-frosting");
    deckFrostTimer = window.setTimeout(() => {
      el.deck.classList.remove("is-frosting");
    }, 760);
  }

  function openDialog(dialog) {
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  /* ------------------------------------------------------------
     Meta, stats and footer
     ------------------------------------------------------------ */

  function renderMeta() {
    const meta = content.meta;
    document.title = meta.title || `${meta.brand} ${meta.brandCn} · ${meta.heroTitle?.[1] || "浙大青素品牌运营部"}`;
    const description = $("#meta-description");
    if (description) description.setAttribute("content", meta.description || "");

    const image = safeImage(meta.heroImage);
    el.heroBg.style.backgroundImage = image ? `url(${JSON.stringify(image)})` : "";
    el.heroBg.setAttribute("aria-label", meta.heroImageAlt || "浙大青素品牌运营部");

    const kicker = $(".hero-kicker");
    if (kicker) kicker.textContent = meta.heroKicker || "";
    el.heroIntro.textContent = meta.heroIntro || "";
    el.heroLocation.textContent = meta.location || "";

    const titleLines = Array.isArray(meta.heroTitle) ? meta.heroTitle : String(meta.heroTitle || "").split("\n");
    el.heroTitle.innerHTML = titleLines.filter(Boolean).map((line) => `<span>${esc(line)}</span>`).join("");

    renderStats();
  }

  function renderStats() {
    const stats = Array.isArray(content.meta.stats) ? content.meta.stats : [];
    el.heroStats.innerHTML = stats.map((stat) => `
      <div class="hero-stat">
        <b>${esc(stat.value)}</b>
        <span>${esc(stat.label)}</span>
      </div>
    `).join("");
  }

  function renderSectionCopy() {
    Object.entries(content.sections).forEach(([key, section]) => {
      const kicker = $(`[data-section-kicker="${key}"]`);
      const title = $(`[data-section-title="${key}"]`);
      const lead = $(`[data-section-lead="${key}"]`);
      if (kicker) kicker.textContent = section.kicker || "";
      if (title) title.textContent = section.title || "";
      if (lead) lead.textContent = section.lead || "";
    });
  }

  function renderFooter() {
    const footer = content.footer;
    const meta = content.meta;
    el.footerEyebrow.textContent = footer.eyebrow || "";
    const titleLines = Array.isArray(footer.title) ? footer.title : String(footer.title || "").split("\n");
    el.footerTitle.innerHTML = titleLines.filter(Boolean).map((line) => esc(line)).join("<br>");
    el.footerIntro.textContent = footer.text || "";
    el.footerMail.textContent = footer.email || "";
    el.footerMail.href = `mailto:${footer.email || "qingsu@zju.edu.cn"}`;
    el.footerNote.textContent = footer.note || "";
    el.footerYear.textContent = String(new Date().getFullYear());
    el.footerLinks.innerHTML = (footer.social || []).map((link) => {
      const href = safeHref(link.href);
      return `<a href="${esc(href)}"${isExternal(href) ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(link.label)}</a>`;
    }).join("");
    const footerBrand = $(".brand-type strong");
    if (footerBrand) footerBrand.textContent = meta.brand || "QINGSU";
    const footerBrandCn = $(".brand-type em");
    if (footerBrandCn) footerBrandCn.textContent = meta.brandCn || "浙大青素品牌运营部";
  }

  /* ------------------------------------------------------------
     Department deck
     ------------------------------------------------------------ */

  function renderDeck() {
    if (!content.departments.length) {
      el.deck.innerHTML = `<div class="deck-empty">还没有部门。打开编辑模式添加第一个部门。</div>`;
      el.deckProgress.innerHTML = "";
      el.deckIndex.textContent = "00";
      el.deckTotal.textContent = "00";
      return;
    }

    if (deckPosition >= content.departments.length) deckPosition = 0;
    el.deck.innerHTML = content.departments.map((dept, index) => {
      const image = safeImage(dept.image);
      return `
        <button class="dept-card" type="button" data-dept-card="${esc(dept.id)}" data-deck-index="${index}" aria-label="查看${esc(dept.name)}部门">
          ${image ? `<img class="dept-photo-img" src="${esc(image)}" alt="${esc(dept.imageAlt || dept.name)}" loading="lazy">` : ""}
          <span class="dept-card-top">
            <span class="dept-card-index">${esc(dept.index || pad(index + 1))}</span>
            <span>QINGSU / DEPT.</span>
          </span>
          <span class="dept-card-body">
            <span class="dept-card-en">${esc(dept.en || "DEPARTMENT")}</span>
            <h3>${esc(dept.name)}</h3>
            <p>${esc(dept.tagline || "")}</p>
          </span>
          <span class="dept-card-arrow" aria-hidden="true">
            <svg viewBox="0 0 16 16"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </span>
        </button>
      `;
    }).join("");

    el.deckProgress.innerHTML = content.departments.map((_, index) => `<span data-progress="${index}"></span>`).join("");
    el.deckTotal.textContent = pad(content.departments.length);
    updateDeck();
  }

  function updateDeck() {
    const total = content.departments.length;
    if (!total) return;
    if (deckPosition < 0) deckPosition = total - 1;
    deckPosition %= total;

    const cards = $$(".dept-card", el.deck);
    cards.forEach((card, index) => {
      let offset = index - deckPosition;
      if (offset < 0) offset += total;
      card.style.setProperty("--offset", offset);
      card.dataset.offset = String(offset);
      card.classList.toggle("is-front", offset === 0);
      card.tabIndex = offset === 0 ? 0 : -1;
      card.setAttribute("aria-hidden", offset === 0 ? "false" : "true");
    });

    const active = content.departments[deckPosition];
    if (!active) return;
    activeDept = activeDept || active.id;
    el.deckIndex.textContent = pad(deckPosition + 1);
    el.deckName.textContent = active.name || "";
    el.deckEn.textContent = active.en || "";
    el.deckTagline.textContent = active.tagline || "";
    $$("[data-progress]", el.deckProgress).forEach((bar, index) => {
      bar.classList.toggle("is-active", index === deckPosition);
      bar.classList.toggle("is-done", index < deckPosition);
    });
  }

  function setDeckPosition(next) {
    const total = content.departments.length;
    if (!total) return;
    deckPosition = (next + total) % total;
    frostDeck();
    updateDeck();
    restartDeckTimer();
  }

  function stepDeck(delta) {
    setDeckPosition(deckPosition + delta);
  }

  function startDeckTimer() {
    clearInterval(deckTimer);
    if (prefersReduced.matches || content.departments.length < 2) return;
    deckTimer = setInterval(() => {
      if (!document.hidden) {
        frostDeck();
        deckPosition = (deckPosition + 1) % content.departments.length;
        updateDeck();
      }
    }, 6200);
  }

  function stopDeckTimer() {
    clearInterval(deckTimer);
    deckTimer = null;
  }

  function restartDeckTimer() {
    stopDeckTimer();
    startDeckTimer();
  }

  /* ------------------------------------------------------------
     Departments
     ------------------------------------------------------------ */

  function renderDepartments() {
    if (!content.departments.length) {
      el.deptTabs.innerHTML = "";
      el.deptPanel.innerHTML = `<div class="dept-panel-empty">还没有部门内容。打开编辑模式，点击「新增部门」开始。</div>`;
      el.deptCount.textContent = "00 DEPT.";
      return;
    }

    if (!deptById(activeDept)) activeDept = content.departments[0].id;
    el.deptCount.textContent = `${pad(content.departments.length)} DEPT.`;

    el.deptTabs.innerHTML = content.departments.map((dept) => `
      <button class="dept-tab${dept.id === activeDept ? " is-active" : ""}" type="button" role="tab"
        id="tab-${esc(dept.id)}" aria-selected="${dept.id === activeDept}" aria-controls="dept-panel"
        data-dept-tab="${esc(dept.id)}" style="--dept-color:${safeColor(dept.color)}">
        <span class="dept-tab-num">${esc(dept.index || "")}</span>
        <span class="dept-tab-name">${esc(dept.name)}<em>${esc(dept.en || "")}</em></span>
        <span class="dept-tab-dot" aria-hidden="true"></span>
      </button>
    `).join("");

    const dept = deptById(activeDept);
    const image = safeImage(dept.image);
    const requirements = Array.isArray(dept.requirements) ? dept.requirements : [];
    const deliverables = Array.isArray(dept.deliverables) ? dept.deliverables : [];

    el.deptPanel.style.setProperty("--dept-color", safeColor(dept.color));
    el.deptPanel.innerHTML = `
      <div class="dept-panel-edit item-controls">
        <button class="control-btn" type="button" data-edit-dept="${esc(dept.id)}">编辑部门</button>
        <button class="control-btn control-btn--delete" type="button" data-delete-dept="${esc(dept.id)}">删除</button>
      </div>
      <div class="dept-main">
        <div class="dept-copy">
          <span class="dept-watermark" aria-hidden="true">${esc(dept.en || "DEPT")}</span>
          <div class="dept-title-row">
            <h3>${esc(dept.name)}</h3>
            <span class="dept-en">${esc(dept.en || "")}</span>
          </div>
          <p class="dept-tagline">${esc(dept.tagline || "")}</p>
          <p class="dept-desc">${esc(dept.description || "")}</p>
          ${dept.cadence ? `<p class="dept-cadence"><span>协作节奏</span>${esc(dept.cadence)}</p>` : ""}
        </div>
        <figure class="dept-photo">
          ${image ? `<img src="${esc(image)}" alt="${esc(dept.imageAlt || dept.name)}">` : `<span class="media-placeholder">${esc(dept.name)}</span>`}
          <figcaption>${esc(dept.en || "DEPT.")} / ${esc(dept.index || "")}</figcaption>
        </figure>
      </div>
      <div class="dept-detail">
        <div class="dept-deliverables">
          <h4>交付范围 / SCOPE</h4>
          <div class="chip-row">
            ${deliverables.map((item) => `<span class="chip">${esc(item)}</span>`).join("") || `<span class="chip">待补充</span>`}
          </div>
        </div>
        <div class="dept-rules">
          <h4>日常规则 / ${pad(requirements.length)}</h4>
          <ol>${requirements.map((rule) => `<li>${esc(rule)}</li>`).join("") || `<li>还没有填写日常规则。</li>`}</ol>
        </div>
      </div>
    `;

    el.deptPanel.classList.remove("is-glass-in");
    void el.deptPanel.offsetWidth;
    el.deptPanel.classList.add("is-glass-in");
    window.setTimeout(() => el.deptPanel.classList.remove("is-glass-in"), 780);
  }

  function selectDepartment(id, scroll = false) {
    if (!deptById(id)) return;
    activeDept = id;
    const index = content.departments.findIndex((dept) => dept.id === id);
    if (index >= 0) deckPosition = index;
    frostDeck();
    updateDeck();
    glassSwap(document.querySelector(".dept-layout"), renderDepartments);
    restartDeckTimer();
    if (scroll) {
      $("#requirements")?.scrollIntoView({ behavior: prefersReduced.matches ? "auto" : "smooth", block: "start" });
    }
  }

  /* ------------------------------------------------------------
     Calendar
     ------------------------------------------------------------ */

  function renderCalendar() {
    const year = calCursor.getFullYear();
    const month = calCursor.getMonth();
    el.calMonth.textContent = `${year} 年 ${month + 1} 月`;

    renderCalendarLegend();
    renderCalendarGrid();
    renderDayPanel();
    el.eventCount.textContent = `${pad(content.calendar.length)} EVENTS`;
  }

  function renderCalendarLegend() {
    const counts = {};
    content.calendar.forEach((event) => {
      counts[event.dept] = (counts[event.dept] || 0) + 1;
    });
    const buttons = [
      `<button class="legend-btn${calFilter === "all" ? " is-active" : ""}" type="button" data-cal-filter="all"><i style="--dept-color:var(--lime)"></i>全部 <span>${pad(content.calendar.length)}</span></button>`,
      ...content.departments.map((dept) => `
        <button class="legend-btn${calFilter === dept.id ? " is-active" : ""}" type="button" data-cal-filter="${esc(dept.id)}" style="--dept-color:${safeColor(dept.color)}">
          <i></i>${esc(dept.name)} <span>${pad(counts[dept.id] || 0)}</span>
        </button>
      `)
    ];
    el.calLegend.innerHTML = buttons.join("");
  }

  function renderCalendarGrid() {
    const year = calCursor.getFullYear();
    const month = calCursor.getMonth();
    const first = new Date(year, month, 1);
    const startOffset = (first.getDay() + 6) % 7;
    const gridStart = new Date(year, month, 1 - startOffset);
    const todayISO = isoDate(new Date());
    const cells = [];

    for (let index = 0; index < 42; index += 1) {
      const date = new Date(gridStart.getFullYear(), gridStart.getMonth(), gridStart.getDate() + index);
      const iso = isoDate(date);
      const dayEvents = calendarEventsFor(iso, true);
      const visible = dayEvents.slice(0, 2);
      const outside = date.getMonth() !== month;
      const classes = [
        "cal-day",
        outside ? "is-outside" : "",
        iso === selectedDate ? "is-selected" : "",
        iso === todayISO ? "is-today" : ""
      ].filter(Boolean).join(" ");
      const label = `${date.getMonth() + 1} 月 ${date.getDate()} 日，${dayEvents.length} 项安排`;

      cells.push(`
        <button class="${classes}" type="button" role="gridcell" data-cal-day="${iso}" aria-label="${esc(label)}" aria-selected="${iso === selectedDate}">
          <span class="cal-day-head">
            <span class="cal-day-num">${date.getDate()}</span>
            <span class="cal-day-add" aria-hidden="true">+</span>
          </span>
          <span class="cal-events">
            ${visible.map((event) => `
              <span class="cal-event${event.status === "已完成" ? " is-done" : ""}" style="--dept-color:${deptColor(event.dept)}">
                ${esc(event.time || "")} ${esc(event.title)}
              </span>
            `).join("")}
            ${dayEvents.length > 2 ? `<span class="cal-event-more">+ ${dayEvents.length - 2} 项</span>` : ""}
          </span>
        </button>
      `);
    }

    el.calGrid.innerHTML = cells.join("");
  }

  function calendarEventsFor(date, applyFilter = false) {
    return content.calendar
      .filter((event) => event.date === date)
      .filter((event) => !applyFilter || calFilter === "all" || event.dept === calFilter)
      .sort((a, b) => String(a.time || "").localeCompare(String(b.time || "")));
  }

  function renderDayPanel() {
    const events = calendarEventsFor(selectedDate, false);
    el.selectedDateLabel.textContent = formatLongDate(selectedDate);
    el.selectedCount.textContent = pad(events.length);

    if (!events.length) {
      el.selectedEvents.innerHTML = `
        <div class="day-empty">
          <strong>这一天还没有安排。</strong>
          留一点空白，也是一种工作计划。${editing ? " 点击下方按钮添加。" : ""}
        </div>
      `;
      return;
    }

    el.selectedEvents.innerHTML = events.map((event) => `
      <article class="event-card" style="--dept-color:${deptColor(event.dept)}">
        <div class="event-card-top">
          <span class="event-time">${esc(event.time || "ALL DAY")}</span>
          <span class="event-status">${esc(event.status || "待办")}</span>
        </div>
        <h4>${esc(event.title)}</h4>
        ${event.note ? `<p>${esc(event.note)}</p>` : ""}
        <span class="event-dept">${esc(deptName(event.dept))}</span>
        <div class="item-controls event-controls">
          <button class="control-btn" type="button" data-edit-event="${esc(event.id)}">编辑</button>
          <button class="control-btn control-btn--delete" type="button" data-delete-event="${esc(event.id)}">删除</button>
        </div>
      </article>
    `).join("");
  }

  function goToMonth(offset) {
    const next = new Date(calCursor.getFullYear(), calCursor.getMonth() + offset, 1);
    calCursor = next;
    selectedDate = isoDate(next);
    glassSwap(document.querySelector(".calendar-shell"), renderCalendar);
  }

  function goToToday() {
    const today = new Date();
    calCursor = new Date(today.getFullYear(), today.getMonth(), 1);
    selectedDate = isoDate(today);
    glassSwap(document.querySelector(".calendar-shell"), renderCalendar);
  }

  function selectDate(dateString) {
    if (!parseISO(dateString)) return;
    selectedDate = dateString;
    const date = parseISO(dateString);
    if (date.getMonth() !== calCursor.getMonth() || date.getFullYear() !== calCursor.getFullYear()) {
      calCursor = new Date(date.getFullYear(), date.getMonth(), 1);
    }
    glassSwap(document.querySelector(".day-panel"), renderCalendar);
  }

  /* ------------------------------------------------------------
     Materials
     ------------------------------------------------------------ */

  function materialYears() {
    return Array.from(new Set(content.materials.map((item) => String(item.year || "")).filter(Boolean)))
      .sort((a, b) => b.localeCompare(a));
  }

  function filteredMaterials() {
    return content.materials.filter((item) => {
      const typeMatch = materialType === "全部" || item.type === materialType;
      const yearMatch = materialYear === "全部" || String(item.year) === materialYear;
      return typeMatch && yearMatch;
    });
  }

  function renderMaterialFilters() {
    const types = ["全部", "海报", "推文", "物料"];
    if (!types.includes(materialType)) materialType = "全部";
    const years = materialYears();
    if (materialYear !== "全部" && !years.includes(materialYear)) materialYear = "全部";

    el.typeFilters.innerHTML = types.map((type) => {
      const count = type === "全部" ? content.materials.length : content.materials.filter((item) => item.type === type).length;
      return `<button class="filter-btn${materialType === type ? " is-active" : ""}" type="button" data-filter-type="${esc(type)}">${esc(type)} <span>${pad(count)}</span></button>`;
    }).join("");

    el.yearFilters.innerHTML = [
      `<button class="filter-btn${materialYear === "全部" ? " is-active" : ""}" type="button" data-filter-year="全部">全部年份</button>`,
      ...years.map((year) => `<button class="filter-btn${materialYear === year ? " is-active" : ""}" type="button" data-filter-year="${esc(year)}">${esc(year)}</button>`)
    ].join("");
  }

  function renderMaterials() {
    const items = filteredMaterials();
    el.materialCount.textContent = `${pad(items.length)} / ${pad(content.materials.length)} PIECES`;
    el.materialsEmpty.hidden = items.length !== 0;

    el.materialGrid.innerHTML = items.map((item, index) => {
      const image = safeImage(item.image);
      return `
        <article class="material-card" data-type="${esc(item.type)}" style="animation-delay:${Math.min(index * 35, 280)}ms">
          <div class="item-controls material-controls">
            <button class="control-btn" type="button" data-edit-material="${esc(item.id)}">编辑</button>
            <button class="control-btn control-btn--delete" type="button" data-delete-material="${esc(item.id)}">删除</button>
          </div>
          <button class="material-open" type="button" data-material-open="${esc(item.id)}" aria-label="预览 ${esc(item.title)}">
            <span class="material-media">
              ${image ? `<img src="${esc(image)}" alt="${esc(item.imageAlt || item.title)}" loading="lazy">` : `<span class="media-placeholder">${esc(item.type)}</span>`}
              <span class="material-type">${esc(item.type)}</span>
              <span class="material-view">预览 ↗</span>
            </span>
            <span class="material-info">
              <span>
                <h3>${esc(item.title)}</h3>
                <p>${esc(item.description || "")}</p>
              </span>
              <span class="material-year">${esc(item.year)}</span>
            </span>
          </button>
        </article>
      `;
    }).join("");
  }

  function resetMaterialFilters() {
    materialType = "全部";
    materialYear = "全部";
    glassSwap(document.querySelector("#material-grid"), () => {
      renderMaterialFilters();
      renderMaterials();
    });
  }

  /* ------------------------------------------------------------
     Inspiration
     ------------------------------------------------------------ */

  function renderInspiration() {
    el.inspirationCount.textContent = `${pad(content.inspirations.length)} NOTES`;
    el.inspirationGrid.innerHTML = content.inspirations.map((item, index) => {
      const image = safeImage(item.image);
      const contentHtml = `
        ${image ? `<span class="insp-image"><img src="${esc(image)}" alt="${esc(item.imageAlt || item.title)}" loading="lazy"><span class="insp-index">${pad(index + 1)}</span></span>` : ""}
        <span class="insp-body">
          <span class="insp-source"><span>${esc(item.source || "FIELD NOTE")}</span><span>${pad(index + 1)}</span></span>
          <h3>${esc(item.title)}</h3>
          <p>${esc(item.note || "")}</p>
        </span>
      `;
      return `
        <article class="insp-card${image ? "" : " insp-card--text"}" data-insp="${esc(item.id)}">
          <div class="item-controls insp-controls">
            <button class="control-btn" type="button" data-edit-inspiration="${esc(item.id)}">编辑</button>
            <button class="control-btn control-btn--delete" type="button" data-delete-inspiration="${esc(item.id)}">删除</button>
          </div>
          ${image
            ? `<button class="insp-open" type="button" data-insp-open="${esc(item.id)}">${contentHtml}</button>`
            : `<div class="insp-static">${contentHtml}</div>`}
        </article>
      `;
    }).join("");
  }

  /* ------------------------------------------------------------
     Brand archive
     ------------------------------------------------------------ */

  function renderBrand() {
    el.brandCount.textContent = `${pad(content.brandYears.length)} YEARS`;
    el.brandList.innerHTML = content.brandYears.map((item, index) => {
      const image = safeImage(item.image);
      const keywords = Array.isArray(item.keywords) ? item.keywords : [];
      return `
        <article class="brand-item">
          <div class="brand-year-wrap">
            <span class="brand-year">${esc(item.year)}</span>
            <span>ARCHIVE / ${pad(index + 1)}</span>
          </div>
          <button class="brand-visual" type="button" data-brand-open="${esc(item.id)}" aria-label="预览 ${esc(item.year)} 品牌视觉">
            ${image ? `<img src="${esc(image)}" alt="${esc(item.imageAlt || item.title)}">` : `<span class="media-placeholder">${esc(item.year)}</span>`}
          </button>
          <div class="brand-content">
            <p class="brand-intro">${esc(item.intro || "")}</p>
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.description || "")}</p>
            <div class="brand-keywords">${keywords.map((keyword) => `<span>${esc(keyword)}</span>`).join("")}</div>
          </div>
          <div class="item-controls brand-controls">
            <button class="control-btn" type="button" data-edit-brand="${esc(item.id)}">编辑</button>
            <button class="control-btn control-btn--delete" type="button" data-delete-brand="${esc(item.id)}">删除</button>
          </div>
        </article>
      `;
    }).join("");
  }

  /* ------------------------------------------------------------
     Lightbox
     ------------------------------------------------------------ */

  function openLightbox(items, index, mode) {
    if (!items.length) return;
    lightboxContext = { items, index, mode };
    renderLightbox();
    openDialog(el.lightbox);
  }

  function renderLightbox() {
    if (!lightboxContext) return;
    const { items, mode } = lightboxContext;
    if (!items.length) return;
    lightboxContext.index = (lightboxContext.index + items.length) % items.length;
    const item = items[lightboxContext.index];
    const image = safeImage(item.image);
    el.lightboxImg.src = image;
    el.lightboxImg.alt = item.imageAlt || item.title || "";
    el.lightboxTitle.textContent = item.title || "";
    el.lightboxDesc.textContent = item.description || item.note || "";
    el.lightboxTags.innerHTML = (Array.isArray(item.tags) ? item.tags : [])
      .map((tag) => `<span>${esc(tag)}</span>`)
      .join("");

    if (mode === "inspiration") {
      el.lightboxType.textContent = "灵感";
      el.lightboxYear.textContent = item.source || "";
    } else if (mode === "brand") {
      el.lightboxType.textContent = "品牌年鉴";
      el.lightboxYear.textContent = item.year || "";
    } else {
      el.lightboxType.textContent = item.type || "素材";
      el.lightboxYear.textContent = item.year || "";
    }

    el.lightboxCount.textContent = `${pad(lightboxContext.index + 1)} / ${pad(items.length)}`;
    const single = items.length < 2;
    el.lightboxPrev.hidden = single;
    el.lightboxNext.hidden = single;

    el.lightboxImg.classList.remove("is-frosting");
    void el.lightboxImg.offsetWidth;
    el.lightboxImg.classList.add("is-frosting");
    window.setTimeout(() => el.lightboxImg.classList.remove("is-frosting"), 560);
  }

  function stepLightbox(delta) {
    if (!lightboxContext) return;
    lightboxContext.index += delta;
    renderLightbox();
  }

  function openMaterial(id) {
    const items = filteredMaterials();
    const index = items.findIndex((item) => item.id === id);
    if (index >= 0) openLightbox(items, index, "material");
  }

  function openInspiration(id) {
    const items = content.inspirations.filter((item) => safeImage(item.image));
    const index = items.findIndex((item) => item.id === id);
    if (index >= 0) openLightbox(items, index, "inspiration");
    else {
      const item = content.inspirations.find((entry) => entry.id === id);
      if (item?.link) window.open(safeHref(item.link), "_blank", "noopener");
    }
  }

  function openBrand(id) {
    const items = content.brandYears.filter((item) => safeImage(item.image));
    const index = items.findIndex((item) => item.id === id);
    if (index >= 0) openLightbox(items, index, "brand");
  }

  /* ------------------------------------------------------------
     Editor dialog
     ------------------------------------------------------------ */

  function fieldMarkup(field, index) {
    const id = `field-${index}`;
    const value = field.value ?? "";
    const required = field.required ? " required" : "";
    const full = field.full ? " field--full" : "";
    const label = `<label for="${id}">${esc(field.label)}${field.required ? " <span>*</span>" : ""}</label>`;

    if (field.type === "textarea") {
      return `<div class="field${full}">${label}<textarea id="${id}" name="${esc(field.name)}" rows="${field.rows || 3}" placeholder="${esc(field.placeholder || "")}"${required}>${esc(value)}</textarea>${field.hint ? `<small>${esc(field.hint)}</small>` : ""}</div>`;
    }

    if (field.type === "select") {
      return `<div class="field${full}">${label}<select id="${id}" name="${esc(field.name)}"${required}>${(field.options || []).map((option) => `<option value="${esc(option.value)}"${String(option.value) === String(value) ? " selected" : ""}>${esc(option.label)}</option>`).join("")}</select>${field.hint ? `<small>${esc(field.hint)}</small>` : ""}</div>`;
    }

    if (field.type === "color") {
      return `<div class="field${full}">${label}<input id="${id}" name="${esc(field.name)}" type="color" value="${esc(value || "#d8ff63")}">${field.hint ? `<small>${esc(field.hint)}</small>` : ""}</div>`;
    }

    if (field.type === "image") {
      const preview = safeImage(value);
      return `
        <div class="field field--full">
          ${label}
          <input id="${id}" name="${esc(field.name)}" type="text" value="${esc(value)}" placeholder="${esc(field.placeholder || "assets/...")}" data-image-path>
          <div class="file-row">
            <label class="file-btn" for="${id}-file">选择本地图片</label>
            <input id="${id}-file" type="file" accept="image/*" data-image-file hidden>
            <small>发布时请把图片放进 assets/ 任意子目录，并填写相对路径。</small>
          </div>
          <div class="image-preview" data-image-preview>
            ${preview ? `<img src="${esc(preview)}" alt="">` : `<span>图片预览</span>`}
          </div>
          ${field.hint ? `<small>${esc(field.hint)}</small>` : ""}
        </div>
      `;
    }

    return `<div class="field${full}">${label}<input id="${id}" name="${esc(field.name)}" type="${field.type || "text"}" value="${esc(value)}" placeholder="${esc(field.placeholder || "")}"${required}${field.min ? ` min="${esc(field.min)}"` : ""}${field.step ? ` step="${esc(field.step)}"` : ""}>${field.hint ? `<small>${esc(field.hint)}</small>` : ""}</div>`;
  }

  function openEditor({ kicker = "EDIT", title, fields, values = {}, submit = "保存", onSubmit }) {
    el.editorKicker.textContent = kicker;
    el.editorTitle.textContent = title;
    el.editorSubmit.textContent = submit;
    currentFields = fields.map((field) => ({
      ...field,
      value: field.value ?? values[field.name] ?? ""
    }));
    el.editorFields.innerHTML = currentFields.map(fieldMarkup).join("");
    currentSubmit = onSubmit;
    bindImageFields();
    openDialog(el.editorDialog);
    setTimeout(() => {
      const first = $("input:not([type=hidden]), textarea, select", el.editorFields);
      first?.focus();
    }, 60);
  }

  function bindImageFields() {
    $$("[data-image-path]", el.editorFields).forEach((input) => {
      const field = input.closest(".field");
      const preview = $("[data-image-preview]", field);
      const file = $("[data-image-file]", field);
      if (!preview || !file) return;

      const updatePreview = () => {
        const src = safeImage(input.value.trim());
        preview.innerHTML = src ? `<img src="${esc(src)}" alt="">` : `<span>图片预览</span>`;
      };

      input.addEventListener("input", updatePreview);
      file.addEventListener("change", () => {
        const selected = file.files?.[0];
        if (!selected) return;
        if (selected.size > 1_500_000) {
          showToast("图片超过 1.5MB，建议先压缩，或把文件放进 assets/ 后填写路径");
          file.value = "";
          return;
        }
        const reader = new FileReader();
        reader.addEventListener("load", () => {
          input.value = String(reader.result || "");
          updatePreview();
          showToast("本地图片已加入草稿；正式发布请改用 assets/ 路径");
        });
        reader.readAsDataURL(selected);
      });
    });
  }

  function collectFormValues() {
    const formData = new FormData(el.editorForm);
    const values = {};
    formData.forEach((value, key) => {
      values[key] = typeof value === "string" ? value.trim() : value;
    });
    return values;
  }

  function closeEditor() {
    if (el.editorDialog.open) el.editorDialog.close();
  }

  /* ------------------------------------------------------------
     CRUD: department
     ------------------------------------------------------------ */

  function departmentFields(dept = {}) {
    return [
      { name: "name", label: "部门名称", type: "text", required: true, value: dept.name || "", placeholder: "例如：摄影" },
      { name: "en", label: "英文名称", type: "text", value: dept.en || "", placeholder: "PHOTOGRAPHY" },
      { name: "tagline", label: "一句话主张", type: "text", full: true, value: dept.tagline || "", placeholder: "先看见，再记录。" },
      { name: "cadence", label: "协作节奏", type: "text", full: true, value: dept.cadence || "", placeholder: "每周 2 次拍摄 · 48 小时内初修" },
      { name: "description", label: "部门介绍", type: "textarea", full: true, rows: 4, value: dept.description || "" },
      { name: "image", label: "部门图片", type: "image", value: dept.image || "" },
      { name: "color", label: "识别色", type: "color", value: dept.color || "#d8ff63" },
      { name: "deliverables", label: "交付范围（每行一项）", type: "textarea", full: true, rows: 3, value: (dept.deliverables || []).join("\n") },
      { name: "requirements", label: "日常规则（每行一条）", type: "textarea", full: true, rows: 6, value: (dept.requirements || []).join("\n") }
    ];
  }

  function openDepartmentEditor(id) {
    const existing = id ? deptById(id) : null;
    openEditor({
      kicker: existing ? "EDIT DEPARTMENT" : "NEW DEPARTMENT",
      title: existing ? `编辑「${existing.name}」` : "新增部门",
      fields: departmentFields(existing || {}),
      values: existing || {},
      onSubmit: (values) => {
        const dept = {
          id: existing?.id || `dept-${Date.now().toString(36)}`,
          index: existing?.index || pad(content.departments.length + 1),
          name: values.name,
          en: values.en || "DEPARTMENT",
          color: safeColor(values.color),
          tagline: values.tagline || "",
          description: values.description || "",
          cadence: values.cadence || "",
          image: values.image || "",
          imageAlt: `${values.name}部门图片`,
          deliverables: splitLines(values.deliverables),
          requirements: splitLines(values.requirements)
        };
        if (existing) {
          content.departments = content.departments.map((entry) => entry.id === existing.id ? dept : entry);
        } else {
          content.departments.push(dept);
          activeDept = dept.id;
          deckPosition = content.departments.length - 1;
        }
        saveDraft();
        closeEditor();
        glassSwap(document.querySelector(".dept-layout"), renderAll);
        showToast(existing ? "部门已更新" : "新部门已添加");
      }
    });
  }

  async function deleteDepartment(id) {
    const dept = deptById(id);
    if (!dept) return;
    const ok = await askConfirm({
      title: `删除「${dept.name}」？`,
      text: "部门内容会被移除。日历中关联的安排仍然保留，但会显示为未分组。",
      ok: "删除部门"
    });
    if (!ok) return;
    content.departments = content.departments.filter((entry) => entry.id !== id);
    if (activeDept === id) activeDept = content.departments[0]?.id || null;
    if (calFilter === id) calFilter = "all";
    deckPosition = 0;
    saveDraft(true);
    glassSwap(document.querySelector(".dept-layout"), renderAll);
    showToast("部门已删除");
  }

  /* ------------------------------------------------------------
     CRUD: event
     ------------------------------------------------------------ */

  function eventFields(event = {}) {
    return [
      { name: "date", label: "日期", type: "date", required: true, value: event.date || selectedDate },
      { name: "time", label: "时间", type: "time", value: event.time || "10:00" },
      { name: "title", label: "安排标题", type: "text", required: true, full: true, value: event.title || "", placeholder: "例如：冬季品牌片外景" },
      {
        name: "dept",
        label: "所属部门",
        type: "select",
        required: true,
        value: event.dept || content.departments[0]?.id || "",
        options: content.departments.map((dept) => ({ value: dept.id, label: dept.name }))
      },
      {
        name: "status",
        label: "状态",
        type: "select",
        value: event.status || "待办",
        options: [
          { value: "待办", label: "待办" },
          { value: "进行中", label: "进行中" },
          { value: "已完成", label: "已完成" }
        ]
      },
      { name: "note", label: "备注", type: "textarea", full: true, rows: 3, value: event.note || "" }
    ];
  }

  function openEventEditor(id, presetDate) {
    const existing = id ? content.calendar.find((event) => event.id === id) : null;
    if (!content.departments.length) {
      showToast("请先添加一个部门，再安排工作");
      return;
    }
    openEditor({
      kicker: existing ? "EDIT SCHEDULE" : "NEW SCHEDULE",
      title: existing ? "编辑安排" : "新增安排",
      fields: eventFields(existing || { date: presetDate || selectedDate }),
      values: existing || {},
      onSubmit: (values) => {
        const event = {
          id: existing?.id || `evt-${Date.now().toString(36)}`,
          date: values.date,
          time: values.time || "10:00",
          title: values.title,
          dept: values.dept,
          status: values.status || "待办",
          note: values.note || ""
        };
        if (existing) {
          content.calendar = content.calendar.map((entry) => entry.id === existing.id ? event : entry);
        } else {
          content.calendar.push(event);
        }
        selectedDate = event.date;
        const date = parseISO(event.date);
        if (date) calCursor = new Date(date.getFullYear(), date.getMonth(), 1);
        saveDraft();
        closeEditor();
        glassSwap(document.querySelector(".calendar-shell"), renderCalendar);
        showToast(existing ? "安排已更新" : "新安排已加入日历");
      }
    });
  }

  async function deleteEvent(id) {
    const event = content.calendar.find((entry) => entry.id === id);
    if (!event) return;
    const ok = await askConfirm({
      title: "删除这条安排？",
      text: `「${event.title}」将从工作日历中移除。`,
      ok: "删除安排"
    });
    if (!ok) return;
    content.calendar = content.calendar.filter((entry) => entry.id !== id);
    saveDraft(true);
    glassSwap(document.querySelector(".calendar-shell"), renderCalendar);
    showToast("安排已删除");
  }

  /* ------------------------------------------------------------
     CRUD: material
     ------------------------------------------------------------ */

  function materialFields(item = {}) {
    return [
      { name: "title", label: "素材标题", type: "text", required: true, value: item.title || "", placeholder: "例如：山海之间" },
      {
        name: "type",
        label: "类型",
        type: "select",
        value: item.type || "海报",
        options: [{ value: "海报", label: "海报" }, { value: "推文", label: "推文" }, { value: "物料", label: "物料" }]
      },
      { name: "year", label: "年份", type: "text", value: item.year || String(new Date().getFullYear()), placeholder: "2026" },
      {
        name: "dept",
        label: "所属部门",
        type: "select",
        value: item.dept || content.departments[0]?.id || "",
        options: content.departments.map((dept) => ({ value: dept.id, label: dept.name }))
      },
      { name: "image", label: "素材图片", type: "image", value: item.image || "" },
      { name: "description", label: "简介", type: "textarea", full: true, rows: 3, value: item.description || "" },
      { name: "tags", label: "标签（逗号或换行分隔）", type: "textarea", full: true, rows: 2, value: (item.tags || []).join("、") },
      { name: "link", label: "外部链接（可选）", type: "text", full: true, value: item.link || "", placeholder: "https://..." }
    ];
  }

  function openMaterialEditor(id) {
    const existing = id ? content.materials.find((item) => item.id === id) : null;
    openEditor({
      kicker: existing ? "EDIT MATERIAL" : "NEW MATERIAL",
      title: existing ? "编辑素材" : "新增素材",
      fields: materialFields(existing || {}),
      values: existing || {},
      onSubmit: (values) => {
        const item = {
          id: existing?.id || `mat-${Date.now().toString(36)}`,
          title: values.title,
          type: values.type,
          year: values.year || String(new Date().getFullYear()),
          dept: values.dept || content.departments[0]?.id || "",
          image: values.image || "",
          imageAlt: `${values.title} 素材预览`,
          description: values.description || "",
          tags: splitTags(values.tags),
          link: values.link || ""
        };
        if (existing) {
          content.materials = content.materials.map((entry) => entry.id === existing.id ? item : entry);
        } else {
          content.materials.unshift(item);
        }
        if (materialType !== "全部" && materialType !== item.type) materialType = "全部";
        if (materialYear !== "全部" && materialYear !== item.year) materialYear = "全部";
        saveDraft();
        closeEditor();
        glassSwap(document.querySelector("#material-grid"), () => {
          renderMaterialFilters();
          renderMaterials();
        });
        showToast(existing ? "素材已更新" : "素材已添加");
      }
    });
  }

  async function deleteMaterial(id) {
    const item = content.materials.find((entry) => entry.id === id);
    if (!item) return;
    const ok = await askConfirm({
      title: "删除这件素材？",
      text: `「${item.title}」会从素材精选里移除，图片文件本身不会被删除。`,
      ok: "删除素材"
    });
    if (!ok) return;
    content.materials = content.materials.filter((entry) => entry.id !== id);
    saveDraft(true);
    glassSwap(document.querySelector("#material-grid"), () => {
      renderMaterialFilters();
      renderMaterials();
    });
    showToast("素材已删除");
  }

  /* ------------------------------------------------------------
     CRUD: inspiration
     ------------------------------------------------------------ */

  function inspirationFields(item = {}) {
    return [
      { name: "title", label: "灵感标题", type: "text", required: true, full: true, value: item.title || "", placeholder: "一句话记下它" },
      { name: "source", label: "来源", type: "text", value: item.source || "", placeholder: "编辑部 / 2026" },
      { name: "image", label: "图片（可留空，生成文字卡）", type: "image", value: item.image || "" },
      { name: "note", label: "备注", type: "textarea", full: true, rows: 3, value: item.note || "" },
      { name: "link", label: "外部链接（可选）", type: "text", full: true, value: item.link || "", placeholder: "https://..." }
    ];
  }

  function openInspirationEditor(id) {
    const existing = id ? content.inspirations.find((item) => item.id === id) : null;
    openEditor({
      kicker: existing ? "EDIT FIELD NOTE" : "NEW FIELD NOTE",
      title: existing ? "编辑灵感" : "收集一条灵感",
      fields: inspirationFields(existing || {}),
      values: existing || {},
      onSubmit: (values) => {
        const item = {
          id: existing?.id || `ins-${Date.now().toString(36)}`,
          title: values.title,
          source: values.source || "FIELD NOTE",
          image: values.image || "",
          imageAlt: values.title,
          note: values.note || "",
          link: values.link || ""
        };
        if (existing) {
          content.inspirations = content.inspirations.map((entry) => entry.id === existing.id ? item : entry);
        } else {
          content.inspirations.unshift(item);
        }
        saveDraft();
        closeEditor();
        glassSwap(document.querySelector("#inspiration-grid"), renderInspiration);
        showToast(existing ? "灵感已更新" : "灵感已收进墙里");
      }
    });
  }

  async function deleteInspiration(id) {
    const item = content.inspirations.find((entry) => entry.id === id);
    if (!item) return;
    const ok = await askConfirm({
      title: "删除这条灵感？",
      text: `「${item.title}」会从灵感墙上移除。`,
      ok: "删除灵感"
    });
    if (!ok) return;
    content.inspirations = content.inspirations.filter((entry) => entry.id !== id);
    saveDraft(true);
    glassSwap(document.querySelector("#inspiration-grid"), renderInspiration);
    showToast("灵感已删除");
  }

  /* ------------------------------------------------------------
     CRUD: brand year
     ------------------------------------------------------------ */

  function brandFields(item = {}) {
    return [
      { name: "year", label: "年份", type: "text", required: true, value: item.year || String(new Date().getFullYear()) },
      { name: "title", label: "年度主题", type: "text", required: true, full: true, value: item.title || "", placeholder: "RE:WILD / 回到野性" },
      { name: "intro", label: "一句话介绍", type: "text", full: true, value: item.intro || "" },
      { name: "image", label: "年度视觉", type: "image", value: item.image || "" },
      { name: "description", label: "品牌介绍", type: "textarea", full: true, rows: 5, value: item.description || "" },
      { name: "keywords", label: "关键词（逗号或换行分隔）", type: "textarea", full: true, rows: 2, value: (item.keywords || []).join("、") }
    ];
  }

  function openBrandEditor(id) {
    const existing = id ? content.brandYears.find((item) => item.id === id) : null;
    openEditor({
      kicker: existing ? "EDIT BRAND YEAR" : "NEW BRAND YEAR",
      title: existing ? `编辑 ${existing.year} 品牌介绍` : "新增品牌年份",
      fields: brandFields(existing || {}),
      values: existing || {},
      onSubmit: (values) => {
        const item = {
          id: existing?.id || `brand-${Date.now().toString(36)}`,
          year: values.year,
          title: values.title,
          intro: values.intro || "",
          image: values.image || "",
          imageAlt: `${values.year} 品牌视觉`,
          description: values.description || "",
          keywords: splitTags(values.keywords)
        };
        if (existing) {
          content.brandYears = content.brandYears.map((entry) => entry.id === existing.id ? item : entry);
        } else {
          content.brandYears.unshift(item);
        }
        content.brandYears.sort((a, b) => String(b.year).localeCompare(String(a.year)));
        saveDraft();
        closeEditor();
        glassSwap(document.querySelector("#brand-list"), renderBrand);
        showToast(existing ? "品牌年鉴已更新" : "品牌年份已添加");
      }
    });
  }

  async function deleteBrand(id) {
    const item = content.brandYears.find((entry) => entry.id === id);
    if (!item) return;
    const ok = await askConfirm({
      title: `删除 ${item.year} 年品牌介绍？`,
      text: `「${item.title}」会从品牌年鉴中移除。`,
      ok: "删除年份"
    });
    if (!ok) return;
    content.brandYears = content.brandYears.filter((entry) => entry.id !== id);
    saveDraft(true);
    glassSwap(document.querySelector("#brand-list"), renderBrand);
    showToast("品牌年份已删除");
  }

  /* ------------------------------------------------------------
     Section copy / site settings
     ------------------------------------------------------------ */

  function openSectionEditor(key) {
    const section = content.sections[key];
    if (!section) return;
    const labels = {
      requirements: "日常要求",
      calendar: "工作日历",
      materials: "素材精选",
      inspiration: "灵感收集",
      brand: "品牌年鉴"
    };
    openEditor({
      kicker: "EDIT SECTION COPY",
      title: `编辑「${labels[key] || key}」文案`,
      fields: [
        { name: "kicker", label: "英文索引", type: "text", full: true, value: section.kicker || "" },
        { name: "title", label: "中文标题", type: "text", required: true, full: true, value: section.title || "" },
        { name: "lead", label: "引导文案", type: "textarea", full: true, rows: 4, value: section.lead || "" }
      ],
      onSubmit: (values) => {
        content.sections[key] = { ...section, kicker: values.kicker, title: values.title, lead: values.lead };
        saveDraft();
        renderSectionCopy();
        closeEditor();
        showToast("段落文案已更新");
      }
    });
  }

  function openSiteSettings() {
    const meta = content.meta;
    const footer = content.footer;
    const statsText = (meta.stats || []).map((stat) => `${stat.value} | ${stat.label}`).join("\n");
    openEditor({
      kicker: "SITE SETTINGS",
      title: "站点文案与首屏",
      fields: [
        { name: "brand", label: "品牌英文名", type: "text", value: meta.brand || "QINGSU" },
        { name: "brandCn", label: "品牌中文名", type: "text", value: meta.brandCn || "浙大青素品牌运营部" },
        { name: "heroKicker", label: "首屏眉题", type: "text", full: true, value: meta.heroKicker || "" },
        { name: "heroLine1", label: "首屏标题第一行", type: "text", full: true, value: meta.heroTitle?.[0] || "" },
        { name: "heroLine2", label: "首屏标题第二行", type: "text", full: true, value: meta.heroTitle?.[1] || "" },
        { name: "heroIntro", label: "首屏介绍", type: "textarea", full: true, rows: 4, value: meta.heroIntro || "" },
        { name: "heroImage", label: "首屏背景图", type: "image", value: meta.heroImage || "" },
        { name: "heroImageAlt", label: "背景图描述", type: "text", full: true, value: meta.heroImageAlt || "" },
        { name: "location", label: "坐标信息", type: "text", full: true, value: meta.location || "" },
        { name: "stats", label: "首屏数据（每行：数值 | 标签）", type: "textarea", full: true, rows: 4, value: statsText },
        { name: "footerEyebrow", label: "页脚眉题", type: "text", full: true, value: footer.eyebrow || "" },
        { name: "footerLine1", label: "页脚标题第一行", type: "text", full: true, value: footer.title?.[0] || "" },
        { name: "footerLine2", label: "页脚标题第二行", type: "text", full: true, value: footer.title?.[1] || "" },
        { name: "footerText", label: "页脚介绍", type: "textarea", full: true, rows: 3, value: footer.text || "" },
        { name: "email", label: "联系邮箱", type: "email", value: footer.email || "" },
        { name: "footerNote", label: "页脚说明", type: "text", full: true, value: footer.note || "" }
      ],
      onSubmit: (values) => {
        const stats = splitLines(values.stats).map((line) => {
          const [value, ...label] = line.split("|");
          return { value: (value || "").trim(), label: label.join("|").trim() };
        }).filter((stat) => stat.value || stat.label);

        content.meta = {
          ...meta,
          brand: values.brand || "QINGSU",
          brandCn: values.brandCn || "浙大青素品牌运营部",
          heroKicker: values.heroKicker || "",
          heroTitle: [values.heroLine1 || "", values.heroLine2 || ""].filter(Boolean),
          heroIntro: values.heroIntro || "",
          heroImage: values.heroImage || "",
          heroImageAlt: values.heroImageAlt || "",
          location: values.location || "",
          stats: stats.length ? stats : meta.stats
        };
        content.meta.title = `${content.meta.brand} ${content.meta.brandCn} · ${content.meta.heroTitle[1] || content.meta.heroTitle[0] || "浙大青素品牌运营部"}`;
        content.meta.description = `${content.meta.brand} ${content.meta.brandCn}：${content.meta.heroIntro || "部门内容展示与协作档案"}`;
        content.footer = {
          ...footer,
          eyebrow: values.footerEyebrow || "",
          title: [values.footerLine1 || "", values.footerLine2 || ""].filter(Boolean),
          text: values.footerText || "",
          email: values.email || footer.email,
          note: values.footerNote || ""
        };
        saveDraft();
        renderMeta();
        renderFooter();
        closeEditor();
        showToast("站点文案已更新");
      }
    });
  }

  /* ------------------------------------------------------------
     Confirm
     ------------------------------------------------------------ */

  function askConfirm({ title, text, ok = "删除" }) {
    if (!el.confirmDialog) return Promise.resolve(false);
    if (confirmResolve) {
      confirmResolve(false);
      confirmResolve = null;
    }
    el.confirmTitle.textContent = title || "确认删除？";
    el.confirmText.textContent = text || "删除后无法撤销。";
    el.confirmOk.textContent = ok;
    openDialog(el.confirmDialog);
    return new Promise((resolve) => {
      confirmResolve = resolve;
    });
  }

  function settleConfirm(value) {
    if (!confirmResolve) return;
    const resolve = confirmResolve;
    confirmResolve = null;
    if (el.confirmDialog.open) el.confirmDialog.close();
    resolve(value);
  }

  /* ------------------------------------------------------------
     Editing mode, export, import
     ------------------------------------------------------------ */

  function setEditing(next) {
    editing = Boolean(next);
    document.body.classList.toggle("editing", editing);
    el.editBar.hidden = !editing;
    el.editToggle.setAttribute("aria-pressed", String(editing));
    el.editToggle.setAttribute("aria-label", editing ? "完成编辑" : "编辑内容");
    const label = el.editToggle.querySelector("span");
    if (label) label.textContent = editing ? "完成编辑" : "编辑内容";
    if (editing) {
      closeMobileMenu();
      showToast("编辑模式已开启 · 修改会自动保存到本机");
    }
  }

  function exportContent() {
    const payload = `/*\n  浙大青素品牌运营部 · 页面导出的内容文件\n  用这个文件替换仓库里的 data/content.js，然后提交到 GitHub。\n*/\nwindow.QINGSU_CONTENT = ${JSON.stringify(content, null, 2)};\n`;
    const blob = new Blob([payload], { type: "text/javascript;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "content.js";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
    showToast("已导出 content.js · 替换 data/content.js 后提交即可");
  }

  function importContent(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      try {
        const text = String(reader.result || "");
        const start = text.indexOf("{");
        const end = text.lastIndexOf("}");
        if (start < 0 || end <= start) throw new Error("找不到内容对象");
        const parsed = JSON.parse(text.slice(start, end + 1));
        content = normalizeContent(parsed);
        activeDept = content.departments[0]?.id || null;
        deckPosition = 0;
        calFilter = "all";
        selectedDate = isoDate(new Date());
        saveDraft(true);
        renderAll();
        showToast("内容已导入，并保存为本机草稿");
      } catch (error) {
        console.error(error);
        showToast("导入失败：请选择由本站导出的 content.js 或 JSON 文件");
      }
    });
    reader.readAsText(file);
  }

  async function resetContent() {
    const ok = await askConfirm({
      title: "恢复仓库版本？",
      text: "当前浏览器里的所有修改会被清除，操作前建议先导出 content.js 备份。",
      ok: "清除草稿"
    });
    if (!ok) return;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.warn(error);
    }
    content = normalizeContent(clone(seed));
    activeDept = content.departments[0]?.id || null;
    deckPosition = 0;
    calFilter = "all";
    selectedDate = isoDate(new Date());
    calCursor = new Date(now.getFullYear(), now.getMonth(), 1);
    renderAll();
    showToast("已恢复仓库版本");
  }

  /* ------------------------------------------------------------
     Rendering all
     ------------------------------------------------------------ */

  function renderAll() {
    if (!deptById(activeDept)) activeDept = content.departments[0]?.id || null;
    if (calFilter !== "all" && !deptById(calFilter)) calFilter = "all";
    renderMeta();
    renderSectionCopy();
    renderDeck();
    renderDepartments();
    renderCalendar();
    renderMaterialFilters();
    renderMaterials();
    renderInspiration();
    renderBrand();
    renderFooter();
    startDeckTimer();
  }

  /* ------------------------------------------------------------
     UI setup
     ------------------------------------------------------------ */

  function setupSectionEditButtons() {
    const keys = ["requirements", "calendar", "materials", "inspiration", "brand"];
    keys.forEach((key) => {
      const section = document.getElementById(key);
      const tools = $(".section-tools", section);
      if (!tools) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "add-btn section-edit-btn";
      button.dataset.editSection = key;
      button.textContent = "✎ 编辑文案";
      tools.prepend(button);
    });

    const actions = $(".edit-bar-actions");
    if (actions) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "mini-btn";
      button.dataset.editAction = "settings";
      button.textContent = "站点文案";
      actions.prepend(button);
    }
  }

  function closeMobileMenu() {
    el.menuBtn.setAttribute("aria-expanded", "false");
    el.menuBtn.setAttribute("aria-label", "打开菜单");
    el.mobileMenu.classList.remove("is-open");
    el.mobileMenu.setAttribute("aria-hidden", "true");
  }

  function toggleMobileMenu() {
    const open = el.menuBtn.getAttribute("aria-expanded") !== "true";
    el.menuBtn.setAttribute("aria-expanded", String(open));
    el.menuBtn.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
    el.mobileMenu.classList.toggle("is-open", open);
    el.mobileMenu.setAttribute("aria-hidden", String(!open));
  }

  function updateHeaderState() {
    el.header.classList.toggle("is-scrolled", window.scrollY > 22);

    const ids = ["top", "requirements", "calendar", "materials", "inspiration", "brand"];
    let current = "top";
    ids.forEach((id) => {
      const section = document.getElementById(id);
      if (section && section.getBoundingClientRect().top <= 150) current = id;
    });
    $$(".nav-link").forEach((link) => {
      link.classList.toggle("is-current", link.getAttribute("href") === `#${current}`);
    });
  }

  function setupReveal() {
    const targets = $$(".section-head, .dept-layout, .calendar-shell, .filter-bar, .material-grid, .inspiration-grid, .inspiration-foot, .brand-list, .footer-top");
    if (prefersReduced.matches || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }
    targets.forEach((target, index) => {
      target.classList.add("reveal");
      target.style.transitionDelay = `${Math.min((index % 4) * 70, 210)}ms`;
    });
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    targets.forEach((target) => observer.observe(target));
  }

  function bindEvents() {
    el.editToggle.addEventListener("click", () => setEditing(!editing));

    el.menuBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      toggleMobileMenu();
    });

    $$(".mobile-link").forEach((link) => link.addEventListener("click", closeMobileMenu));

    document.addEventListener("click", (event) => {
      if (el.mobileMenu.classList.contains("is-open")
        && !el.mobileMenu.contains(event.target)
        && !el.menuBtn.contains(event.target)) {
        closeMobileMenu();
      }
    });

    window.addEventListener("scroll", updateHeaderState, { passive: true });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 960) closeMobileMenu();
      updateHeaderState();
    });

    el.deckPrev.addEventListener("click", () => stepDeck(-1));
    el.deckNext.addEventListener("click", () => stepDeck(1));

    el.heroStage.addEventListener("pointerenter", stopDeckTimer);
    el.heroStage.addEventListener("pointerleave", startDeckTimer);
    el.heroStage.addEventListener("focusin", stopDeckTimer);
    el.heroStage.addEventListener("focusout", (event) => {
      if (!el.heroStage.contains(event.relatedTarget)) startDeckTimer();
    });

    el.deck.addEventListener("pointerdown", (event) => {
      touchStart = { x: event.clientX, y: event.clientY };
    });
    el.deck.addEventListener("pointerup", (event) => {
      if (!touchStart) return;
      const dx = event.clientX - touchStart.x;
      const dy = event.clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) {
        deckWasSwiped = true;
        stepDeck(dx < 0 ? 1 : -1);
        setTimeout(() => { deckWasSwiped = false; }, 80);
      }
    });

    el.deck.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepDeck(-1);
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        stepDeck(1);
      }
    });

    el.calPrev.addEventListener("click", () => goToMonth(-1));
    el.calNext.addEventListener("click", () => goToMonth(1));
    el.calToday.addEventListener("click", goToToday);

    $("#back-top").addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReduced.matches ? "auto" : "smooth" });
    });

    el.editBar.addEventListener("click", (event) => {
      const button = event.target.closest("[data-edit-action]");
      if (!button) return;
      const action = button.dataset.editAction;
      if (action === "export") exportContent();
      if (action === "import") el.importFile.click();
      if (action === "reset") resetContent();
      if (action === "exit") setEditing(false);
      if (action === "settings") openSiteSettings();
    });

    el.importFile.addEventListener("change", () => {
      importContent(el.importFile.files?.[0]);
      el.importFile.value = "";
    });

    $$("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => {
        const dialog = button.closest("dialog");
        if (dialog?.open) dialog.close();
      });
    });

    el.confirmOk.addEventListener("click", () => settleConfirm(true));
    $("[data-confirm-cancel]").addEventListener("click", () => settleConfirm(false));
    el.confirmDialog.addEventListener("close", () => {
      if (confirmResolve) {
        const resolve = confirmResolve;
        confirmResolve = null;
        resolve(false);
      }
    });
    el.confirmDialog.addEventListener("click", (event) => {
      if (event.target === el.confirmDialog) settleConfirm(false);
    });

    el.editorForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const values = collectFormValues();
      const missing = currentFields.find((field) => field.required && !String(values[field.name] || "").trim());
      if (missing) {
        const input = el.editorFields.querySelector(`[name="${missing.name}"]`);
        input?.closest(".field")?.classList.add("is-invalid");
        input?.focus();
        showToast(`请填写「${missing.label}」`);
        return;
      }
      if (typeof currentSubmit !== "function") return;
      const result = currentSubmit(values);
      if (result !== false && el.editorDialog.open) closeEditor();
    });

    el.editorFields.addEventListener("input", (event) => {
      const field = event.target.closest(".field");
      if (field) field.classList.remove("is-invalid");
    });

    el.editorDialog.addEventListener("click", (event) => {
      if (event.target === el.editorDialog) closeEditor();
    });

    el.editorDialog.addEventListener("close", () => {
      currentSubmit = null;
      currentFields = [];
    });

    el.lightboxClose.addEventListener("click", () => el.lightbox.close());
    el.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
    el.lightboxNext.addEventListener("click", () => stepLightbox(1));
    el.lightbox.addEventListener("click", (event) => {
      if (event.target === el.lightbox) el.lightbox.close();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (el.mobileMenu.classList.contains("is-open")) closeMobileMenu();
      }
      if (el.lightbox.open) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepLightbox(-1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepLightbox(1);
        }
      }
    });

    document.addEventListener("click", handleDelegatedClick);
    document.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = event.target.closest("[data-dept-card]");
      if (card && event.target === card) {
        event.preventDefault();
        card.click();
      }
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopDeckTimer();
      else startDeckTimer();
    });
  }

  function handleDelegatedClick(event) {
    const target = event.target;

    const deptCard = target.closest("[data-dept-card]");
    if (deptCard && !deckWasSwiped) {
      selectDepartment(deptCard.dataset.deptCard, true);
      return;
    }

    const deptTab = target.closest("[data-dept-tab]");
    if (deptTab) {
      selectDepartment(deptTab.dataset.deptTab, false);
      return;
    }

    const add = target.closest("[data-add]");
    if (add) {
      const type = add.dataset.add;
      if (type === "department") openDepartmentEditor();
      if (type === "event") {
        const day = target.closest("[data-cal-day]");
        openEventEditor(null, day?.dataset.calDay || selectedDate);
      }
      if (type === "material") openMaterialEditor();
      if (type === "inspiration") openInspirationEditor();
      if (type === "brand") openBrandEditor();
      return;
    }

    const editDept = target.closest("[data-edit-dept]");
    if (editDept) {
      openDepartmentEditor(editDept.dataset.editDept);
      return;
    }
    const deleteDept = target.closest("[data-delete-dept]");
    if (deleteDept) {
      deleteDepartment(deleteDept.dataset.deleteDept);
      return;
    }

    const editEvent = target.closest("[data-edit-event]");
    if (editEvent) {
      openEventEditor(editEvent.dataset.editEvent);
      return;
    }
    const deleteEventButton = target.closest("[data-delete-event]");
    if (deleteEventButton) {
      deleteEvent(deleteEventButton.dataset.deleteEvent);
      return;
    }

    const editMaterial = target.closest("[data-edit-material]");
    if (editMaterial) {
      openMaterialEditor(editMaterial.dataset.editMaterial);
      return;
    }
    const deleteMaterialButton = target.closest("[data-delete-material]");
    if (deleteMaterialButton) {
      deleteMaterial(deleteMaterialButton.dataset.deleteMaterial);
      return;
    }
    const materialOpen = target.closest("[data-material-open]");
    if (materialOpen) {
      openMaterial(materialOpen.dataset.materialOpen);
      return;
    }

    const editInspiration = target.closest("[data-edit-inspiration]");
    if (editInspiration) {
      openInspirationEditor(editInspiration.dataset.editInspiration);
      return;
    }
    const deleteInspirationButton = target.closest("[data-delete-inspiration]");
    if (deleteInspirationButton) {
      deleteInspiration(deleteInspirationButton.dataset.deleteInspiration);
      return;
    }
    const inspirationOpen = target.closest("[data-insp-open]");
    if (inspirationOpen) {
      openInspiration(inspirationOpen.dataset.inspOpen);
      return;
    }

    const editBrand = target.closest("[data-edit-brand]");
    if (editBrand) {
      openBrandEditor(editBrand.dataset.editBrand);
      return;
    }
    const deleteBrandButton = target.closest("[data-delete-brand]");
    if (deleteBrandButton) {
      deleteBrand(deleteBrandButton.dataset.deleteBrand);
      return;
    }
    const brandOpen = target.closest("[data-brand-open]");
    if (brandOpen) {
      openBrand(brandOpen.dataset.brandOpen);
      return;
    }

    const filterType = target.closest("[data-filter-type]");
    if (filterType) {
      materialType = filterType.dataset.filterType;
      glassSwap(document.querySelector("#material-grid"), () => {
        renderMaterialFilters();
        renderMaterials();
      });
      return;
    }
    const filterYear = target.closest("[data-filter-year]");
    if (filterYear) {
      materialYear = filterYear.dataset.filterYear;
      glassSwap(document.querySelector("#material-grid"), () => {
        renderMaterialFilters();
        renderMaterials();
      });
      return;
    }
    if (target.closest("[data-reset-material-filter]")) {
      resetMaterialFilters();
      return;
    }

    const calLegend = target.closest("[data-cal-filter]");
    if (calLegend) {
      calFilter = calLegend.dataset.calFilter;
      glassSwap(document.querySelector(".calendar-main"), () => {
        renderCalendarLegend();
        renderCalendarGrid();
      });
      return;
    }

    const calDay = target.closest("[data-cal-day]");
    if (calDay) {
      if (editing && target.closest(".cal-day-add")) {
        openEventEditor(null, calDay.dataset.calDay);
        return;
      }
      selectDate(calDay.dataset.calDay);
      return;
    }

    const sectionEdit = target.closest("[data-edit-section]");
    if (sectionEdit) {
      openSectionEditor(sectionEdit.dataset.editSection);
      return;
    }
  }

  /* ------------------------------------------------------------
     Boot
     ------------------------------------------------------------ */

  function init() {
    now = new Date();
    calCursor = new Date(now.getFullYear(), now.getMonth(), 1);
    selectedDate = isoDate(now);
    setupSectionEditButtons();
    renderAll();
    bindEvents();
    setupReveal();
    updateHeaderState();
    if (hasDraft()) {
      setTimeout(() => showToast("已载入本机草稿 · 打开编辑模式可继续修改"), 900);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
