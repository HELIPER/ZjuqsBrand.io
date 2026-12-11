/* ==========================================================================
   QINGSU — HOME DEPARTMENT NAVIGATION
   Exposed-type vertical list in the right half of the hero. A pointer-following
   image preview uses the same damped spring as the navigation reference.
   ========================================================================== */

(() => {
  "use strict";

  const root = document.querySelector("[data-hero-index]");
  if (!root) return;

  const follower = root.querySelector("[data-hero-follower]");
  const windowEl = root.querySelector("[data-hero-window]");
  const images = [...root.querySelectorAll("[data-hero-preview]")];
  const links = [...root.querySelectorAll("[data-hero-nav]")];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const position = { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0, angle: 0, initialized: false };
  const stiffness = 160;
  const damping = 22;
  const tilt = 10;
  let active = -1;
  let frame = 0;
  let previous = 0;

  const move = (event) => {
    const rect = root.getBoundingClientRect();
    position.tx = event.clientX - rect.left;
    position.ty = event.clientY - rect.top;
    if (!position.initialized) {
      position.x = position.tx;
      position.y = position.ty;
      position.initialized = true;
    }
  };

  const setActive = (index) => {
    if (active === index) return;
    active = index;
    root.classList.toggle("is-active", active >= 0);
    windowEl.classList.toggle("visible", active >= 0);
    links.forEach((link, linkIndex) => link.classList.toggle("selected", linkIndex === active));
    images.forEach((image, imageIndex) => image.classList.toggle("current", imageIndex === active));
  };

  const animate = (time) => {
    const dt = Math.min((time - (previous || time)) / 1000, 1 / 30);
    previous = time;
    if (reduced) {
      position.x = position.tx;
      position.y = position.ty;
      position.vx = position.vy = position.angle = 0;
    } else {
      for (let n = 0; n < 3; n += 1) {
        const h = dt / 3;
        position.vx += ((position.tx - position.x) * stiffness - position.vx * damping) * h;
        position.vy += ((position.ty - position.y) * stiffness - position.vy * damping) * h;
        position.x += position.vx * h;
        position.y += position.vy * h;
      }
      const targetAngle = Math.max(-tilt, Math.min(tilt, (position.vx / 1000) * tilt));
      position.angle += (targetAngle - position.angle) * (1 - Math.exp(-12 * dt));
    }
    follower.style.transform = `translate3d(${position.x}px, ${position.y}px, 0) rotate(${position.angle}deg)`;
    frame = requestAnimationFrame(animate);
  };

  root.addEventListener("pointermove", (event) => {
    move(event);
    if (active < 0) {
      const link = event.target.closest("[data-hero-nav]");
      if (link) setActive(Number(link.dataset.heroNav));
    }
  });

  root.addEventListener("pointerleave", () => setActive(-1));

  links.forEach((link, index) => {
    link.addEventListener("pointerenter", (event) => {
      move(event);
      setActive(index);
    });
    link.addEventListener("focus", () => {
      const rect = link.getBoundingClientRect();
      move({ clientX: rect.left + rect.width * 0.65, clientY: rect.top + rect.height / 2 });
      setActive(index);
    });
  });

  root.addEventListener("focusout", (event) => {
    if (!root.contains(event.relatedTarget)) setActive(-1);
  });

  frame = requestAnimationFrame(animate);
  window.addEventListener("pagehide", () => cancelAnimationFrame(frame), { once: true });
})();
