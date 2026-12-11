/* ==========================================================================
   QINGSU BRAND OPERATIONS — INSPIRATION WALL
   A masonry archive of images and text notes. Images open in the shared
   file/image viewer.
   ========================================================================== */

(() => {
  "use strict";

  const { data, url, asset, esc } = window.QINGSU;
  const hero = document.getElementById("page-hero");
  const content = document.getElementById("page-content");
  if (!hero || !content) return;
  const section = data.sections.inspiration;

  hero.innerHTML = `
    <section class="page-hero" id="top">
      <div class="container page-hero-inner">
        <nav class="breadcrumb"><a href="${esc(url("index.html"))}">首页</a><span>/</span><strong>灵感收集</strong></nav>
        <p class="eyebrow">${esc(section.kicker)}</p>
        <h1>${esc(section.title)}</h1>
        <p class="lead">${esc(section.lead)}</p>
        <div class="page-hero-meta"><span><strong>${String(data.inspirations.length).padStart(2, "0")}</strong> 条记录</span><span>画面 / 句子 / 颜色</span><span>持续更新</span></div>
      </div>
    </section>
  `;

  window.QINGSU.site.renderToc(
    [
      { id: "inspiration-wall", index: "01", label: "灵感墙" },
      { id: "inspiration-notes", index: "02", label: "使用说明" },
    ],
    { backHref: "index.html", backLabel: "返回首页" }
  );

  const cards = data.inspirations.map((item, index) => {
    const image = item.image
      ? `<span class="inspiration-image"><img src="${esc(asset(item.image))}" alt="${esc(item.imageAlt || item.title)}" loading="lazy"></span>`
      : "";
    const body = `
      <span class="inspiration-source"><span>${esc(item.source || "FIELD NOTE")}</span><span>${String(index + 1).padStart(2, "0")}</span></span>
      <span class="inspiration-body"><h3>${esc(item.title)}</h3><p>${esc(item.note || "")}</p></span>
    `;

    if (!item.image) {
      return `<article class="inspiration-card inspiration-card--text reveal-target">${body}</article>`;
    }

    return `
      <article class="inspiration-card reveal-target">
        <button type="button" data-inspiration-open="${esc(item.id)}" aria-label="预览 ${esc(item.title)}">
          ${image}${body}
        </button>
      </article>
    `;
  }).join("");

  content.innerHTML = `
    <section class="content-section" id="inspiration-wall">
      <div class="content-section-head">
        <div><span class="section-index">01 / WALL</span><h2>灵感墙</h2></div>
        <p>点击图片可以打开大图。文字卡直接留在墙上，不强迫每一条灵感都变成作品。</p>
      </div>
      <div class="inspiration-wall">${cards}</div>
    </section>

    <section class="content-section" id="inspiration-notes">
      <div class="content-section-head">
        <div><span class="section-index">02 / HOW TO ADD</span><h2>如何加入一条灵感</h2></div>
        <p>这是静态页面，新增内容通过内容数据完成。</p>
      </div>
      <div class="requirement-rule-list">
        <li>打开 data/content.js，在 inspirations 数组中复制一条记录。</li>
        <li>图片放进 assets/inspiration/，在 image 字段填写相对路径。</li>
        <li>没有图片时 image 留空，页面会自动变成文字卡。</li>
        <li>source 记录来源，note 记录为什么值得留下。</li>
      </div>
    </section>
  `;

  content.addEventListener("click", (event) => {
    const button = event.target.closest("[data-inspiration-open]");
    if (!button) return;
    const item = data.inspirations.find((entry) => entry.id === button.dataset.inspirationOpen);
    if (!item) return;
    window.QINGSU.files.openImage({
      src: item.image,
      title: item.title,
      description: item.note,
      meta: item.source,
    });
  });

  document.title = `${section.title} · ${data.meta.brandCn}`;
  window.QINGSU.initReveal();
})();
