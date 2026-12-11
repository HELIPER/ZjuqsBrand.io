/* ==========================================================================
   QINGSU — FISHEYE DOCK
   Fixed bottom nav. Each item's scale is a Gaussian function of the cursor's
   horizontal distance to its centre, producing a smooth macOS-like wave.
   ========================================================================== */

(() => {
  "use strict";

  const { url, page } = window.QINGSU;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const icons = {
    home: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 10.5 12 4l8 6.5V20h-5v-6H9v6H4v-9.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1" stroke="currentColor" stroke-width="1.3"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1" stroke="currentColor" stroke-width="1.3"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="5.5" width="16" height="15" rx="2" stroke="currentColor" stroke-width="1.4"/><path d="M8 3v5M16 3v5M4 10h16" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
    layers: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 4 8 4-8 4-8-4 8-4Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="m4 12 8 4 8-4M4 16l8 4 8-4" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="m18.5 15 .8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2Z" fill="currentColor"/></svg>`,
    flag: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 21V4m0 1h11l-1.5 4L17 13H6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
    pencil: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m15.5 5.5 3 3L9 18H6v-3L15.5 5.5Z" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"/><path d="m13.5 7.5 3 3" stroke="currentColor" stroke-width="1.4"/></svg>`,
  };

  const items = [
    { label: "首页", href: "index.html", icon: icons.home, keys: ["home"] },
    { label: "部门工作要求", href: "departments/photography.html", icon: icons.grid, keys: ["department"] },
    { label: "工作日历", href: "calendar.html", icon: icons.calendar, keys: ["calendar"] },
    { label: "素材", href: "materials/index.html", icon: icons.layers, keys: ["materials", "material-category", "material-detail", "learning"] },
    { label: "灵感", href: "inspiration.html", icon: icons.spark, keys: ["inspiration"] },
    { label: "品牌年鉴", href: "brand.html", icon: icons.flag, keys: ["brand"] },
  ];

  const dock = document.createElement("nav");
  dock.className = "dock";
  dock.setAttribute("aria-label", "底部快捷导航");

  dock.innerHTML = items.map((item) => {
    const active = item.keys.includes(page);
    return `<a class="dock__item${active ? " is-active" : ""}" href="${url(item.href)}" data-label="${item.label}"${active ? ' aria-current="page"' : ""}>
      ${item.icon}<span class="sr-only">${item.label}</span>
    </a>`;
  }).join("") + `
    <button class="dock__item dock__item--edit" type="button" data-label="编辑模式" data-editor-open aria-label="打开编辑模式">
      ${icons.pencil}<span class="sr-only">编辑模式</span>
    </button>
  `;

  document.body.appendChild(dock);

  if (reduced) return;

  const nodes = [...dock.querySelectorAll(".dock__item")];
  let raf = 0;
  let pointerX = null;

  const reset = () => {
    nodes.forEach((node) => {
      node.style.setProperty("--dock-scale", "1");
      node.style.setProperty("--dock-lift", "0");
    });
  };

  const render = () => {
    raf = 0;
    if (pointerX === null) return;
    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const distance = Math.abs(pointerX - center);
      const sigma = Math.max(48, rect.width * 1.7);
      const influence = Math.exp(-(distance * distance) / (2 * sigma * sigma));
      const scale = 1 + influence * 0.52;
      const lift = influence * 9;
      node.style.setProperty("--dock-scale", scale.toFixed(3));
      node.style.setProperty("--dock-lift", `${(-lift).toFixed(2)}px`);
    });
  };

  const move = (event) => {
    pointerX = event.clientX;
    if (!raf) raf = requestAnimationFrame(render);
  };

  dock.addEventListener("pointermove", move);
  dock.addEventListener("pointerleave", () => {
    pointerX = null;
    reset();
  });
  dock.addEventListener("pointerdown", move);
})();
