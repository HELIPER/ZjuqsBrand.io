/* ==========================================================================
   QINGSU BRAND OPERATIONS — SITE SHELL
   Renders the shared header / footer, owns hover dropdowns and the mobile menu,
   and exposes renderToc() plus small page-shell helpers for page modules.
   ========================================================================== */

(() => {
  "use strict";

  const {
    data,
    page,
    pageId,
    url,
    esc,
    icons,
    initTocSpy,
  } = window.QINGSU;

  const meta = data.meta;
  const logo = `<img class="brand-mark" src="${esc(url("assets/brand/logo.png"))}" alt="">`;

  const footerLogo = `<img class="footer-mark-img" src="${esc(url("assets/brand/logo.png"))}" alt="">`;

  const isActive = (key) => {
    if (key === page) return true;
    if (key === "departments" && page === "department") return true;
    if (key === "materials" && ["materials", "material-category", "material-detail", "learning"].includes(page)) return true;
    return false;
  };

  /** The centre of the header is data-driven; add a group by adding a child. */
  const navItem = (item) => {
    if (!item.children) {
      return `<a class="nav-link${isActive(item.key) ? " is-active" : ""}" href="${esc(url(item.href))}"${isActive(item.key) ? ' aria-current="page"' : ""}>${esc(item.label)}</a>`;
    }

    const wide = item.key === "departments";
    const children = item.children.map((child) => {
      if (wide) {
        return `
          <a class="dropdown-dept" href="${esc(url(child.href))}" style="--dept-color:${esc(child.color || "#d8ff63")}">
            <strong>${esc(child.label)}</strong>
            <small>${esc(child.sub || "")}</small>
            <span>${esc(child.description || "")}</span>
          </a>
        `;
      }
      return `
        <a class="dropdown-link" href="${esc(url(child.href))}" style="--dept-color:${esc(child.color || "#d8ff63")}">
          <span>${esc(child.label)}</span>
          <small>${esc(child.sub || "")}</small>
        </a>
      `;
    }).join("");

    return `
      <div class="nav-item nav-dropdown" data-nav-dropdown data-nav-key="${esc(item.key)}">
        <button class="nav-link nav-trigger${isActive(item.key) ? " is-active" : ""}" type="button" aria-expanded="false" aria-haspopup="true">
          ${esc(item.label)}${icons.chevron}
        </button>
        <div class="dropdown-panel${wide ? "" : " dropdown-panel--compact"}" aria-hidden="true">
          <div class="dropdown-head">
            <span class="dropdown-kicker">${wide ? "DEPARTMENT DIRECTORY" : "ARCHIVE CATEGORY"}</span>
            <span class="dropdown-note">${wide ? "选择小组" : "选择分类"}</span>
          </div>
          <div class="${wide ? "dropdown-grid" : "dropdown-list"}">${children}</div>
        </div>
      </div>
    `;
  };

  const mobileMenuMarkup = () => {
    const groups = data.navigation.map((item) => {
      if (!item.children) {
        return `<a href="${esc(url(item.href))}" class="${isActive(item.key) ? "is-active" : ""}"><span>${esc(item.label)}</span><small>${esc(item.key.toUpperCase())}</small></a>`;
      }
      return `
        <span class="mobile-group-label">${esc(item.label)}</span>
        <div class="mobile-subgrid">
          ${item.children.map((child) => `
            <a href="${esc(url(child.href))}"><span>${esc(child.label)}</span><small>${esc(child.sub || "")}</small></a>
          `).join("")}
        </div>
      `;
    }).join("");

    return `
      <div class="mobile-menu" id="mobile-menu" aria-hidden="true">
        <nav aria-label="移动端导航">${groups}</nav>
        <div class="mobile-menu-foot">
          <span>${esc(meta.brandCn)}</span>
          <a href="mailto:${esc(data.footer.email)}">${esc(data.footer.email)}</a>
        </div>
      </div>
    `;
  };

  const renderHeader = () => {
    const mount = document.getElementById("site-header");
    if (!mount) return null;
    const nav = data.navigation.map(navItem).join("");
    mount.innerHTML = `
      <header class="site-header${page === "home" ? "" : " is-solid"}" id="site-header-inner">
        <div class="header-bar container">
          <a class="brand" href="${esc(url("index.html"))}" aria-label="${esc(meta.brandCn)}首页">
            ${logo}
            <span class="brand-copy"><strong>${esc(meta.brand)}</strong><em>${esc(meta.brandCn)}</em></span>
          </a>
          <nav class="primary-nav" aria-label="主导航">${nav}</nav>
          <div class="header-actions">
            <button class="editor-trigger" type="button" data-editor-open aria-label="打开编辑模式">编辑</button>
            <button class="menu-toggle" type="button" aria-label="打开菜单" aria-expanded="false" aria-controls="mobile-menu">
              <span></span><span></span>
            </button>
          </div>
        </div>
        ${mobileMenuMarkup()}
      </header>
    `;
    return mount.querySelector(".site-header");
  };

  const renderFooter = () => {
    const mount = document.getElementById("site-footer");
    if (!mount) return;
    const footer = data.footer;
    const title = Array.isArray(footer.title) ? footer.title : [footer.title || ""];
    const social = (footer.social || []).map((link) => {
      const external = /^https?:/i.test(link.href || "");
      return `<a href="${esc(link.href || "#")}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${esc(link.label)}</a>`;
    }).join("");

    mount.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-main">
            <div>
              <p class="eyebrow">${esc(footer.eyebrow || "QINGSU / BRAND OPERATIONS")}</p>
              <h2 class="footer-title">${title.map((line) => esc(line)).join("<br>")}</h2>
              <p class="footer-intro">${esc(footer.text || "")}</p>
              <a class="footer-mail" href="mailto:${esc(footer.email || "")}">${esc(footer.email || "")}</a>
            </div>
            <div class="footer-side">
              <div class="footer-mark">${footerLogo}<span>QINGSU<br>BRAND<br>OPS.</span></div>
              <div class="footer-links">${social}</div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>${esc(footer.note || "")}</span>
            <span>© ${new Date().getFullYear()} ${esc(meta.brand)}</span>
            <a href="#top">回到顶部 ↑</a>
          </div>
        </div>
      </footer>
    `;
  };

  /* ------------------------------------------------------------------------
     Header interactions
     ------------------------------------------------------------------------ */

  const closeDropdowns = (except = null) => {
    document.querySelectorAll("[data-nav-dropdown].is-open").forEach((dropdown) => {
      if (dropdown === except) return;
      dropdown.classList.remove("is-open");
      dropdown.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
      dropdown.querySelector(".dropdown-panel")?.setAttribute("aria-hidden", "true");
    });
  };

  const setDropdown = (dropdown, open) => {
    if (!dropdown) return;
    if (open) closeDropdowns(dropdown);
    dropdown.classList.toggle("is-open", open);
    dropdown.querySelector(".nav-trigger")?.setAttribute("aria-expanded", String(open));
    dropdown.querySelector(".dropdown-panel")?.setAttribute("aria-hidden", String(!open));
  };

  const bindHeader = () => {
    const header = document.getElementById("site-header-inner");
    if (!header) return;

    const onScroll = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let closeTimer = null;
    document.querySelectorAll("[data-nav-dropdown]").forEach((dropdown) => {
      const trigger = dropdown.querySelector(".nav-trigger");
      if (!trigger) return;

      dropdown.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse") return;
        clearTimeout(closeTimer);
        setDropdown(dropdown, true);
      });

      dropdown.addEventListener("pointerleave", (event) => {
        if (event.pointerType !== "mouse") return;
        closeTimer = window.setTimeout(() => setDropdown(dropdown, false), 140);
      });

      trigger.addEventListener("click", (event) => {
        event.preventDefault();
        setDropdown(dropdown, !dropdown.classList.contains("is-open"));
      });

      trigger.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          setDropdown(dropdown, true);
          dropdown.querySelector(".dropdown-panel a")?.focus();
        }
      });
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest("[data-nav-dropdown]")) closeDropdowns();
      if (event.target.closest(".dropdown-panel a")) closeDropdowns();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key !== "Escape") return;
      closeDropdowns();
      closeMobile();
    });

    const menuButton = header.querySelector(".menu-toggle");
    const mobileMenu = header.querySelector(".mobile-menu");

    const openMobile = () => {
      menuButton?.setAttribute("aria-expanded", "true");
      menuButton?.setAttribute("aria-label", "关闭菜单");
      mobileMenu?.classList.add("is-open");
      mobileMenu?.setAttribute("aria-hidden", "false");
      document.body.classList.add("is-locked");
    };

    const closeMobile = () => {
      menuButton?.setAttribute("aria-expanded", "false");
      menuButton?.setAttribute("aria-label", "打开菜单");
      mobileMenu?.classList.remove("is-open");
      mobileMenu?.setAttribute("aria-hidden", "true");
      document.body.classList.remove("is-locked");
    };

    menuButton?.addEventListener("click", () => {
      if (menuButton.getAttribute("aria-expanded") === "true") closeMobile();
      else openMobile();
    });

    mobileMenu?.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMobile));

    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) closeMobile();
    });

    // Expose closeMobile to the global scope for Escape from page modules.
    window.QINGSU.closeMobile = closeMobile;
  };

  /* ------------------------------------------------------------------------
     Shared TOC helper
     ------------------------------------------------------------------------ */

  const renderToc = (items, options = {}) => {
    const mount = options.mount || document.getElementById("page-toc");
    if (!mount) return;
    const backHref = options.backHref || "index.html";
    const backLabel = options.backLabel || "返回首页";

    mount.innerHTML = `
      <div class="toc-inner">
        <span class="toc-label">${esc(options.label || "ON THIS PAGE")}</span>
        <nav class="toc-nav" aria-label="本页目录">
          ${items.map((item) => `
            <a class="toc-link" href="#${esc(item.id)}">
              <small>${esc(item.index || "")}</small>
              <span>${esc(item.label)}</span>
            </a>
          `).join("")}
        </nav>
        <a class="toc-back" href="${esc(url(backHref))}">← ${esc(backLabel)}</a>
      </div>
    `;
    const links = [...mount.querySelectorAll(".toc-link")];
    initTocSpy(links);
  };

  /* ------------------------------------------------------------------------
     Public API + boot
     ------------------------------------------------------------------------ */

  window.QINGSU.site = {
    renderHeader,
    renderFooter,
    bindHeader,
    renderToc,
    closeMobile: () => {},
  };

  const init = () => {
    renderHeader();
    renderFooter();
    bindHeader();
    window.QINGSU.initReveal();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
