/* ==========================================================================
   QINGSU BRAND OPERATIONS — BRAND ARCHIVE
   Year-by-year brand introductions, rendered as a glass timeline.
   ========================================================================== */

(() => {
  "use strict";

  const { data, url, asset, esc } = window.QINGSU;
  const hero = document.getElementById("page-hero");
  const content = document.getElementById("page-content");
  if (!hero || !content) return;
  const section = data.sections.brand;

  hero.innerHTML = `
    <section class="page-hero" id="top">
      <div class="container page-hero-inner">
        <nav class="breadcrumb"><a href="${esc(url("index.html"))}">首页</a><span>/</span><strong>品牌年鉴</strong></nav>
        <p class="eyebrow">${esc(section.kicker)}</p>
        <h1>${esc(section.title)}</h1>
        <p class="lead">${esc(section.lead)}</p>
        <div class="page-hero-meta"><span><strong>${String(data.brandYears.length).padStart(2, "0")}</strong> 个年份</span><span>语气 / 观看 / 共同语言</span><span>持续更新</span></div>
      </div>
    </section>
  `;

  window.QINGSU.site.renderToc(
    data.brandYears.map((year, index) => ({
      id: `brand-${year.year}`,
      index: String(index + 1).padStart(2, "0"),
      label: year.year,
    })),
    { backHref: "index.html", backLabel: "返回首页" }
  );

  content.innerHTML = `
    <section class="content-section" id="brand-archive">
      <div class="content-section-head">
        <div><span class="section-index">05 / BRAND ARCHIVE</span><h2>每一年，重新介绍一次青素。</h2></div>
        <p>品牌不是一份固定的说明书。它每年都需要重新回答：我们是谁、为谁表达、用什么语气说话。</p>
      </div>
      <div class="brand-timeline">
        ${data.brandYears.map((year) => `
          <article class="brand-entry reveal-target" id="brand-${esc(year.year)}">
            <div class="brand-entry-year"><strong>${esc(year.year)}</strong><span>ARCHIVE</span></div>
            <div class="brand-entry-image"><img src="${esc(asset(year.image))}" alt="${esc(year.imageAlt || year.title)}" loading="lazy"></div>
            <div class="brand-entry-copy">
              <p class="intro">${esc(year.intro || "")}</p>
              <h2>${esc(year.title)}</h2>
              <p>${esc(year.description || "")}</p>
              <div class="material-detail-tags">
                ${(year.keywords || []).map((keyword) => `<span class="chip">${esc(keyword)}</span>`).join("")}
              </div>
            </div>
          </article>
        `).join("")}
      </div>
    </section>
  `;

  document.title = `${section.title} · ${data.meta.brandCn}`;
  window.QINGSU.initReveal();
})();
