/* ==========================================================================
   QINGSU — 3D TILTED GALLERY
   Homepage visual index. Native JS version of the requested 3D card carousel:
   centre card upright, side cards recede with perspective, drag / wheel / keys.
   ========================================================================== */

(() => {
  "use strict";

  const { asset, esc } = window.QINGSU;
  const stage = document.querySelector("[data-tilt-stage]");
  if (!stage) return;

  const items = [
    { image: "assets/gallery/gallery-1.webp", text: "Bridge" },
    { image: "assets/gallery/gallery-2.webp", text: "Desk Setup" },
    { image: "assets/gallery/gallery-3.webp", text: "Waterfall" },
    { image: "assets/gallery/gallery-4.webp", text: "Strawberries" },
    { image: "assets/gallery/gallery-5.webp", text: "Deep Diving" },
    { image: "assets/gallery/gallery-16.webp", text: "Train Track" },
    { image: "assets/gallery/gallery-17.webp", text: "Santorini" },
    { image: "assets/gallery/gallery-8.webp", text: "Blurry Lights" },
    { image: "assets/gallery/gallery-9.webp", text: "New York" },
    { image: "assets/gallery/gallery-10.webp", text: "Good Boy" },
    { image: "assets/gallery/gallery-21.webp", text: "Coastline" },
    { image: "assets/gallery/gallery-12.webp", text: "Palm Trees" },
  ];

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const countLabel = document.querySelector("[data-tilt-count]");
  let active = 0;
  let drag = null;
  let wheelTimer = null;
  let autoTimer = null;

  stage.tabIndex = 0;
  stage.setAttribute("role", "region");
  stage.setAttribute("aria-roledescription", "carousel");
  stage.setAttribute("aria-label", "青素素材视觉索引");

  stage.innerHTML = items.map((item, index) => `
    <figure class="tilt-card" data-tilt-card="${index}" data-index="${index}">
      <img src="${esc(asset(item.image))}" alt="${esc(item.text)}" loading="lazy" draggable="false">
      <figcaption><span class="tilt-card-index">${String(index + 1).padStart(2, "0")}</span><strong>${esc(item.text)}</strong></figcaption>
    </figure>
  `).join("");

  const cards = [...stage.querySelectorAll("[data-tilt-card]")];

  const layout = () => {
    const half = items.length / 2;
    const mobile = window.innerWidth <= 720;
    const step = mobile ? 102 : 148;
    const depth = mobile ? 68 : 100;
    const rot = mobile ? 13 : 18;

    cards.forEach((card, index) => {
      let offset = index - active;
      if (offset > half) offset -= items.length;
      if (offset < -half) offset += items.length;
      const abs = Math.abs(offset);
      const x = offset * step;
      const z = -abs * depth;
      const rotate = offset * -rot;
      const scale = Math.max(0.62, 1 - abs * 0.055);
      const opacity = abs > 4 ? 0 : Math.max(0, 1 - abs * 0.14);
      const blur = abs > 2 ? Math.min(6, (abs - 2) * 2.2) : 0;

      card.style.transform = `translate(-50%, -50%) translateX(${x}px) translateZ(${z}px) rotateY(${rotate}deg) scale(${scale})`;
      card.style.opacity = String(opacity);
      card.style.filter = `blur(${blur}px) saturate(${Math.max(0.6, 1 - abs * 0.12)})`;
      card.style.zIndex = String(100 - abs);
      card.classList.toggle("is-active", offset === 0);
      card.classList.toggle("is-hidden", abs > 4);
      card.setAttribute("aria-hidden", abs > 1 ? "true" : "false");
    });

    if (countLabel) {
      countLabel.textContent = `${String(active + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}`;
    }
  };

  const go = (delta) => {
    active = (active + delta + items.length) % items.length;
    layout();
    restartAuto();
  };

  const restartAuto = () => {
    clearInterval(autoTimer);
    if (reduced) return;
    autoTimer = setInterval(() => {
      if (document.hidden) return;
      active = (active + 1) % items.length;
      layout();
    }, 6200);
  };

  document.querySelector("[data-tilt-prev]")?.addEventListener("click", () => go(-1));
  document.querySelector("[data-tilt-next]")?.addEventListener("click", () => go(1));

  cards.forEach((card, index) => {
    card.addEventListener("click", () => {
      if (index === active) return;
      let offset = index - active;
      const half = items.length / 2;
      if (offset > half) offset -= items.length;
      if (offset < -half) offset += items.length;
      active = index;
      layout();
      restartAuto();
    });
  });

  stage.addEventListener("pointerdown", (event) => {
    drag = { x: event.clientX, id: event.pointerId };
    stage.setPointerCapture?.(event.pointerId);
    clearInterval(autoTimer);
  });

  stage.addEventListener("pointermove", (event) => {
    if (!drag || drag.id !== event.pointerId) return;
    const delta = event.clientX - drag.x;
    if (Math.abs(delta) < 54) return;
    go(delta > 0 ? -1 : 1);
    drag.x = event.clientX;
  });

  const endDrag = () => {
    drag = null;
    restartAuto();
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  stage.addEventListener("wheel", (event) => {
    if (!event.deltaY && !event.deltaX) return;
    event.preventDefault();
    if (wheelTimer) return;
    wheelTimer = setTimeout(() => { wheelTimer = null; }, 260);
    go((event.deltaY || event.deltaX) > 0 ? 1 : -1);
  }, { passive: false });

  stage.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      go(1);
    }
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      go(-1);
    }
  });

  stage.addEventListener("pointerenter", () => clearInterval(autoTimer));
  stage.addEventListener("pointerleave", restartAuto);

  window.addEventListener("resize", layout, { passive: true });
  layout();
  restartAuto();
})();
