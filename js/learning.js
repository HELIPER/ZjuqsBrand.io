/* ==========================================================================
   QINGSU — LEARNING ARCHIVE
   A small, file-first library for brand rules, handbooks and indexes.
   Uses the shared file viewer from js/files.js.
   ========================================================================== */

(() => {
  "use strict";

  const { data, url, esc, pad } = window.QINGSU;
  const hero = document.getElementById("page-hero");
  const content = document.getElementById("page-content");
  if (!hero || !content) return;

  const section = data.learning;
  const resources = section.resources || [];
  const categories = [...new Set(resources.map((item) => item.category))];

  hero.innerHTML = `
    <section class="page-hero" id="top">
      <div class="container page-hero-inner">
        <nav class="breadcrumb"><a href="${esc(url("index.html"))}">首页</a><span>/</span><a href="${esc(url("materials/index.html"))}">素材积累</a><span>/</span><strong>学习资料</strong></nav>
        <p class="eyebrow">${esc(section.kicker || "04 / LEARNING ARCHIVE")}</p>
        <h1>${esc(section.title || "学习资料")}</h1>
        <p class="lead">${esc(section.lead || "")}</p>
        <div class="page-hero-meta"><span><strong>${String(resources.length).padStart(2, "0")}</strong> 份资料</span><span><strong>${categories.length}</strong> 个分类</span><span>PDF / Word / Excel / PPT</span></div>
      </div>
    </section>
  `;

  window.QINGSU.site.renderToc(
    [
      { id: "learning-list", index: "01", label: "资料列表" },
      { id: "learning-notes", index: "02", label: "使用说明" },
    ],
    { backHref: "materials/index.html", backLabel: "返回素材积累" }
  );

  const groups = categories.map((category) => {
    const items = resources.filter((item) => item.category === category);
    return `
      <section class="learning-group">
        <div class="learning-group-head">
          <h3>${esc(category)}</h3>
          <span>${pad(items.length)} FILES</span>
        </div>
        ${window.QINGSU.files.renderList(items)}
      </section>
    `;
  }).join("");

  content.innerHTML = `
    <section class="content-section" id="learning-list">
      <div class="content-section-head">
        <div><span class="section-index">01 / READING ROOM</span><h2>资料列表</h2></div>
        <p>点击 PDF 直接预览；Word / Excel / PPT 会显示文件信息并提供下载。</p>
      </div>
      <div class="learning-groups">${groups || `<div class="empty-state">还没有学习资料。</div>`}</div>
    </section>

    <section class="content-section" id="learning-notes">
      <div class="content-section-head">
        <div><span class="section-index">02 / HOW TO USE</span><h2>使用说明</h2></div>
        <p>学习资料按“品牌规范 / 执行手册 / 归档索引”分类，方便新成员从规则开始，老成员快速复查。</p>
      </div>
      <div class="requirement-rule-list">
        <li>先读品牌视觉手册，再进入具体项目的执行手册。</li>
        <li>执行手册是工作方法，不是限制；遇到新情况先记录，再更新。</li>
        <li>归档索引用于查找历史素材和对应年份的内容资产。</li>
        <li>资料文件保存在 <code>assets/files/</code>，路径与 data/content.js 中的路径一致。</li>
      </div>
    </section>
  `;

  document.title = `${section.title || "学习资料"} · ${data.meta.brandCn}`;
  window.QINGSU.initReveal();
})();
