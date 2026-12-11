/* ==========================================================================
   QINGSU BRAND OPERATIONS — MATERIALS PAGES
   One module handles three page types:
   - materials/index.html: category overview + all years
   - materials/posters.html etc.: one category, grouped by year
   - material.html?id=...: single material, author and author files
   ========================================================================== */

(() => {
  "use strict";

  const {
    data,
    page,
    pageId,
    url,
    asset,
    esc,
    pad,
    materialById,
    categoryByType,
    sortByYear,
    uniqueYears,
    paragraphs,
    icons,
  } = window.QINGSU;

  const hero = document.getElementById("page-hero");
  const content = document.getElementById("page-content");
  const toc = document.getElementById("page-toc");
  if (!content) return;

  const category = page === "material-category" ? categoryByType(pageId) : null;

  const materialCard = (material) => `
    <article class="material-card reveal-target">
      <a class="material-card-link" href="${esc(url("material.html"))}?id=${encodeURIComponent(material.id)}">
        <span class="material-cover">
          <img src="${esc(asset(material.image))}" alt="${esc(material.imageAlt || material.title)}" loading="lazy">
          <span class="material-type-badge">${esc(material.type)}</span>
          <span class="material-cover-arrow">${icons.arrowUpRight}</span>
        </span>
        <span class="material-card-info">
          <span>
            <h3>${esc(material.title)}</h3>
            <p>${esc(material.description || "")}</p>
          </span>
          <span class="material-card-year">${esc(material.year)}</span>
        </span>
      </a>
      <button class="edit-chip editor-only" type="button" data-edit-material="${esc(material.id)}">编辑</button>
    </article>
  `;

  const yearGroups = (items, options = {}) => {
    const sorted = sortByYear(items);
    const years = uniqueYears(sorted);
    return years.map((year) => {
      const yearItems = sorted.filter((item) => String(item.year) === year);
      return `
        <section class="material-year" id="year-${esc(year)}">
          <div class="material-year-head">
            <div class="material-year-title">
              <strong>${esc(year)}</strong>
              <span>${String(yearItems.length).padStart(2, "0")} PIECES</span>
            </div>
            <p>${esc(options.note || `青素在 ${year} 年留下的${options.type || "素材"}。点击任意作品查看作者、说明与作者文件。`)}</p>
          </div>
          <div class="material-grid">${yearItems.map(materialCard).join("")}</div>
        </section>
      `;
    }).join("");
  };

  const categoryCards = () => `
    <div class="material-category-grid">
      ${data.materialCategories.map((item) => {
        const items = item.type ? data.materials.filter((material) => material.type === item.type) : data.materials;
        return `
          <a class="material-category-card reveal-target" href="${esc(url(item.href))}">
            <div class="material-category-copy">
              <div><strong>${esc(item.en)}</strong><h2>${esc(item.name)}</h2><p>${esc(item.description)}</p></div>
              <strong>${String(items.length).padStart(2, "0")} PIECES</strong>
            </div>
            <span class="material-category-image"><img src="${esc(asset(item.image))}" alt="${esc(item.name)}" loading="lazy"></span>
          </a>
        `;
      }).join("")}
    </div>
  `;

  /* ------------------------------------------------------------------------
     1. Hub page
     ------------------------------------------------------------------------ */

  const renderHub = () => {
    document.title = `素材积累 · ${data.meta.brandCn}`;
    hero.innerHTML = `
      <section class="page-hero" id="top">
        <div class="container page-hero-inner">
          <nav class="breadcrumb"><a href="${esc(url("index.html"))}">首页</a><span>/</span><strong>素材积累</strong></nav>
          <p class="eyebrow">03 / SELECTED WORK</p>
          <h1>历年素材，<em>按年份重新打开。</em></h1>
          <p class="lead">海报、推文与物料。先选择分类，再沿着年份往回看。每件作品都有独立的作者、说明与作者文件。</p>
          <div class="page-hero-meta"><span><strong>${String(data.materials.length).padStart(2, "0")}</strong> 件素材</span><span><strong>${uniqueYears(data.materials).length}</strong> 个年份</span><span><strong>${data.materialCategories.length - 1}</strong> 个分类</span></div>
          <div class="editor-only hero-editor"><button class="btn btn--ghost btn--small" type="button" data-new-material>+ 新增素材</button></div>
        </div>
      </section>
    `;

    const years = uniqueYears(data.materials);
    window.QINGSU.site.renderToc(
      [
        { id: "material-categories", index: "01", label: "分类" },
        { id: "learning-entry", index: "02", label: "学习资料" },
        ...years.map((year, index) => ({ id: `year-${year}`, index: pad(index + 3), label: year })),
      ],
      { backHref: "index.html", backLabel: "返回首页" }
    );

    content.innerHTML = `
      <section class="content-section" id="material-categories">
        <div class="content-section-head">
          <div><span class="section-index">01 / CATEGORIES</span><h2>按类型进入</h2></div>
          <p>每一类素材都有独立的年份页，方便按项目、年份或作者查找。</p>
        </div>
        ${categoryCards()}
        <a class="learning-entry reveal-target" id="learning-entry" href="${esc(url("materials/learning.html"))}">
          <span class="learning-entry-copy">
            <span class="section-index">02 / LEARNING ARCHIVE</span>
            <h3>学习资料</h3>
            <p>品牌规范、执行手册、协作手册与归档索引。把做过的事整理成可以再次使用的方法。</p>
          </span>
          <span class="learning-entry-count">${String(data.learning?.resources?.length || 0).padStart(2, "0")} FILES <em>→</em></span>
        </a>
        <div class="year-overview">
          ${years.map((year) => `
            <a href="#year-${esc(year)}"><strong>${esc(year)}</strong><span>${String(data.materials.filter((m) => String(m.year) === year).length).padStart(2, "0")} 件素材</span></a>
          `).join("")}
        </div>
      </section>
      ${yearGroups(data.materials, { note: "全部青素素材，按年份归档。" })}
    `;
  };

  /* ------------------------------------------------------------------------
     2. Category page
     ------------------------------------------------------------------------ */

  const renderCategory = () => {
    if (!category) {
      content.innerHTML = `<div class="empty-state">未找到这个素材分类。</div>`;
      return;
    }
    const items = data.materials.filter((material) => material.type === category.type);
    document.title = `${category.name}素材 · ${data.meta.brandCn}`;
    hero.innerHTML = `
      <section class="page-hero" id="top">
        <div class="container page-hero-inner">
          <nav class="breadcrumb"><a href="${esc(url("index.html"))}">首页</a><span>/</span><a href="${esc(url("materials/index.html"))}">素材积累</a><span>/</span><strong>${esc(category.name)}</strong></nav>
          <p class="eyebrow">ARCHIVE / ${esc(category.en)}</p>
          <h1>${esc(category.name)}，<em>按年份归档。</em></h1>
          <p class="lead">${esc(category.description)}</p>
          <div class="page-hero-meta"><span><strong>${String(items.length).padStart(2, "0")}</strong> 件作品</span><span><strong>${uniqueYears(items).length}</strong> 个年份</span><span>青素品牌运营部</span></div>
          <div class="editor-only hero-editor"><button class="btn btn--ghost btn--small" type="button" data-new-material>+ 新增${esc(category.name)}素材</button></div>
        </div>
      </section>
    `;

    const years = uniqueYears(items);
    window.QINGSU.site.renderToc(
      years.map((year, index) => ({ id: `year-${year}`, index: pad(index + 1), label: year })),
      { backHref: "materials/index.html", backLabel: "返回素材积累" }
    );

    content.innerHTML = yearGroups(items, { type: category.name }) || `<div class="empty-state">这个分类还没有素材。</div>`;
  };

  /* ------------------------------------------------------------------------
     3. Material detail
     ------------------------------------------------------------------------ */

  const renderDetail = () => {
    const id = new URLSearchParams(window.location.search).get("id");
    const material = materialById(id);
    if (!material) {
      content.innerHTML = `<div class="empty-state">没有找到这件素材。<a class="text-link" href="${esc(url("materials/index.html"))}">返回素材积累 →</a></div>`;
      return;
    }

    const materialCategory = categoryByType(material.type);
    document.title = `${material.title} · ${data.meta.brandCn}`;

    hero.innerHTML = `
      <section class="material-detail-hero" id="top">
        <div class="container">
          <nav class="breadcrumb">
            <a href="${esc(url("index.html"))}">首页</a><span>/</span>
            <a href="${esc(url("materials/index.html"))}">素材积累</a><span>/</span>
            <a href="${esc(url(materialCategory?.href || "materials/index.html"))}">${esc(material.type)}</a><span>/</span>
            <strong>${esc(material.title)}</strong>
          </nav>
        </div>
      </section>
    `;

    window.QINGSU.site.renderToc(
      [
        { id: "material-body", index: "01", label: "素材内容" },
        { id: "material-author", index: "02", label: "作者" },
        { id: "material-files", index: "03", label: "作者文件" },
      ],
      { backHref: materialCategory?.href || "materials/index.html", backLabel: "返回素材分类" }
    );

    const author = material.author || {};
    const tags = (material.tags || []).map((tag) => `<span class="chip">${esc(tag)}</span>`).join("");
    const text = paragraphs(material.content || material.description || "");
    const overviewBody = material.description || text[0] || "";
    const processBody = text[1] || text[0] || material.description || "";
    const languageBody = text[2] || text.slice(1).join("\n\n") || `视觉标签：${(material.tags || []).join(" / ")}`;

    content.innerHTML = `
      <div class="material-detail-grid material-story" id="material-body" data-story>
        <div class="material-detail-image story-visual">
          <div class="story-stage">
            <div class="story-frame is-active" data-story-card="0">
              <img src="${esc(asset(material.image))}" alt="${esc(material.imageAlt || material.title)}">
              <div class="story-frame-overlay">
                <span class="story-frame-kicker">01 / OBJECT</span>
                <strong class="story-frame-metric">${esc(material.year)}</strong>
                <span class="story-frame-label">作品年份</span>
                <div class="story-bars"><i style="--h:38%"></i><i style="--h:65%"></i><i style="--h:52%"></i><i style="--h:86%"></i><i style="--h:70%"></i></div>
              </div>
            </div>
            <div class="story-frame" data-story-card="1">
              <img src="${esc(asset(material.image))}" alt="" loading="lazy">
              <div class="story-frame-overlay">
                <span class="story-frame-kicker">02 / PROCESS</span>
                <strong class="story-frame-metric">03</strong>
                <span class="story-frame-label">创作阶段</span>
                <svg class="story-line" viewBox="0 0 160 44" fill="none" aria-hidden="true"><path d="M2 38 30 28 56 32 82 16 108 22 134 8 158 12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </div>
            </div>
            <div class="story-frame" data-story-card="2">
              <img src="${esc(asset(material.image))}" alt="" loading="lazy">
              <div class="story-frame-overlay">
                <span class="story-frame-kicker">03 / LANGUAGE</span>
                <strong class="story-frame-metric">${String((material.tags || []).length).padStart(2, "0")}</strong>
                <span class="story-frame-label">视觉标签</span>
                <div class="story-frame-tags">${(material.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join("")}</div>
              </div>
            </div>
          </div>
          <div class="story-progress" aria-label="素材章节">
            <button type="button" class="is-active" data-story-jump="0"><small>01</small><span>作品概览</span></button>
            <button type="button" data-story-jump="1"><small>02</small><span>创作说明</span></button>
            <button type="button" data-story-jump="2"><small>03</small><span>视觉语言</span></button>
          </div>
        </div>

        <div class="material-detail-copy story-copy">
          <p class="eyebrow">${esc(material.type)} / ${esc(material.year)}</p>
          <h1>${esc(material.title)}</h1>
          <div class="material-detail-meta">
            <span class="chip">${esc(material.year)}</span>
            <span class="chip">${esc(material.type)}</span>
            <span class="chip">${esc(material.license || "内部展示")}</span>
          </div>
          <div class="material-detail-tags">${tags}</div>
          <div class="editor-only hero-editor"><button class="btn btn--ghost btn--small" type="button" data-edit-material="${esc(material.id)}">编辑此素材</button></div>

          <div class="story-chapters">
            <section class="story-chapter is-active" data-story-step="0">
              <span class="story-chapter-kicker">01 / OBJECT</span>
              <h2>作品概览</h2>
              <p>${esc(overviewBody)}</p>
              <div class="story-stats"><span>年份 <b>${esc(material.year)}</b></span><span>类型 <b>${esc(material.type)}</b></span><span>编号 <b>${esc(material.id)}</b></span></div>
            </section>
            <section class="story-chapter" data-story-step="1">
              <span class="story-chapter-kicker">02 / PROCESS</span>
              <h2>创作说明</h2>
              <p>${esc(processBody)}</p>
              <div class="story-stats"><span>作者 <b>${esc(author.name || "青素品牌运营部")}</b></span><span>阶段 <b>03</b></span><span>文件 <b>${String((material.files || []).length).padStart(2, "0")}</b></span></div>
            </section>
            <section class="story-chapter" data-story-step="2">
              <span class="story-chapter-kicker">03 / LANGUAGE</span>
              <h2>视觉语言</h2>
              <p>${esc(languageBody)}</p>
              <div class="story-stats">${(material.tags || []).map((tag) => `<span>${esc(tag)}</span>`).join("") || "<span>未设置标签</span>"}</div>
            </section>
          </div>
        </div>
      </div>

      <section class="content-section" id="material-author">
        <div class="content-section-head">
          <div><span class="section-index">02 / AUTHOR</span><h2>作者与说明</h2></div>
          <p>作者信息与联系方式保存在素材数据中，方便后续追溯与协作。</p>
        </div>
        <div class="author-card">
          <span class="author-avatar">${esc((author.name || "?").slice(0, 1))}</span>
          <div>
            <h3>${esc(author.name || "青素品牌运营部")}</h3>
            <p class="author-role">${esc(author.role || "")}</p>
            <p class="author-bio">${esc(author.bio || "")}</p>
            <div class="author-contact">
              ${author.email ? `<a href="mailto:${esc(author.email)}">${esc(author.email)}</a>` : ""}
              <span class="text-link">素材编号 / ${esc(material.id)}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="content-section" id="material-files">
        <div class="content-section-head">
          <div><span class="section-index">03 / AUTHOR FILES</span><h2>作者存放文件</h2><button class="btn btn--ghost btn--small editor-only section-edit" type="button" data-edit-material="${esc(material.id)}">上传 / 编辑文件</button></div>
          <p>这里是作者与项目相关的源文件、规范与归档。PDF 可预览，Office 文件提供下载。</p>
        </div>
        ${window.QINGSU.files.renderList(material.files || [])}
      </section>
    `;

    initStory();
  };

  const initStory = () => {
    const story = content.querySelector("[data-story]");
    if (!story) return;
    const chapters = [...story.querySelectorAll("[data-story-step]")];
    const frames = [...story.querySelectorAll("[data-story-card]")];
    const buttons = [...story.querySelectorAll("[data-story-jump]")];
    if (!chapters.length) return;

    const activate = (index) => {
      chapters.forEach((chapter, chapterIndex) => chapter.classList.toggle("is-active", chapterIndex === index));
      frames.forEach((frame, frameIndex) => frame.classList.toggle("is-active", frameIndex === index));
      buttons.forEach((button, buttonIndex) => {
        button.classList.toggle("is-active", buttonIndex === index);
        button.setAttribute("aria-current", buttonIndex === index ? "step" : "false");
      });
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const index = Number(button.dataset.storyJump);
        activate(index);
        chapters[index]?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    if (!("IntersectionObserver" in window)) {
      activate(0);
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        activate(Number(entry.target.dataset.storyStep));
      });
    }, { rootMargin: "-30% 0px -55% 0px", threshold: 0.01 });

    chapters.forEach((chapter) => observer.observe(chapter));
    activate(0);
  };

  if (page === "material-category") renderCategory();
  else if (page === "material-detail") renderDetail();
  else renderHub();

  window.QINGSU.initReveal();

  window.QINGSU.refreshMaterials = () => {
    if (page === "material-category") renderCategory();
    else if (page === "material-detail") renderDetail();
    else renderHub();
    window.QINGSU.initReveal();
  };
})();
