/* ==========================================================================
   QINGSU BRAND OPERATIONS — CALENDAR PAGE
   Read-only month calendar with department filters and a day agenda panel.
   Data lives in data/content.js → calendar[].
   ========================================================================== */

(() => {
  "use strict";

  const { data, url, esc, icons, pad } = window.QINGSU;
  const hero = document.getElementById("page-hero");
  const content = document.getElementById("page-content");
  if (!hero || !content) return;

  const section = data.sections.calendar;
  const today = new Date();
  let cursor = new Date(today.getFullYear(), today.getMonth(), 1);
  let selected;
  let filter = "all";

  const iso = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const parse = (value) => {
    const match = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})$/);
    return match ? new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])) : null;
  };
  const eventsFor = (date, applyFilter = false) =>
    (data.calendar || [])
      .filter((event) => event.date === date)
      .filter((event) => !applyFilter || filter === "all" || event.dept === filter)
      .sort((a, b) => String(a.time || "").localeCompare(String(b.time || "")));
  const deptName = (id) => data.departments.find((department) => department.id === id)?.name || "未分组";
  const deptColor = (id) => data.departments.find((department) => department.id === id)?.color || "#d8ff63";
  const formatDay = (value) => {
    const date = parse(value);
    if (!date) return value;
    return `${date.getMonth() + 1} 月 ${date.getDate()} 日 · 周${["日", "一", "二", "三", "四", "五", "六"][date.getDay()]}`;
  };

  selected = iso(today);

  hero.innerHTML = `
    <section class="page-hero" id="top">
      <div class="container page-hero-inner">
        <nav class="breadcrumb"><a href="${esc(url("index.html"))}">首页</a><span>/</span><strong>工作日历</strong></nav>
        <p class="eyebrow">${esc(section.kicker)}</p>
        <h1>${esc(section.title)}</h1>
        <p class="lead">${esc(section.lead)}</p>
        <div class="page-hero-meta"><span><strong>${String(data.calendar.length).padStart(2, "0")}</strong> 条安排</span><span><strong>${data.departments.length}</strong> 个小组</span><span>按月份与小组筛选</span></div>
      </div>
    </section>
  `;

  window.QINGSU.site.renderToc(
    [
      { id: "calendar-board", index: "01", label: "月历" },
      { id: "calendar-usage", index: "02", label: "使用说明" },
    ],
    { backHref: "index.html", backLabel: "返回首页" }
  );

  content.innerHTML = `
    <section class="content-section" id="calendar-board">
      <div class="content-section-head">
        <div><span class="section-index">01 / MONTH VIEW</span><h2>月历</h2></div>
        <p>点击日期查看当天安排。筛选器只影响月历中的部门标记。</p>
      </div>
      <div class="calendar-layout">
        <div class="calendar-main">
          <div class="calendar-toolbar">
            <div><span class="calendar-kicker">FIELD SCHEDULE</span><h2 id="calendar-month">${cursor.getFullYear()} 年 ${cursor.getMonth() + 1} 月</h2></div>
            <div class="calendar-nav">
              <button class="calendar-btn editor-only" type="button" data-new-event>+ 安排</button>
              <button class="calendar-btn" type="button" data-calendar-prev aria-label="上个月">${icons.prev}</button>
              <button class="calendar-btn" type="button" data-calendar-today>今天</button>
              <button class="calendar-btn" type="button" data-calendar-next aria-label="下个月">${icons.next}</button>
            </div>
          </div>
          <div class="calendar-legend" id="calendar-legend"></div>
          <div class="calendar-weekdays" aria-hidden="true"><span>一</span><span>二</span><span>三</span><span>四</span><span>五</span><span>六</span><span>日</span></div>
          <div class="calendar-grid" id="calendar-grid" role="grid" aria-label="青素工作日历"></div>
          <div class="calendar-foot">
            <span><i class="status-dot status-dot--todo"></i>待办</span>
            <span><i class="status-dot status-dot--doing"></i>进行中</span>
            <span><i class="status-dot status-dot--done"></i>已完成</span>
          </div>
        </div>
        <aside class="calendar-day-panel" aria-label="当天安排">
          <div class="calendar-day-heading">
            <div><span>DAY NOTES</span><h3 id="calendar-selected">${formatDay(selected)}</h3></div>
            <span class="calendar-count" id="calendar-count">00</span>
          </div>
          <div class="calendar-day-events" id="calendar-day-events"></div>
          <p class="calendar-quote">日历不是用来填满的，是用来决定什么值得发生。</p>
        </aside>
      </div>
    </section>

    <section class="content-section" id="calendar-usage">
      <div class="content-section-head">
        <div><span class="section-index">02 / HOW TO READ</span><h2>使用说明</h2></div>
        <p>所有日期与安排来自内容数据。需要增删时，修改 data/content.js 中的 calendar 数组。</p>
      </div>
      <div class="requirement-rule-list">
        <li>每条安排包含 date、time、title、dept、status 与 note。</li>
        <li>dept 对应部门 id：photography / social / poster / inside。</li>
        <li>status 支持：待办、进行中、已完成。</li>
        <li>月份会自动计算，不需要手动生成日期格。</li>
      </div>
    </section>
  `;

  const monthLabel = document.getElementById("calendar-month");
  const grid = document.getElementById("calendar-grid");
  const legend = document.getElementById("calendar-legend");
  const selectedLabel = document.getElementById("calendar-selected");
  const selectedCount = document.getElementById("calendar-count");
  const dayEvents = document.getElementById("calendar-day-events");

  const renderLegend = () => {
    const counts = {};
    data.calendar.forEach((event) => { counts[event.dept] = (counts[event.dept] || 0) + 1; });
    legend.innerHTML = `
      <button class="legend-btn${filter === "all" ? " is-active" : ""}" type="button" data-calendar-filter="all"><i style="--dept-color:var(--lime)"></i>全部 <span>${pad(data.calendar.length)}</span></button>
      ${data.departments.map((department) => `
        <button class="legend-btn${filter === department.id ? " is-active" : ""}" type="button" data-calendar-filter="${esc(department.id)}" style="--dept-color:${esc(department.color)}"><i></i>${esc(department.name)} <span>${pad(counts[department.id] || 0)}</span></button>
      `).join("")}
    `;
  };

  const renderGrid = () => {
    const year = cursor.getFullYear();
    const month = cursor.getMonth();
    const first = new Date(year, month, 1);
    const offset = (first.getDay() + 6) % 7;
    const start = new Date(year, month, 1 - offset);
    const todayISO = iso(new Date());
    const cells = [];

    for (let index = 0; index < 42; index += 1) {
      const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + index);
      const dateISO = iso(date);
      const dayEvents = eventsFor(dateISO, true);
      const visible = dayEvents.slice(0, 2);
      const outside = date.getMonth() !== month;
      const classes = [
        "calendar-day",
        outside ? "is-outside" : "",
        dateISO === selected ? "is-selected" : "",
        dateISO === todayISO ? "is-today" : "",
      ].filter(Boolean).join(" ");

      cells.push(`
        <button class="${classes}" type="button" role="gridcell" data-calendar-day="${dateISO}" aria-label="${date.getMonth() + 1} 月 ${date.getDate()} 日，${dayEvents.length} 项安排" aria-selected="${dateISO === selected}">
          <span class="calendar-day-head"><span class="calendar-day-num">${date.getDate()}</span></span>
          <span class="calendar-events">
            ${visible.map((event) => `
              <span class="calendar-event${event.status === "已完成" ? " is-done" : ""}" style="--dept-color:${esc(deptColor(event.dept))}">${esc(event.time || "")} ${esc(event.title)}</span>
            `).join("")}
            ${dayEvents.length > 2 ? `<span class="calendar-more">+ ${dayEvents.length - 2} 项</span>` : ""}
          </span>
        </button>
      `);
    }
    grid.innerHTML = cells.join("");
  };

  const renderDay = () => {
    const events = eventsFor(selected, false);
    selectedLabel.textContent = formatDay(selected);
    selectedLabel.dataset.date = selected;
    selectedCount.textContent = pad(events.length);
    if (!events.length) {
      dayEvents.innerHTML = `<div class="calendar-empty">这一天还没有安排。<br>留一点空白，也是一种工作计划。<div class="editor-only" style="margin-top:12px"><button class="btn btn--ghost btn--small" type="button" data-new-event>+ 新增安排</button></div></div>`;
      return;
    }
    dayEvents.innerHTML = events.map((event) => `
      <article class="calendar-event-card" style="--dept-color:${esc(deptColor(event.dept))}">
        <div class="calendar-event-card-top">
          <span class="calendar-event-time">${esc(event.time || "ALL DAY")}</span>
          <span class="calendar-event-status">${esc(event.status || "待办")}</span>
        </div>
        <h4>${esc(event.title)}</h4>
        ${event.note ? `<p>${esc(event.note)}</p>` : ""}
        <span class="calendar-event-dept">${esc(deptName(event.dept))}</span>
        <button class="calendar-event-edit editor-only" type="button" data-edit-event="${esc(event.id)}">编辑</button>
      </article>
    `).join("");
  };

  const renderAll = () => {
    monthLabel.textContent = `${cursor.getFullYear()} 年 ${cursor.getMonth() + 1} 月`;
    renderLegend();
    renderGrid();
    renderDay();
  };

  content.addEventListener("click", (event) => {
    const day = event.target.closest("[data-calendar-day]");
    const filterButton = event.target.closest("[data-calendar-filter]");
    if (day) {
      selected = day.dataset.calendarDay;
      const date = parse(selected);
      if (date && (date.getMonth() !== cursor.getMonth() || date.getFullYear() !== cursor.getFullYear())) {
        cursor = new Date(date.getFullYear(), date.getMonth(), 1);
      }
      renderAll();
      return;
    }
    if (filterButton) {
      filter = filterButton.dataset.calendarFilter;
      renderAll();
      return;
    }
    if (event.target.closest("[data-calendar-prev]")) {
      cursor = new Date(cursor.getFullYear(), cursor.getMonth() - 1, 1);
      selected = iso(cursor);
      renderAll();
      return;
    }
    if (event.target.closest("[data-calendar-next]")) {
      cursor = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 1);
      selected = iso(cursor);
      renderAll();
      return;
    }
    if (event.target.closest("[data-calendar-today]")) {
      const current = new Date();
      cursor = new Date(current.getFullYear(), current.getMonth(), 1);
      selected = iso(current);
      renderAll();
    }
  });

  document.title = `${section.title} · ${data.meta.brandCn}`;
  renderAll();
  window.QINGSU.initReveal();

  window.QINGSU.refreshCalendar = (date) => {
    if (date) {
      selected = date;
      const parsed = parse(date);
      if (parsed) cursor = new Date(parsed.getFullYear(), parsed.getMonth(), 1);
    }
    renderAll();
  };
})();
