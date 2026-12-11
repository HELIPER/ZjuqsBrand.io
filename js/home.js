/* ==========================================================================
   QINGSU BRAND OPERATIONS — HOME PAGE
   Renders the home hero, department entry cards, quick links and recent work.
   All strings and links come from data/content.js.
   ========================================================================== */

(() => {
  "use strict";

  const { data, url, asset, esc, icons } = window.QINGSU;
  const meta = data.meta;
  const home = data.home || {};
  const root = document.getElementById("home-root");
  if (!root) return;

  const titleLines = Array.isArray(meta.heroTitle) ? meta.heroTitle : [meta.heroTitle || ""];
  const stats = (meta.stats || []).map((stat) => `
    <div class="hero-stat"><b>${esc(stat.value)}</b><span>${esc(stat.label)}</span></div>
  `).join("");

  const departmentLinks = data.departments.map((department, index) => `
    <li>
      <a class="hero-nav-link" href="${esc(url(department.page))}" data-hero-nav="${index}">
        <span class="hero-nav-label"><span class="hero-nav-mark" aria-hidden="true">&lt;</span>${esc(department.name)}</span>
        <span class="hero-nav-description">${esc(department.tagline)}</span>
      </a>
    </li>
  `).join("");

  const departmentPreviews = data.departments.map((department, index) => `
    <img src="${esc(asset(department.image))}" alt="${esc(department.imageAlt || department.name)}" data-hero-preview="${index}" draggable="false" decoding="async" class="${index === 0 ? "current" : ""}">
  `).join("");

  const departmentCards = data.departments.map((department) => `
    <a class="department-card reveal-target" href="${esc(url(department.page))}" style="--dept-color:${esc(department.color)}">
      <span class="department-card-copy">
        <span class="department-card-top">
          <span class="department-card-index">${esc(department.index)}</span>
          <span class="department-card-en">${esc(department.en)}</span>
        </span>
        <span>
          <h3>${esc(department.name)}</h3>
          <p>${esc(department.tagline)}</p>
          <span class="department-card-foot">档案 / 文件 / 成员 <span>→</span></span>
        </span>
      </span>
      <span class="department-card-image">
        <img src="${esc(asset(department.image))}" alt="${esc(department.imageAlt || department.name)}" loading="lazy">
      </span>
    </a>
  `).join("");

  const quickCards = (home.quickLinks || []).map((link, index) => `
    <a class="quick-card reveal-target" href="${esc(url(link.href))}">
      <span class="quick-card-index">${String(index + 1).padStart(2, "0")}</span>
      <span>
        <h3>${esc(link.title)}</h3>
        <p>${esc(link.description)}</p>
      </span>
      <span class="quick-card-foot"><span>${esc(link.en)}</span><span>↗</span></span>
    </a>
  `).join("");

  const recent = data.materials.slice(0, 3).map((material) => `
    <a class="recent-card" href="${esc(url("material.html"))}?id=${encodeURIComponent(material.id)}">
      <img src="${esc(asset(material.image))}" alt="${esc(material.imageAlt || material.title)}" loading="lazy">
      <span class="recent-card-copy">
        <span>${esc(material.type)} / ${esc(material.year)}</span>
        <h3>${esc(material.title)}</h3>
      </span>
    </a>
  `).join("");

  root.innerHTML = `
    <section class="home-hero" id="top" aria-label="${esc(meta.brandCn)}">
      <div class="home-hero-bg" id="home-hero-bg" role="img" aria-label="${esc(meta.heroImageAlt || "")}"></div>
      <div class="home-hero-inner container">
        <div class="home-hero-copy">
          <p class="eyebrow">${esc(meta.heroKicker || "")}</p>
          <h1>${titleLines.map((line) => `<span>${esc(line)}</span>`).join("")}</h1>
          <p class="home-hero-intro">${esc(meta.heroIntro || "")}</p>
          <div class="home-hero-actions">
            <a class="btn btn--solid" href="#departments">进入部门 <span>${icons.arrow}</span></a>
            <a class="btn btn--ghost" href="${esc(url("materials/index.html"))}">翻阅素材</a>
          </div>
          <div class="home-hero-location"><i class="location-dot"></i>${esc(meta.location || "")}</div>
        </div>

        <aside class="hero-dept-nav" data-hero-index aria-label="四个部门工作导航">
          <ul>${departmentLinks}</ul>
          <div class="hero-image-follower" data-hero-follower aria-hidden="true">
            <div class="hero-image-window" data-hero-window>
              ${departmentPreviews}
            </div>
          </div>
          <div class="hero-nav-edit-row editor-only">
            <button class="btn btn--ghost btn--small" type="button" data-edit-department="${esc(data.departments[0]?.id || "photography")}">编辑部门导航</button>
          </div>
        </aside>
      </div>
      <div class="home-hero-foot container">
        <div class="hero-stats">${stats}</div>
        <span class="hero-scroll"><i></i>SCROLL TO EXPLORE</span>
      </div>
    </section>

    <div class="home-marquee" aria-hidden="true">
      <div class="marquee-track">
        <span>摄影</span><i>✳</i><span>推文</span><i>✳</i><span>海报</span><i>✳</i><span>内建</span><i>✳</i><span>让品牌被看见</span><i>✳</i>
        <span>摄影</span><i>✳</i><span>推文</span><i>✳</i><span>海报</span><i>✳</i><span>内建</span><i>✳</i><span>让品牌被看见</span><i>✳</i>
      </div>
    </div>

    <section class="home-section home-section--paper" id="departments">
      <div class="container">
        <div class="home-section-head reveal-target">
          <div>
            <span class="section-kicker">01 / DEPARTMENTS</span>
            <h2>${esc(home.departmentTitle || "四个小组，\n一种观看方式。")}</h2>
          </div>
          <p>${esc(home.departmentLead || "")}</p>
        </div>
        <div class="department-grid">${departmentCards}</div>
      </div>
    </section>

    <section class="home-section home-section--dark" id="quick-access">
      <div class="container">
        <div class="home-section-head reveal-target">
          <div>
            <span class="section-kicker">02 / QUICK ACCESS</span>
            <h2>${esc(home.quickTitle || "从这里，进入青素的现场。")}</h2>
          </div>
          <p>${esc(home.lead || "")}</p>
        </div>
        <div class="quick-grid">${quickCards}</div>
      </div>
    </section>

    <section class="home-section home-section--dark tilt-section" id="visual-index">
      <div class="container">
        <div class="home-section-head reveal-target">
          <div>
            <span class="section-kicker">03 / VISUAL INDEX</span>
            <h2>${esc(home.visualTitle || "让画面先于语言发生。")}</h2>
          </div>
          <p>${esc(home.visualLead || "从青素的素材库里抽出 12 个画面，作为进入作品的另一种方式。")}</p>
        </div>
        <div class="tilt-gallery" data-tilt-gallery>
          <div class="tilt-stage" data-tilt-stage></div>
          <div class="tilt-controls">
            <button class="tilt-arrow" type="button" data-tilt-prev aria-label="上一张">←</button>
            <span class="tilt-count" data-tilt-count>01 / 12</span>
            <button class="tilt-arrow" type="button" data-tilt-next aria-label="下一张">→</button>
            <span class="tilt-hint">拖动 / 滚轮 / ← →</span>
          </div>
        </div>
      </div>
    </section>

    <section class="home-section home-section--dark" id="recent-work">
      <div class="container">
        <div class="recent-head reveal-target">
          <div>
            <span class="section-kicker">04 / RECENT WORK</span>
            <h2>最近被留下的片段。</h2>
          </div>
          <a class="text-link" href="${esc(url("materials/index.html"))}">查看全部素材 <span>↗</span></a>
        </div>
        <div class="recent-grid">${recent}</div>
      </div>
    </section>

    <section class="home-closing">
      <div class="container home-closing-inner">
        <div class="reveal-target">
          <span class="section-kicker">05 / QINGSU ARCHIVE</span>
          <h2>${esc(home.closingTitle || "让品牌，\n成为共同语言。").replace(/\n/g, "<br>")}</h2>
        </div>
        <div class="reveal-target">
          <p>${esc(home.closingText || "这里保存的不只是作品，还有每一次判断、每一次协作和每一个可以被重新调用的现场。")}</p>
          <div class="home-closing-links">
            <a class="btn btn--solid btn--small" href="${esc(url("brand.html"))}">品牌年鉴 ${icons.arrow}</a>
            <a class="btn btn--ghost btn--small" href="${esc(url("inspiration.html"))}">灵感墙</a>
          </div>
        </div>
      </div>
    </section>
  `;

  document.title = meta.title || `${meta.brand} ${meta.brandCn}`;
  const heroBg = document.getElementById("home-hero-bg");
  if (heroBg && meta.heroImage) {
    heroBg.style.backgroundImage = `url(${JSON.stringify(asset(meta.heroImage))})`;
  }

  window.QINGSU.initReveal();
})();
