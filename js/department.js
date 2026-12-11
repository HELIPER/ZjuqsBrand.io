/* ==========================================================================
   QINGSU BRAND OPERATIONS — DEPARTMENT PAGE
   Reads body[data-department], then renders:
   hero → archive files → requirements → members → overlapping book pages.
   ========================================================================== */

(() => {
  "use strict";

  const { data, pageId, url, asset, esc, departmentById, icons } = window.QINGSU;
  const department = departmentById(pageId);
  if (!department) {
    console.error(`Unknown department: ${pageId}`);
    return;
  }

  const hero = document.getElementById("page-hero");
  const toc = document.getElementById("page-toc");
  const content = document.getElementById("page-content");
  if (!hero || !content) return;

  document.title = `${department.name}组 · 部门工作要求 · ${data.meta.brandCn}`;
  document.documentElement.style.setProperty("--dept-color", department.color);

  hero.innerHTML = `
    <section class="dept-hero" id="top" style="--dept-color:${esc(department.color)}" aria-label="${esc(department.name)}部门">
      <div class="dept-hero-bg" style="background-image:url('${esc(asset(department.image))}')" role="img" aria-label="${esc(department.imageAlt || department.name)}"></div>
      <div class="container dept-hero-inner">
        <nav class="breadcrumb" aria-label="面包屑">
          <a href="${esc(url("index.html"))}">首页</a><span>/</span><span>部门工作要求</span><span>/</span><strong>${esc(department.name)}</strong>
        </nav>
        <div class="dept-hero-grid">
          <div>
            <p class="eyebrow">${esc(department.index)} / ${esc(department.en)}</p>
            <h1>${esc(department.name)} <em>${esc(department.en)}</em></h1>
            <p class="dept-hero-tagline">${esc(department.tagline)}</p>
            <p class="dept-hero-desc">${esc(department.description)}</p>
          </div>
          <aside class="dept-hero-side" aria-label="部门数据">
            <span class="dept-hero-side-label">DEPT. SNAPSHOT</span>
            <div class="dept-hero-side-list">
              ${(department.stats || []).map((stat) => `
                <div class="dept-hero-stat"><strong>${esc(stat.value)}</strong><span>${esc(stat.label)}</span></div>
              `).join("")}
            </div>
            <div class="editor-only department-edit-bar">
              <button class="btn btn--ghost btn--small" type="button" data-edit-department="${esc(department.id)}">编辑部门内容</button>
            </div>
          </aside>
        </div>
      </div>
    </section>
  `;

  const tocItems = [
    { id: "dept-files", index: "01", label: "往期文件" },
    { id: "dept-requirements", index: "02", label: "日常要求" },
    { id: "dept-members", index: "03", label: "部门成员" },
    { id: "dept-gallery", index: "04", label: "照片书页" },
  ];
  window.QINGSU.site.renderToc(tocItems, { backHref: "index.html", backLabel: "返回首页" });

  const requirements = (department.requirements || []).map((rule) => `
    <li class="requirement-item"><p>${esc(rule)}</p></li>
  `).join("");

  const members = (department.members || []).map((member) => `
    <article class="member-card">
      <span class="member-avatar">${esc((member.name || "?").slice(0, 1))}</span>
      <h3>${esc(member.name)}</h3>
      <p class="member-role">${esc(member.role || "")}</p>
      <p class="member-bio">${esc(member.bio || "")}</p>
      <div class="member-contact">
        ${member.email ? `<a href="mailto:${esc(member.email)}">${esc(member.email)}</a>` : ""}
        ${member.wechat ? `<span>微信 / ${esc(member.wechat)}</span>` : ""}
      </div>
    </article>
  `).join("");

  const gallery = department.gallery || [];
  const galleryMarkup = gallery.map((image, index) => `
    <figure class="book-page" data-book-page="${index}" style="--offset:${index}">
      <img src="${esc(asset(image.src))}" alt="${esc(image.alt || "")}" loading="lazy">
      <figcaption>${esc(image.caption || "")}</figcaption>
    </figure>
  `).join("");

  content.innerHTML = `
    <section class="content-section" id="dept-files">
      <div class="content-section-head">
        <div>
          <span class="section-index">01 / ARCHIVE</span>
          <h2>往期文件</h2>
          <button class="btn btn--ghost btn--small editor-only section-edit" type="button" data-edit-department="${esc(department.id)}">上传 / 编辑文件</button>
        </div>
        <p>PDF 可直接预览；Word / Excel / PPT 会保留文件信息并提供下载。</p>
      </div>
      <div class="archive-panel">
        <div class="archive-panel-head">
          <h3>${esc(department.name)}归档</h3>
          <span>${String(department.files?.length || 0).padStart(2, "0")} FILES</span>
        </div>
        <p class="archive-note">文件按年份与类别整理。点击“预览”查看 PDF，或下载后在本地打开 Office 文件。</p>
        ${window.QINGSU.files.renderList(department.files || [])}
      </div>
    </section>

    <section class="content-section" id="dept-requirements">
      <div class="content-section-head">
        <div>
          <span class="section-index">02 / PRACTICE</span>
          <h2>日常工作要求</h2>
          <button class="btn btn--ghost btn--small editor-only section-edit" type="button" data-edit-department="${esc(department.id)}">编辑要求</button>
        </div>
        <p>${esc(department.cadence || "")}</p>
      </div>
      <div class="requirements-layout">
        <aside class="requirement-aside">
          <div class="requirement-cadence">
            <span>协作节奏 / CADENCE</span>
            <strong>${esc(department.cadence || "待补充")}</strong>
          </div>
          <div class="requirement-deliverables">
            ${(department.deliverables || []).map((item) => `<span class="chip">${esc(item)}</span>`).join("")}
          </div>
        </aside>
        <ol class="requirement-list">${requirements}</ol>
      </div>
    </section>

    <section class="content-section" id="dept-members">
      <div class="content-section-head">
        <div>
          <span class="section-index">03 / PEOPLE</span>
          <h2>部门成员</h2>
          <button class="btn btn--ghost btn--small editor-only section-edit" type="button" data-edit-department="${esc(department.id)}">编辑成员</button>
        </div>
        <p>联系方式为部门内部协作入口。正式发布前，请替换成实际负责人信息。</p>
      </div>
      <div class="member-grid">${members}</div>
    </section>

    <section class="content-section" id="dept-gallery">
      <div class="content-section-head">
        <div>
          <span class="section-index">04 / PHOTO BOOK</span>
          <h2>现场书页</h2>
        </div>
        <p>重叠的书页会缓慢流动。点击书页、左右按钮，或停留在图片上查看当前页面。</p>
      </div>
      <div class="book-section" style="--dept-color:${esc(department.color)}">
        <div class="book-layout">
          <div class="book-stage">
            <div class="book-stack" id="book-stack" aria-roledescription="照片书页轮播" aria-label="${esc(department.name)}现场照片">
              ${galleryMarkup || `<div class="empty-state">还没有照片书页。</div>`}
            </div>
          </div>
          <div class="book-copy">
            <span class="book-number"><strong id="book-index">01</strong> / ${String(gallery.length).padStart(2, "0")}</span>
            <div class="book-caption">
              <h3 id="book-caption-title">${esc(gallery[0]?.caption || "部门现场")}</h3>
              <p id="book-caption-text">${esc(department.tagline)}</p>
            </div>
            <div class="book-controls">
              <button class="book-btn" type="button" data-book-prev aria-label="上一页">${icons.prev}</button>
              <button class="book-btn" type="button" data-book-next aria-label="下一页">${icons.next}</button>
              <div class="book-progress" id="book-progress" aria-hidden="true">
                ${gallery.map((_, index) => `<span${index === 0 ? ' class="is-active"' : ""}></span>`).join("")}
              </div>
            </div>
            <p class="book-hint">BOOK PAGES / AUTO FLOW</p>
          </div>
        </div>
      </div>
    </section>
  `;

  window.QINGSU.initReveal();

  /* ------------------------------------------------------------------------
     Overlapping book page flow
     ------------------------------------------------------------------------ */

  const stack = document.getElementById("book-stack");
  const pages = [...(stack?.querySelectorAll("[data-book-page]") || [])];
  if (!stack || !pages.length) return;

  const total = pages.length;
  const captionTitle = document.getElementById("book-caption-title");
  const captionText = document.getElementById("book-caption-text");
  const indexLabel = document.getElementById("book-index");
  const progress = [...(document.getElementById("book-progress")?.children || [])];
  let current = 0;
  let timer = null;

  const updateBook = () => {
    pages.forEach((page, index) => {
      let offset = index - current;
      if (offset < 0) offset += total;
      page.style.setProperty("--offset", offset);
      page.dataset.offset = String(offset);
      page.classList.toggle("is-front", offset === 0);
      page.setAttribute("aria-hidden", offset === 0 ? "false" : "true");
      page.tabIndex = offset === 0 ? 0 : -1;
    });
    const image = gallery[current];
    if (captionTitle) captionTitle.textContent = image?.caption || "部门现场";
    if (captionText) captionText.textContent = image?.alt || department.tagline;
    if (indexLabel) indexLabel.textContent = String(current + 1).padStart(2, "0");
    progress.forEach((bar, index) => bar.classList.toggle("is-active", index === current));
  };

  const go = (delta) => {
    current = (current + delta + total) % total;
    updateBook();
  };

  const startTimer = () => {
    clearInterval(timer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    timer = setInterval(() => go(1), 4600);
  };

  document.querySelector("[data-book-prev]")?.addEventListener("click", () => {
    go(-1);
    startTimer();
  });
  document.querySelector("[data-book-next]")?.addEventListener("click", () => {
    go(1);
    startTimer();
  });

  pages.forEach((page, index) => {
    page.addEventListener("click", () => {
      if (index === current) go(1);
      else {
        current = index;
        updateBook();
      }
      startTimer();
    });
  });

  stack.addEventListener("pointerenter", () => clearInterval(timer));
  stack.addEventListener("pointerleave", startTimer);
  stack.addEventListener("focusin", () => clearInterval(timer));
  stack.addEventListener("focusout", (event) => {
    if (!stack.contains(event.relatedTarget)) startTimer();
  });

  updateBook();
  startTimer();
})();
