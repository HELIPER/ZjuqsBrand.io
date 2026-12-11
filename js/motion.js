/* ==========================================================================
   QINGSU — PAGE MOTION
   1. Full-screen curtain transition between internal pages.
   2. Line-by-line reveal for display headings, using overflow masks.

   The script is intentionally global: every page loads it after its page module.
   ========================================================================== */

(() => {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------------
     Page transition
     ------------------------------------------------------------------------ */

  const overlay = document.createElement("div");
  overlay.className = "page-transition";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <div class="page-transition__panel"></div>
    <div class="page-transition__panel"></div>
    <div class="page-transition__panel"></div>
    <span class="page-transition__mark">QINGSU / ARCHIVE</span>
  `;
  document.body.appendChild(overlay);

  let navigating = false;

  const showCurtain = () => {
    overlay.classList.add("is-visible", "is-cover");
    overlay.classList.remove("is-exit");
  };

  const hideCurtain = () => {
    overlay.classList.remove("is-cover");
    overlay.classList.add("is-exit");
    window.setTimeout(() => {
      overlay.classList.remove("is-visible", "is-exit");
    }, 900);
  };

  const introCurtain = () => {
    if (reduced) return;
    overlay.classList.add("is-visible", "is-cover");
    requestAnimationFrame(() => {
      requestAnimationFrame(hideCurtain);
    });
  };

  const transitionTo = (href) => {
    if (navigating) return;
    navigating = true;
    showCurtain();
    window.setTimeout(() => {
      window.location.href = href;
    }, 720);
  };

  const shouldTransition = (link) => {
    if (!link || link.target || link.hasAttribute("download") || link.hasAttribute("data-no-transition")) return false;
    if (/^(mailto:|tel:|javascript:)/i.test(link.getAttribute("href") || "")) return false;
    const raw = link.getAttribute("href") || "";
    if (!raw || raw.startsWith("#")) return false;
    if (/\.(pdf|docx?|xlsx?|pptx?|zip|webp|png|jpe?g|gif|svg|webm|mp4)$/i.test(raw.split("?")[0])) return false;
    let target;
    try {
      target = new URL(link.href, window.location.href);
    } catch {
      return false;
    }
    if (target.origin !== window.location.origin) return false;
    if (target.pathname === window.location.pathname && target.hash) return false;
    return true;
  };

  document.addEventListener("click", (event) => {
    if (reduced || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    if (!shouldTransition(link)) return;
    event.preventDefault();
    transitionTo(link.href);
  });

  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    navigating = false;
    overlay.classList.remove("is-visible", "is-cover", "is-exit");
  });

  /* ------------------------------------------------------------------------
     Line reveal
     ------------------------------------------------------------------------ */

  const headings = [
    ".home-hero h1",
    ".home-section-head h2",
    ".home-closing h2",
    ".quick-card h3",
    ".page-hero h1",
    ".dept-hero h1",
    ".content-section-head h2",
    ".brand-entry h2",
    ".material-detail-copy h1",
    ".footer-title",
  ].join(",");

  const lineObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-line-visible");
          lineObserver.unobserve(entry.target);
        });
      }, { rootMargin: "-8% 0px -18% 0px", threshold: 0.05 })
    : null;

  const makeMask = (nodes, index) => {
    const mask = document.createElement("span");
    mask.className = "line-mask";
    mask.style.setProperty("--line-index", String(index));
    const inner = document.createElement("span");
    inner.className = "line-inner";
    nodes.forEach((node) => inner.appendChild(node));
    mask.appendChild(inner);
    return mask;
  };

  const prepareHeading = (heading) => {
    if (heading.dataset.lineReady === "true") return;
    if (heading.closest(".editor-dialog, .editor-lock, .site-header, .dock, .file-viewer")) return;
    if (heading.classList.contains("line-reveal")) return;

    const children = [...heading.childNodes];
    if (!children.length) return;

    const hasBreak = children.some((node) => node.nodeType === 1 && node.tagName === "BR");
    const spanLines = children.length > 1 && children.every((node) => node.nodeType === 1 && node.tagName === "SPAN");
    const masks = [];

    if (hasBreak) {
      let segment = [];
      children.forEach((node) => {
        if (node.nodeType === 1 && node.tagName === "BR") {
          if (segment.length) masks.push(segment);
          segment = [];
        } else {
          segment.push(node);
        }
      });
      if (segment.length) masks.push(segment);
    } else if (spanLines) {
      children.forEach((node) => masks.push([node]));
    } else {
      masks.push(children);
    }

    if (!masks.length) return;
    heading.dataset.lineReady = "true";
    heading.classList.add("line-reveal");
    heading.replaceChildren(...masks.map((nodes, index) => makeMask(nodes, index)));

    if (reduced || !lineObserver) {
      heading.classList.add("is-line-visible");
    } else {
      lineObserver.observe(heading);
    }
  };

  const initLineReveal = () => {
    document.querySelectorAll(headings).forEach(prepareHeading);
  };

  /* Re-run after a page module or the editor refreshes content. */
  let lineTimer = null;
  const scheduleLines = () => {
    clearTimeout(lineTimer);
    lineTimer = window.setTimeout(initLineReveal, 90);
  };

  if ("MutationObserver" in window) {
    new MutationObserver(scheduleLines).observe(document.body, {
      childList: true,
      subtree: true,
    });
  }

  window.QINGSU.initLineReveal = initLineReveal;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      initLineReveal();
      introCurtain();
    }, { once: true });
  } else {
    initLineReveal();
    introCurtain();
  }
})();
