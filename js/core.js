/* ==========================================================================
   QINGSU BRAND OPERATIONS — CORE UTILITIES
   This file exposes a tiny namespace used by every page module:
   - content lookup helpers
   - relative URL / asset helpers for root and subdirectory pages
   - escaping, dates, file icons and reveal/TOC observers
   No page-specific DOM rendering lives here.
   ========================================================================== */

(() => {
  "use strict";

  const data = window.QINGSU_DATA;
  if (!data) {
    console.error("QINGSU_DATA is missing. Check data/content.js.");
    return;
  }

  const body = document.body;
  const base = body.dataset.root || "./";
  const page = body.dataset.page || "home";
  const pageId = body.dataset.department || body.dataset.materialType || "";

  /** Escape text before inserting it into an HTML template. */
  const escapeHTML = (value) =>
    String(value ?? "").replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    }[character]));

  /** Prefix a root-relative site path for the current page depth. */
  const url = (path) => {
    const value = String(path || "");
    if (!value) return base;
    if (/^(https?:|mailto:|tel:|#|data:)/i.test(value)) return value;
    return `${base}${value.replace(/^\.?\//, "")}`;
  };

  /** Prefix an asset path (same rule, named separately for readability). */
  const asset = (path) => url(path);

  const byId = (collection, id) => (data[collection] || []).find((item) => item.id === id) || null;
  const departmentById = (id) => byId("departments", id);
  const materialById = (id) => byId("materials", id);
  const categoryByType = (type) => (data.materialCategories || []).find((item) => item.type === type) || null;
  const categoryById = (id) => (data.materialCategories || []).find((item) => item.id === id) || null;

  const uniqueYears = (items = []) =>
    [...new Set(items.map((item) => String(item.year || "")).filter(Boolean))]
      .sort((a, b) => b.localeCompare(a));

  const sortByYear = (items = []) =>
    [...items].sort((a, b) => {
      const yearDiff = String(b.year || "").localeCompare(String(a.year || ""));
      if (yearDiff !== 0) return yearDiff;
      return String(a.title || "").localeCompare(String(b.title || ""), "zh-CN");
    });

  const pad = (value) => String(value).padStart(2, "0");

  const formatDate = (value) => {
    if (!value) return "";
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return value;
    return `${date.getFullYear()} 年 ${date.getMonth() + 1} 月 ${date.getDate()} 日`;
  };

  const weekday = (value) => {
    const date = new Date(`${value}T00:00:00`);
    if (Number.isNaN(date.getTime())) return "";
    return "周" + ["日", "一", "二", "三", "四", "五", "六"][date.getDay()];
  };

  /** Split a long description into readable paragraphs. */
  const paragraphs = (value) =>
    String(value || "")
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean);

  /** Query string helper used by material.html?id=... */
  const query = (name) => new URLSearchParams(window.location.search).get(name);

  const debounce = (fn, wait = 120) => {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = window.setTimeout(() => fn(...args), wait);
    };
  };

  /** Scroll reveal for blocks marked with data-reveal or .reveal-target. */
  const initReveal = () => {
    const targets = [...document.querySelectorAll("[data-reveal], .reveal-target")]
      .filter((target) => !target.classList.contains("reveal"));
    if (!targets.length) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
      return;
    }

    targets.forEach((target) => target.classList.add("reveal"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });

    targets.forEach((target) => observer.observe(target));
  };

  /** Highlight the left TOC entry matching the section in view. */
  const initTocSpy = (links) => {
    if (!links.length || !("IntersectionObserver" in window)) return;
    const map = new Map();
    links.forEach((link) => {
      const id = (link.getAttribute("href") || "").replace(/^#/, "");
      if (id) map.set(id, link);
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => link.classList.remove("is-active"));
        const link = map.get(entry.target.id);
        if (link) link.classList.add("is-active");
      });
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });

    map.forEach((_, id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
  };

  const icons = {
    arrow: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    arrowUpRight: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 12 12 4M5 4h7v7" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    chevron: `<svg class="nav-chevron" viewBox="0 0 8 5" aria-hidden="true"><path d="M1 1l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    close: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m4 4 8 8m0-8-8 8" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    prev: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    next: `<svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 3 5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  };

  /**
   * Apply optional visual tokens from data.theme.
   * Keeping fonts/colors in data lets the admin page change them without
   * touching CSS. The defaults remain in css/base.css.
   */
  const applyTheme = () => {
    const theme = data.theme || {};
    const root = document.documentElement;
    if (theme.fontSans) root.style.setProperty("--font-sans", theme.fontSans);
    if (theme.fontBrand) root.style.setProperty("--font-brand", theme.fontBrand);
    if (theme.fontDisplay) root.style.setProperty("--font-display", theme.fontDisplay);
    if (/^#[0-9a-f]{6}$/i.test(theme.accent || "")) {
      root.style.setProperty("--lime", theme.accent);
      root.style.setProperty("--lime-soft", `color-mix(in srgb, ${theme.accent} 72%, white)`);
    }
  };

  applyTheme();

  window.QINGSU = {
    data,
    base,
    page,
    pageId,
    escapeHTML,
    esc: escapeHTML,
    url,
    asset,
    byId,
    departmentById,
    materialById,
    categoryById,
    categoryByType,
    uniqueYears,
    sortByYear,
    pad,
    formatDate,
    weekday,
    paragraphs,
    query,
    debounce,
    initReveal,
    initTocSpy,
    applyTheme,
    icons,
  };
})();
