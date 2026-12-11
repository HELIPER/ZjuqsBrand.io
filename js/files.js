/* ==========================================================================
   QINGSU BRAND OPERATIONS — FILE COMPONENTS
   Renders archive rows and owns the shared file preview dialog.
   PDFs and images preview inline; Office files offer metadata + download.
   ========================================================================== */

(() => {
  "use strict";

  const { asset, esc, icons } = window.QINGSU;
  const registry = new Map();
  let dialog = null;

  const isPreviewable = (file) =>
    file.format === "PDF" || /^image\//.test(file.mime || "") || /^video\//.test(file.mime || "");

  const fileActions = (file) => `
    <button class="file-action" type="button" data-file-open="${esc(file.id)}">${isPreviewable(file) ? "预览" : "查看文件"}</button>
    <a class="file-action file-action--download" href="${esc(asset(file.path))}" download>下载</a>
  `;

  /** Return a complete archive list. Register the files for the shared dialog. */
  const renderList = (files = [], options = {}) => {
    files.forEach((file) => registry.set(file.id, file));
    if (!files.length) {
      return `<div class="empty-state">还没有归档文件。把 PDF / Word / Excel 放进 assets/files 后，在 data/content.js 中登记。</div>`;
    }

    return `
      <div class="file-list ${options.light ? "file-list--light" : ""}">
        ${files.map((file) => `
          <article class="file-row ${options.light ? "file-row--light" : ""}">
            <span class="file-type" data-format="${esc(file.format)}">${esc(file.format)}</span>
            <div class="file-copy">
              <h3>${esc(file.title)}</h3>
              <p>${esc(file.description || "")}</p>
            </div>
            <div class="file-meta">
              <span>${esc(file.year || "")}</span>
              <span>${esc(file.category || "")}</span>
              <span>${esc(file.size || "")}</span>
            </div>
            <div class="file-actions">${fileActions(file)}</div>
          </article>
        `).join("")}
      </div>
    `;
  };

  const viewerMarkup = () => `
    <dialog class="file-viewer" id="file-viewer" aria-labelledby="file-viewer-title">
      <div class="file-viewer-shell">
        <header class="file-viewer-head">
          <div>
            <span class="file-viewer-kicker" id="file-viewer-kicker">ARCHIVE FILE</span>
            <h2 id="file-viewer-title">文件</h2>
          </div>
          <button class="file-viewer-close" type="button" data-file-close aria-label="关闭预览">${icons.close}</button>
        </header>
        <div class="file-viewer-body">
          <div class="file-preview" id="file-viewer-preview"></div>
          <aside class="file-aside">
            <div class="file-aside-block">
              <h3>文件说明</h3>
              <p id="file-viewer-description"></p>
            </div>
            <div class="file-aside-meta" id="file-viewer-meta"></div>
          </aside>
        </div>
        <footer class="file-viewer-foot">
          <p id="file-viewer-note">文件路径相对于项目根目录。</p>
          <div class="file-viewer-actions" id="file-viewer-actions"></div>
        </footer>
      </div>
    </dialog>
  `;

  const ensureDialog = () => {
    if (dialog) return dialog;
    document.body.insertAdjacentHTML("beforeend", viewerMarkup());
    dialog = document.getElementById("file-viewer");
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.querySelector("[data-file-close]").addEventListener("click", () => dialog.close());
    return dialog;
  };

  const previewMarkup = (file) => {
    const src = asset(file.path);
    if (file.format === "PDF") {
      return `<iframe src="${esc(src)}#view=FitH" title="${esc(file.title)}" loading="lazy"></iframe>`;
    }
    if (/^image\//.test(file.mime || "")) {
      return `<img src="${esc(src)}" alt="${esc(file.title)}">`;
    }
    if (/^video\//.test(file.mime || "")) {
      return `<video src="${esc(src)}" controls playsinline></video>`;
    }
    return `
      <div class="file-fallback">
        <span class="file-fallback-badge">${esc(file.format || "FILE")}</span>
        <h3>${esc(file.title)}</h3>
        <p>${file.format === "DOCX" ? "Word 文件无法在浏览器内直接排版预览，请下载后使用 Word / WPS 打开。" : "该格式无法内嵌预览，请下载后打开。"}</p>
      </div>
    `;
  };

  const openFile = (file) => {
    if (!file) return;
    ensureDialog();
    document.getElementById("file-viewer-kicker").textContent =
      `${file.format || "FILE"} / ${file.category || "ARCHIVE"}`;
    document.getElementById("file-viewer-title").textContent = file.title;
    document.getElementById("file-viewer-description").textContent = file.description || "暂无说明。";
    document.getElementById("file-viewer-preview").innerHTML = previewMarkup(file);
    document.getElementById("file-viewer-meta").innerHTML = `
      <div><span>格式</span><strong>${esc(file.format || "—")}</strong></div>
      <div><span>年份</span><strong>${esc(file.year || "—")}</strong></div>
      <div><span>分类</span><strong>${esc(file.category || "—")}</strong></div>
      <div><span>大小</span><strong>${esc(file.size || "—")}</strong></div>
    `;
    const src = asset(file.path);
    document.getElementById("file-viewer-actions").innerHTML = `
      <a class="btn btn--ghost btn--small" href="${esc(src)}" target="_blank" rel="noopener">新窗口打开</a>
      <a class="btn btn--solid btn--small" href="${esc(src)}" download>下载文件</a>
    `;
    document.getElementById("file-viewer-note").textContent = isPreviewable(file)
      ? "支持浏览器内预览；如需保留原始排版，请下载文件。"
      : "Office 文件建议下载后打开；页面保留文件信息与来源。";
    if (!dialog.open) dialog.showModal();
  };

  /** Open an image through the same dialog, used by the inspiration wall. */
  const openImage = ({ src, title, description = "", meta = "" }) => {
    ensureDialog();
    document.getElementById("file-viewer-kicker").textContent = "IMAGE / FIELD NOTE";
    document.getElementById("file-viewer-title").textContent = title || "图片";
    document.getElementById("file-viewer-description").textContent = description;
    document.getElementById("file-viewer-preview").innerHTML = `<img src="${esc(asset(src))}" alt="${esc(title || "")}">`;
    document.getElementById("file-viewer-meta").innerHTML = meta
      ? `<div><span>来源</span><strong>${esc(meta)}</strong></div>`
      : "";
    document.getElementById("file-viewer-actions").innerHTML =
      `<a class="btn btn--ghost btn--small" href="${esc(asset(src))}" target="_blank" rel="noopener">新窗口打开</a>`;
    document.getElementById("file-viewer-note").textContent = "图片预览 / 点击新窗口可查看原图。";
    if (!dialog.open) dialog.showModal();
  };

  const bind = () => {
    document.addEventListener("click", (event) => {
      const open = event.target.closest("[data-file-open]");
      if (open) {
        openFile(registry.get(open.dataset.fileOpen));
      }
    });
    ensureDialog();
  };

  window.QINGSU.files = { renderList, openFile, openImage, registry, init: bind };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bind, { once: true });
  } else {
    bind();
  }
})();
