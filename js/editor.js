/* ==========================================================================
   QINGSU BRAND OPERATIONS — INLINE EDITOR
   Loaded on every page. Adds a password-gated edit layer to the normal site:
   - header "编辑" trigger + password dialog
   - contextual edit buttons on materials, calendar and department pages
   - one drawer for materials / calendar / departments / appearance / GitHub
   Saves go through the GitHub Contents API with a token stored only in this
   browser. No separate admin page is needed.
   ========================================================================== */

(() => {
  "use strict";

  const { data: initialData, esc } = window.QINGSU;
  const API_ROOT = "https://api.github.com";
  const SETTINGS_KEY = "qingsu-editor-settings";
  const UNLOCK_KEY = "qingsu-editor-unlocked";
  const PASSWORD_HASH = "91e6cdbec6cb4f1593601bf80acc04abbe663b65776257c8d5b7ed92061cbade";
  const MAX_FILE = 24 * 1024 * 1024;
  const DEFAULT_THEME = {
    fontSans: '"Noto Sans SC", "Geist", "Inter", system-ui, sans-serif',
    fontBrand: '"Geist", "Noto Sans SC", "Inter", system-ui, sans-serif',
    fontDisplay: '"Noto Serif SC", "Songti SC", "SimSun", serif',
    accent: "#d8ff63",
  };
  const FONT_OPTIONS = [
    { label: "思源宋体 / Noto Serif SC", value: '"Noto Serif SC", "Songti SC", "SimSun", serif' },
    { label: "思源黑体 / Noto Sans SC", value: '"Noto Sans SC", "Geist", "Inter", system-ui, sans-serif' },
    { label: "Geist / 几何无衬线", value: '"Geist", "Noto Sans SC", "Inter", system-ui, sans-serif' },
    { label: "系统默认", value: 'system-ui, -apple-system, "Segoe UI", sans-serif' },
  ];
  const MIME_BY_EXT = {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    xls: "application/vnd.ms-excel",
    xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    ppt: "application/vnd.ms-powerpoint",
    pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    zip: "application/zip",
    txt: "text/plain",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
    webp: "image/webp",
    gif: "image/gif",
    svg: "image/svg+xml",
    avif: "image/avif",
  };

  const $ = (id) => document.getElementById(id);
  const state = {
    settings: { owner: "HELIPER", repo: "ZjuqsBrand.io", branch: "main", token: "" },
    unlocked: false,
    tab: "material",
    pending: null,
    editingMaterialId: null,
    editingEventId: null,
    editingDeptId: null,
    newMaterialFiles: [],
    newDeptFiles: [],
    materialImage: null,
    deptImage: null,
  };
  let toastTimer = null;

  /* ------------------------------------------------------------------------
     Utilities
     ------------------------------------------------------------------------ */

  const extOf = (name) => {
    const match = String(name || "").toLowerCase().match(/\.([a-z0-9]+)$/);
    return match ? match[1] : "bin";
  };
  const mimeOf = (file) => file.type || MIME_BY_EXT[extOf(file.name)] || "application/octet-stream";
  const formatOf = (ext) => String(ext || "FILE").toUpperCase();
  const sizeLabel = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  };
  const safeName = (name) =>
    String(name || "file")
      .normalize("NFKD")
      .replace(/[^\w.\-\u4e00-\u9fa5]+/g, "-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "");
  const slug = (value) =>
    String(value || "item")
      .toLowerCase()
      .replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-")
      .replace(/^-|-$/g, "") || "item";
  const encodePath = (path) => String(path).split("/").map(encodeURIComponent).join("/");

  const bytesToBase64 = (bytes) => {
    let binary = "";
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    return btoa(binary);
  };
  const decodeBase64 = (value) => {
    const binary = atob(String(value || "").replace(/\s/g, ""));
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  };
  const readFile = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(new Uint8Array(reader.result));
      reader.onerror = () => reject(new Error(`无法读取文件：${file.name}`));
      reader.readAsArrayBuffer(file);
    });

  const showToast = (message, type = "ok") => {
    const toast = $("editor-toast");
    if (!toast) return;
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.toggle("is-error", type === "error");
    toast.classList.add("is-visible");
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3600);
  };

  const setStatus = (id, message, type = "") => {
    const element = typeof id === "string" ? $(id) : id;
    if (!element) return;
    element.textContent = message;
    element.classList.toggle("is-ok", type === "ok");
    element.classList.toggle("is-error", type === "error");
  };

  const setBusy = (id, busy, label) => {
    const button = typeof id === "string" ? $(id) : id;
    if (!button) return;
    if (busy) {
      button.dataset.label = button.textContent;
      button.textContent = label || "处理中…";
      button.disabled = true;
    } else {
      button.textContent = button.dataset.label || button.textContent;
      button.disabled = false;
    }
  };

  const applyThemeValues = (theme, root = document.documentElement) => {
    const value = { ...DEFAULT_THEME, ...(theme || {}) };
    root.style.setProperty("--font-sans", value.fontSans);
    root.style.setProperty("--font-brand", value.fontBrand);
    root.style.setProperty("--font-display", value.fontDisplay);
    if (/^#[0-9a-f]{6}$/i.test(value.accent || "")) {
      root.style.setProperty("--lime", value.accent);
      root.style.setProperty("--lime-soft", `color-mix(in srgb, ${value.accent} 72%, white)`);
    }
  };

  const today = () => {
    const date = new Date();
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  };

  /* ------------------------------------------------------------------------
     GitHub API + data commits
     ------------------------------------------------------------------------ */

  const readSettings = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "{}");
      state.settings = { ...state.settings, ...saved };
    } catch {
      // localStorage can be unavailable; keep defaults.
    }
    if (!$("ed-gh-owner")) return;
    $("ed-gh-owner").value = state.settings.owner;
    $("ed-gh-repo").value = state.settings.repo;
    $("ed-gh-branch").value = state.settings.branch;
    $("ed-gh-token").value = state.settings.token;
  };

  const saveSettings = () => {
    if (!$("ed-gh-owner")) return;
    state.settings.owner = $("ed-gh-owner").value.trim();
    state.settings.repo = $("ed-gh-repo").value.trim();
    state.settings.branch = $("ed-gh-branch").value.trim() || "main";
    state.settings.token = $("ed-gh-token").value.trim();
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
    } catch {
      // session-only fallback
    }
  };

  const ensureConnection = () => {
    saveSettings();
    if (!state.settings.owner || !state.settings.repo || !state.settings.branch) {
      throw new Error("请先在“连接”里填写仓库所有者、仓库名和分支。");
    }
    if (!state.settings.token) {
      throw new Error("请先在“连接”里填写 GitHub Token。");
    }
  };

  const request = async (path, options = {}, allow404 = false) => {
    if (!state.settings.token) throw new Error("请先在“连接”里填写 GitHub Token。");
    const response = await fetch(
      `${API_ROOT}/repos/${state.settings.owner}/${state.settings.repo}${path}`,
      {
        ...options,
        headers: {
          Authorization: `Bearer ${state.settings.token}`,
          Accept: "application/vnd.github+json",
          "X-GitHub-Api-Version": "2022-11-28",
          ...(options.headers || {}),
        },
      }
    );
    if (response.status === 404 && allow404) return null;
    const text = await response.text();
    if (!response.ok) {
      let message = text;
      try {
        const parsed = JSON.parse(text);
        message = parsed.message || text;
      } catch {
        // raw text
      }
      throw new Error(`${response.status} ${message}`);
    }
    return text ? JSON.parse(text) : null;
  };

  const getFile = async (path, allow404 = false) => {
    const record = await request(
      `/contents/${encodePath(path)}?ref=${encodeURIComponent(state.settings.branch)}`,
      {},
      allow404
    );
    if (!record) return null;
    return { path, sha: record.sha, text: decodeBase64(record.content) };
  };

  const putFile = async (path, bytes, message, sha = "") => {
    const body = { message, content: bytesToBase64(bytes), branch: state.settings.branch };
    if (sha) body.sha = sha;
    return request(`/contents/${encodePath(path)}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  };

  const uploadBinary = async (path, file, message) => {
    if (file.size > MAX_FILE) throw new Error(`文件超过 24 MB：${file.name}`);
    const existing = await getFile(path, true);
    await putFile(path, await readFile(file), message, existing?.sha || "");
    return path;
  };

  const parseContent = (text) => {
    const marker = "window.QINGSU_DATA";
    const markerIndex = text.indexOf(marker);
    if (markerIndex < 0) throw new Error("data/content.js 中找不到 window.QINGSU_DATA。");
    const start = text.indexOf("{", markerIndex);
    const end = text.lastIndexOf("};");
    if (start < 0 || end < start) throw new Error("data/content.js 的 JSON 结构无法识别。");
    return { prefix: text.slice(0, start), data: JSON.parse(text.slice(start, end + 1)), suffix: text.slice(end + 1) };
  };

  const serializeContent = (parsed, data) =>
    `${parsed.prefix}${JSON.stringify(data, null, 2)}${parsed.suffix}`;

  const commitData = async (mutator, message) => {
    const remote = await getFile("data/content.js");
    const parsed = parseContent(remote.text);
    mutator(parsed.data);
    await putFile(
      "data/content.js",
      new TextEncoder().encode(serializeContent(parsed, parsed.data)),
      message,
      remote.sha
    );
    Object.assign(window.QINGSU.data, parsed.data);
    return window.QINGSU.data;
  };

  /* ------------------------------------------------------------------------
     Password gate
     ------------------------------------------------------------------------ */

  const hashPassword = async (value) => {
    const bytes = new TextEncoder().encode(value);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  };

  const applyUnlocked = (unlocked) => {
    state.unlocked = unlocked;
    document.body.classList.toggle("editor-on", unlocked);
    const trigger = document.querySelector("[data-editor-open]");
    if (trigger) trigger.textContent = unlocked ? "编辑中" : "编辑";
    try {
      if (unlocked) sessionStorage.setItem(UNLOCK_KEY, "1");
      else sessionStorage.removeItem(UNLOCK_KEY);
    } catch {
      // sessionStorage can be blocked; the current tab still works.
    }
  };

  const openGate = (pending = null) => {
    state.pending = pending || state.pending;
    const dialog = $("editor-lock");
    if (!dialog) return;
    $("editor-password").value = "";
    setStatus("editor-lock-status", "");
    if (!dialog.open) dialog.showModal();
    setTimeout(() => $("editor-password").focus(), 50);
  };

  const unlock = async () => {
    const password = $("editor-password").value;
    if (!password) {
      setStatus("editor-lock-status", "请输入密码。", "error");
      return;
    }
    const digest = await hashPassword(password);
    if (digest !== PASSWORD_HASH) {
      setStatus("editor-lock-status", "密码不正确。", "error");
      return;
    }
    $("editor-lock").close();
    applyUnlocked(true);
    const pending = state.pending;
    state.pending = null;
    openDrawer(pending?.tab || "material", pending?.context || null);
  };

  const lockEditor = () => {
    applyUnlocked(false);
    const dialog = $("editor-dialog");
    if (dialog?.open) dialog.close();
    showToast("已退出编辑模式。");
  };

  /* ------------------------------------------------------------------------
     Drawer markup
     ------------------------------------------------------------------------ */

  const drawerMarkup = `
    <dialog class="editor-dialog" id="editor-dialog">
      <div class="editor-shell">
        <header class="editor-head">
          <div><span class="editor-kicker">QINGSU / EDIT MODE</span><h2>编辑模式</h2></div>
          <div class="editor-head-actions">
            <button class="editor-icon-btn" type="button" data-editor-lock title="退出编辑">⏻</button>
            <button class="editor-icon-btn" type="button" data-editor-close title="关闭">×</button>
          </div>
        </header>
        <nav class="editor-tabs" aria-label="编辑模块">
          <button class="editor-tab is-active" type="button" data-editor-tab="material">素材</button>
          <button class="editor-tab" type="button" data-editor-tab="home">首页</button>
          <button class="editor-tab" type="button" data-editor-tab="calendar">日历</button>
          <button class="editor-tab" type="button" data-editor-tab="department">部门</button>
          <button class="editor-tab" type="button" data-editor-tab="appearance">外观</button>
          <button class="editor-tab" type="button" data-editor-tab="connection">连接</button>
        </nav>
        <div class="editor-body">

          <section class="editor-panel is-active" data-editor-panel="material">
            <div class="admin-card">
              <div class="admin-card-head">
                <div><span class="admin-kicker">MATERIAL</span><h2>素材上传 / 修改</h2></div>
                <div class="admin-inline">
                  <select id="ed-m-select" aria-label="选择素材"></select>
                  <button class="btn btn--ghost btn--small" type="button" id="ed-m-new">新建</button>
                </div>
              </div>
              <p class="editor-note">选择已有素材会载入内容。保存会更新 GitHub 上的 data/content.js；新素材自动生成 ID。</p>
              <div class="admin-form-grid admin-form-grid--3">
                <label>素材 ID<input id="ed-m-id" type="text" readonly placeholder="自动生成"></label>
                <label>标题<input id="ed-m-title" type="text" placeholder="素材标题"></label>
                <label>年份<input id="ed-m-year" type="number" min="1990" max="2100"></label>
              </div>
              <div class="admin-form-grid admin-form-grid--3">
                <label>类型<select id="ed-m-type"><option>海报</option><option>推文</option><option>物料</option></select></label>
                <label>归属部门<select id="ed-m-dept"><option value="poster">海报组</option><option value="social">推文组</option><option value="inside">内建组</option><option value="photography">摄影组</option></select></label>
                <label>授权说明<input id="ed-m-license" type="text"></label>
              </div>
              <div class="admin-form-grid admin-form-grid--2">
                <label>短说明<textarea id="ed-m-description" rows="2"></textarea></label>
                <label>标签（逗号分隔）<input id="ed-m-tags" type="text"></label>
              </div>
              <label>详细内容<textarea id="ed-m-content" rows="5"></textarea></label>
              <div class="admin-subhead"><span>作者</span></div>
              <div class="admin-form-grid admin-form-grid--2">
                <label>作者 / 小组<input id="ed-m-author-name" type="text"></label>
                <label>角色<input id="ed-m-author-role" type="text"></label>
                <label>邮箱<input id="ed-m-author-email" type="email"></label>
                <label>作者说明<input id="ed-m-author-bio" type="text"></label>
              </div>
              <div class="admin-subhead"><span>图片</span></div>
              <div class="admin-form-grid admin-form-grid--3">
                <label>图片路径<input id="ed-m-image-path" type="text" placeholder="留空自动生成" spellcheck="false"></label>
                <label>替代文字<input id="ed-m-image-alt" type="text"></label>
                <label>上传 / 替换<input id="ed-m-image" type="file" accept="image/*"></label>
              </div>
              <div class="editor-image-preview" id="ed-m-image-preview"><span>图片预览</span></div>
              <div class="admin-subhead"><span>作者文件</span></div>
              <div class="admin-existing-files" id="ed-m-existing-files"></div>
              <label>新增文件（可多选）<input id="ed-m-files" type="file" multiple></label>
              <div class="admin-file-list" id="ed-m-new-files"></div>
              <div class="editor-actions">
                <button class="btn btn--solid btn--small" type="button" id="ed-m-save">保存到 GitHub</button>
                <button class="btn btn--ghost btn--small" type="button" id="ed-m-reset">清空</button>
                <span class="editor-status" id="ed-m-status"></span>
              </div>
            </div>
          </section>

          <section class="editor-panel" data-editor-panel="home">
            <div class="admin-card">
              <div class="admin-card-head">
                <div><span class="admin-kicker">HOMEPAGE</span><h2>首页内容</h2></div>
              </div>
              <p class="editor-note">修改首屏标题、介绍，以及部门、素材、结束区的标题和说明。保存后刷新首页生效。</p>
              <div class="admin-form-grid admin-form-grid--2">
                <label>首屏眉标<input id="ed-h-kicker" type="text"></label>
                <label>地点<input id="ed-h-location" type="text"></label>
              </div>
              <label>首屏标题（每行一句）<textarea id="ed-h-title" rows="3"></textarea></label>
              <label>首屏介绍<textarea id="ed-h-intro" rows="3"></textarea></label>
              <div class="admin-form-grid admin-form-grid--2">
                <label>部门区标题<textarea id="ed-h-dept-title" rows="2"></textarea></label>
                <label>部门区说明<textarea id="ed-h-dept-lead" rows="2"></textarea></label>
              </div>
              <div class="admin-form-grid admin-form-grid--2">
                <label>快速入口标题<input id="ed-h-quick-title" type="text"></label>
                <label>快速入口说明<textarea id="ed-h-lead" rows="2"></textarea></label>
              </div>
              <div class="admin-form-grid admin-form-grid--2">
                <label>素材索引标题<input id="ed-h-visual-title" type="text"></label>
                <label>素材索引说明<textarea id="ed-h-visual-lead" rows="2"></textarea></label>
              </div>
              <label>结束区标题（换行分段）<textarea id="ed-h-closing-title" rows="2"></textarea></label>
              <label>结束区正文<textarea id="ed-h-closing-text" rows="2"></textarea></label>
              <div class="editor-actions">
                <button class="btn btn--solid btn--small" type="button" id="ed-h-save">保存首页内容</button>
                <span class="editor-status" id="ed-h-status"></span>
              </div>
            </div>
          </section>

          <section class="editor-panel" data-editor-panel="calendar">
            <div class="admin-card">
              <div class="admin-card-head">
                <div><span class="admin-kicker">CALENDAR</span><h2>工作日历</h2></div>
                <div class="admin-inline">
                  <select id="ed-c-select" aria-label="选择安排"></select>
                  <button class="btn btn--ghost btn--small" type="button" id="ed-c-new">新建</button>
                </div>
              </div>
              <p class="editor-note">日期、时间、小组和状态会写入 data.calendar，保存后日历立即重新渲染。</p>
              <div class="admin-form-grid admin-form-grid--3">
                <label>日期<input id="ed-c-date" type="date"></label>
                <label>时间<input id="ed-c-time" type="time"></label>
                <label>状态<select id="ed-c-state"><option>待办</option><option>进行中</option><option>已完成</option></select></label>
              </div>
              <div class="admin-form-grid admin-form-grid--2">
                <label>标题<input id="ed-c-title" type="text"></label>
                <label>小组<select id="ed-c-dept"></select></label>
              </div>
              <label>备注<textarea id="ed-c-note" rows="3"></textarea></label>
              <div class="editor-actions">
                <button class="btn btn--solid btn--small" type="button" id="ed-c-save">保存安排</button>
                <button class="btn btn--quiet btn--small" type="button" id="ed-c-delete">删除这条</button>
                <button class="btn btn--ghost btn--small" type="button" id="ed-c-reset">清空</button>
                <span class="editor-status" id="ed-c-status"></span>
              </div>
            </div>
          </section>

          <section class="editor-panel" data-editor-panel="department">
            <div class="admin-card">
              <div class="admin-card-head">
                <div><span class="admin-kicker">DEPARTMENT</span><h2>部门工作内容</h2></div>
                <select id="ed-d-select" aria-label="选择部门"></select>
              </div>
              <p class="editor-note">可修改部门介绍、节奏、交付范围、日常要求、成员、封面和归档文件。</p>
              <div class="admin-form-grid admin-form-grid--2">
                <label>名称<input id="ed-d-name" type="text"></label>
                <label>英文名<input id="ed-d-en" type="text"></label>
                <label>一句话<input id="ed-d-tagline" type="text"></label>
                <label>协作节奏<input id="ed-d-cadence" type="text"></label>
              </div>
              <label>部门介绍<textarea id="ed-d-description" rows="3"></textarea></label>
              <div class="admin-form-grid admin-form-grid--2">
                <label>交付范围（逗号分隔）<input id="ed-d-deliverables" type="text"></label>
                <label>封面替代文字<input id="ed-d-image-alt" type="text"></label>
              </div>
              <label>日常要求（每行一条）<textarea id="ed-d-requirements" rows="6"></textarea></label>
              <label>成员（每行：姓名 | 角色 | 邮箱 | 微信 | 简介）<textarea id="ed-d-members" class="editor-members" rows="5"></textarea></label>
              <div class="admin-subhead"><span>封面图</span></div>
              <div class="admin-form-grid admin-form-grid--3">
                <label>图片路径<input id="ed-d-image-path" type="text" spellcheck="false"></label>
                <label>上传 / 替换<input id="ed-d-image" type="file" accept="image/*"></label>
              </div>
              <div class="editor-image-preview" id="ed-d-image-preview"><span>封面预览</span></div>
              <div class="admin-subhead"><span>部门文件</span></div>
              <div class="admin-existing-files" id="ed-d-existing-files"></div>
              <label>新增文件（可多选）<input id="ed-d-files" type="file" multiple></label>
              <div class="admin-file-list" id="ed-d-new-files"></div>
              <div class="editor-actions">
                <button class="btn btn--solid btn--small" type="button" id="ed-d-save">保存部门</button>
                <span class="editor-status" id="ed-d-status"></span>
              </div>
            </div>
          </section>

          <section class="editor-panel" data-editor-panel="appearance">
            <div class="admin-card">
              <div class="admin-card-head"><div><span class="admin-kicker">TYPOGRAPHY &amp; COLOR</span><h2>字体与强调色</h2></div></div>
              <p class="editor-note">字体来自页面已加载的 Google Fonts；新增字体需要同步修改 HTML 字体链接和 js/editor.js 的 FONT_OPTIONS。</p>
              <div class="admin-form-grid admin-form-grid--3">
                <label>正文 / 界面<select id="ed-t-font-sans"></select></label>
                <label>标题<select id="ed-t-font-display"></select></label>
                <label>英文 / 标签<select id="ed-t-font-brand"></select></label>
              </div>
              <div class="admin-form-grid admin-form-grid--2">
                <label>强调色<input id="ed-t-accent" type="color" value="#d8ff63"></label>
                <label>HEX<input id="ed-t-accent-text" type="text" value="#d8ff63" spellcheck="false"></label>
              </div>
              <div class="editor-actions"><button class="btn btn--solid btn--small" type="button" id="ed-t-save">保存字体与颜色</button><span class="editor-status" id="ed-t-status"></span></div>

              <div class="admin-subhead"><span>网页图片替换</span></div>
              <div class="admin-quick" id="ed-i-quick"></div>
              <div class="admin-form-grid admin-form-grid--2">
                <label>图片路径<input id="ed-i-path" type="text" placeholder="assets/brand/hero.webp" spellcheck="false"></label>
                <label>上传新图片<input id="ed-i-file" type="file" accept="image/*"></label>
                <label>同时设为<select id="ed-i-use"><option value="none">只替换文件</option><option value="home">首页首屏</option><option value="photography">摄影组封面</option><option value="social">推文组封面</option><option value="poster">海报组封面</option><option value="inside">内建组封面</option></select></label>
              </div>
              <div class="editor-image-preview" id="ed-i-preview"><span>图片预览</span></div>
              <div class="editor-actions"><button class="btn btn--solid btn--small" type="button" id="ed-i-save">上传并保存</button><span class="editor-status" id="ed-i-status"></span></div>
            </div>
          </section>

          <section class="editor-panel" data-editor-panel="connection">
            <div class="admin-card">
              <div class="admin-card-head"><div><span class="admin-kicker">GITHUB</span><h2>连接仓库</h2></div><span class="admin-badge" id="ed-gh-badge">未连接</span></div>
              <p class="editor-note">Token 只保存在当前浏览器 localStorage，不会写入仓库。使用 fine-grained token，仅给本仓库 Contents 读写权限。</p>
              <div class="admin-form-grid admin-form-grid--4">
                <label>所有者<input id="ed-gh-owner" type="text" spellcheck="false"></label>
                <label>仓库<input id="ed-gh-repo" type="text" spellcheck="false"></label>
                <label>分支<input id="ed-gh-branch" type="text" spellcheck="false"></label>
                <label>Token<input id="ed-gh-token" type="password" autocomplete="off" spellcheck="false"></label>
              </div>
              <div class="editor-actions">
                <button class="btn btn--solid btn--small" type="button" id="ed-gh-save">保存设置</button>
                <button class="btn btn--ghost btn--small" type="button" id="ed-gh-test">测试连接</button>
                <button class="btn btn--quiet btn--small" type="button" id="ed-gh-forget">清除 Token</button>
                <a class="text-link" href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">创建 Token ↗</a>
              </div>
              <p class="editor-status" id="ed-gh-status"></p>
            </div>
          </section>

        </div>
      </div>
    </dialog>
    <dialog class="editor-lock" id="editor-lock">
      <form class="editor-lock-form" id="editor-lock-form" autocomplete="off">
        <span class="editor-kicker">PRIVATE EDIT</span>
        <h2>输入编辑密码</h2>
        <p>进入后可以在正常页面里直接修改素材、日历和部门内容。</p>
        <input id="editor-password" type="password" placeholder="编辑密码" autocomplete="off">
        <div class="editor-lock-actions">
          <button class="btn btn--solid btn--small" type="submit">进入编辑</button>
          <button class="btn btn--ghost btn--small" type="button" data-editor-lock-cancel>取消</button>
        </div>
        <p class="editor-status" id="editor-lock-status"></p>
      </form>
    </dialog>
    <div class="editor-toast" id="editor-toast" role="status" aria-live="polite"></div>
  `;

  const mountDrawer = () => {
    const holder = document.createElement("div");
    holder.innerHTML = drawerMarkup;
    while (holder.firstChild) document.body.appendChild(holder.firstChild);
  };

  /* ------------------------------------------------------------------------
     Tabs / open / close
     ------------------------------------------------------------------------ */

  const switchTab = (name) => {
    state.tab = name;
    document.querySelectorAll("[data-editor-tab]").forEach((button) => {
      button.classList.toggle("is-active", button.dataset.editorTab === name);
    });
    document.querySelectorAll("[data-editor-panel]").forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.editorPanel === name);
    });
  };

  const openDrawer = (tab = "material", context = null) => {
    if (!state.unlocked) {
      openGate({ tab, context });
      return;
    }
    const dialog = $("editor-dialog");
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    switchTab(tab);
    if (tab === "material") {
      if (context?.materialId) {
        const material = (window.QINGSU.data.materials || []).find((item) => item.id === context.materialId);
        if (material) fillMaterial(material);
      } else if (context?.fresh) {
        resetMaterial();
      }
    }
    if (tab === "calendar") {
      if (context?.eventId) fillEvent(context.eventId);
      else if (context?.fresh) resetEvent();
    }
    if (tab === "home") fillHome();
    if (tab === "department") {
      const id = typeof context === "string" ? context : context?.departmentId;
      if (id) fillDepartment(id);
    }
  };

  const closeDrawer = () => {
    const dialog = $("editor-dialog");
    if (dialog?.open) dialog.close();
  };

  /* ------------------------------------------------------------------------
     Material editor
     ------------------------------------------------------------------------ */

  const renderMaterialOptions = (selected = state.editingMaterialId) => {
    const select = $("ed-m-select");
    const materials = [...(window.QINGSU.data.materials || [])].sort((a, b) => {
      const year = String(b.year || "").localeCompare(String(a.year || ""));
      return year || String(a.title || "").localeCompare(String(b.title || ""), "zh-CN");
    });
    select.innerHTML = [
      '<option value="">新建素材</option>',
      ...materials.map((material) =>
        `<option value="${esc(material.id)}">${esc(material.title)} · ${esc(material.id)}</option>`
      ),
    ].join("");
    select.value = selected || "";
  };

  const renderExistingFiles = (mountId, files) => {
    const mount = $(mountId);
    mount.innerHTML = "";
    if (!files || !files.length) {
      const empty = document.createElement("span");
      empty.className = "admin-muted";
      empty.textContent = "当前没有文件。";
      mount.appendChild(empty);
      return;
    }
    files.forEach((file) => {
      const label = document.createElement("label");
      label.className = "admin-file-row";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = true;
      checkbox.dataset.existingFile = file.id;
      const title = document.createElement("strong");
      title.textContent = file.title || file.id;
      const meta = document.createElement("span");
      meta.textContent = `${file.format || ""} · ${file.size || ""}`;
      label.append(checkbox, title, meta);
      mount.appendChild(label);
    });
  };

  const renderNewFiles = (mountId, files) => {
    $(mountId).innerHTML = files
      .map((file) => `<span>${esc(file.name)} · ${esc(sizeLabel(file.size))}</span>`)
      .join("");
  };

  const preview = (mountId, path, file) => {
    const mount = $(mountId);
    mount.innerHTML = "";
    const src = file ? URL.createObjectURL(file) : path ? window.QINGSU.asset(path) : "";
    if (!src) {
      mount.innerHTML = "<span>图片预览</span>";
      return;
    }
    const image = document.createElement("img");
    image.alt = "预览";
    image.src = src;
    image.onerror = () => {
      mount.innerHTML = `<span>暂时无法预览：${esc(path || "")}</span>`;
    };
    mount.appendChild(image);
  };

  const resetMaterial = () => {
    state.editingMaterialId = null;
    state.newMaterialFiles = [];
    $("ed-m-id").value = "";
    $("ed-m-title").value = "";
    $("ed-m-year").value = String(new Date().getFullYear());
    $("ed-m-type").value = "海报";
    $("ed-m-dept").value = "poster";
    $("ed-m-license").value = "内部展示 / 已授权";
    $("ed-m-description").value = "";
    $("ed-m-content").value = "";
    $("ed-m-tags").value = "";
    $("ed-m-author-name").value = "";
    $("ed-m-author-role").value = "";
    $("ed-m-author-email").value = "";
    $("ed-m-author-bio").value = "";
    $("ed-m-image-path").value = "";
    $("ed-m-image-alt").value = "";
    $("ed-m-image").value = "";
    $("ed-m-files").value = "";
    renderExistingFiles("ed-m-existing-files", []);
    renderNewFiles("ed-m-new-files", []);
    preview("ed-m-image-preview", "", null);
    setStatus("ed-m-status", "");
    $("ed-m-select").value = "";
  };

  const fillMaterial = (material) => {
    if (!material) {
      resetMaterial();
      return;
    }
    state.editingMaterialId = material.id;
    state.newMaterialFiles = [];
    $("ed-m-id").value = material.id;
    $("ed-m-title").value = material.title || "";
    $("ed-m-year").value = material.year || String(new Date().getFullYear());
    $("ed-m-type").value = material.type || "海报";
    $("ed-m-dept").value = material.dept || "poster";
    $("ed-m-license").value = material.license || "内部展示 / 已授权";
    $("ed-m-description").value = material.description || "";
    $("ed-m-content").value = material.content || "";
    $("ed-m-tags").value = (material.tags || []).join(", ");
    $("ed-m-author-name").value = material.author?.name || "";
    $("ed-m-author-role").value = material.author?.role || "";
    $("ed-m-author-email").value = material.author?.email || "";
    $("ed-m-author-bio").value = material.author?.bio || "";
    $("ed-m-image-path").value = material.image || "";
    $("ed-m-image-alt").value = material.imageAlt || "";
    $("ed-m-image").value = "";
    $("ed-m-files").value = "";
    renderExistingFiles("ed-m-existing-files", material.files || []);
    renderNewFiles("ed-m-new-files", []);
    preview("ed-m-image-preview", material.image || "", null);
    setStatus("ed-m-status", `正在编辑 ${material.id}`);
    $("ed-m-select").value = material.id;
  };

  const nextMaterialId = (materials) => {
    const numbers = materials
      .map((material) => String(material.id || "").match(/^mat-(\d+)$/i))
      .filter(Boolean)
      .map((match) => Number(match[1]));
    return `mat-${String(numbers.length ? Math.max(...numbers) + 1 : 1).padStart(3, "0")}`;
  };

  const uploadAuthorFiles = async (prefix, year) => {
    const uploaded = [];
    for (const file of state.newMaterialFiles) {
      const path = `assets/files/${slug(prefix)}-${Date.now()}-${safeName(file.name)}`;
      await uploadBinary(path, file, `Upload author file ${file.name}`);
      uploaded.push({
        id: `file-${Date.now()}-${uploaded.length + 1}`,
        title: file.name.replace(/\.[^.]+$/, ""),
        category: "项目文件",
        year: String(year),
        format: formatOf(extOf(file.name)),
        mime: mimeOf(file),
        path,
        size: sizeLabel(file.size),
        description: "",
      });
    }
    return uploaded;
  };

  const saveMaterial = async () => {
    const button = $("ed-m-save");
    try {
      ensureConnection();
      const title = $("ed-m-title").value.trim();
      if (!title) throw new Error("请填写素材标题。");
      setBusy(button, true, "正在保存…");
      setStatus("ed-m-status", "正在读取 GitHub 数据…");

      const remote = await getFile("data/content.js");
      const parsed = parseContent(remote.text);
      const data = parsed.data;
      data.materials = data.materials || [];
      const index = state.editingMaterialId
        ? data.materials.findIndex((item) => item.id === state.editingMaterialId)
        : -1;
      const existing = index >= 0 ? data.materials[index] : null;
      const id = state.editingMaterialId || nextMaterialId(data.materials);

      let imagePath = $("ed-m-image-path").value.trim().replace(/^\/+/, "");
      const imageFile = $("ed-m-image").files?.[0] || null;
      if (imageFile) {
        const ext = extOf(imageFile.name);
        if (!imagePath) imagePath = `assets/materials/${slug(id)}.${ext}`;
        else if (!/\.[a-z0-9]+$/i.test(imagePath)) imagePath = `${imagePath}.${ext}`;
        else if (!imagePath.toLowerCase().endsWith(`.${ext}`)) imagePath = imagePath.replace(/\.[a-z0-9]+$/i, `.${ext}`);
        setStatus("ed-m-status", "正在上传素材图片…");
        await uploadBinary(imagePath, imageFile, `Upload material image ${id}`);
      }
      if (!imagePath) throw new Error("请上传图片，或填写已有图片路径。");

      const checked = new Set(
        [...document.querySelectorAll("#ed-m-existing-files input[data-existing-file]:checked")]
          .map((input) => input.dataset.existingFile)
      );
      const existingFiles = existing ? (existing.files || []).filter((file) => checked.has(file.id)) : [];
      const year = String($("ed-m-year").value || new Date().getFullYear());
      const newFiles = await uploadAuthorFiles(id, year);

      const material = {
        ...(existing || {}),
        id,
        title,
        type: $("ed-m-type").value,
        year,
        dept: $("ed-m-dept").value,
        image: imagePath,
        imageAlt: $("ed-m-image-alt").value.trim() || existing?.imageAlt || title,
        description: $("ed-m-description").value.trim(),
        tags: $("ed-m-tags").value.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean),
        link: existing?.link || "",
        author: {
          name: $("ed-m-author-name").value.trim() || "青素品牌运营部",
          role: $("ed-m-author-role").value.trim(),
          email: $("ed-m-author-email").value.trim(),
          bio: $("ed-m-author-bio").value.trim(),
        },
        files: [...existingFiles, ...newFiles],
        content: $("ed-m-content").value.trim(),
        license: $("ed-m-license").value.trim() || "内部展示 / 已授权",
      };
      if (index >= 0) data.materials[index] = material;
      else data.materials.push(material);

      setStatus("ed-m-status", "正在提交 data/content.js…");
      await putFile(
        "data/content.js",
        new TextEncoder().encode(serializeContent(parsed, data)),
        `Update material ${id}: ${title}`,
        remote.sha
      );
      Object.assign(window.QINGSU.data, data);
      renderMaterialOptions(id);
      fillMaterial(material);
      setStatus("ed-m-status", `已保存 ${id}。GitHub Pages 约 1–2 分钟后更新。`, "ok");
      showToast(`素材 ${id} 已保存。`);
      if (window.QINGSU.refreshMaterials) window.QINGSU.refreshMaterials();
    } catch (error) {
      setStatus("ed-m-status", `保存失败：${error.message}`, "error");
      showToast(`保存失败：${error.message}`, "error");
    } finally {
      setBusy(button, false);
    }
  };

  /* ------------------------------------------------------------------------
     Homepage copy editor
     ------------------------------------------------------------------------ */

  const fillHome = () => {
    const data = window.QINGSU.data;
    const meta = data.meta || {};
    const home = data.home || {};
    $("ed-h-kicker").value = meta.heroKicker || "";
    $("ed-h-location").value = meta.location || "";
    $("ed-h-title").value = Array.isArray(meta.heroTitle) ? meta.heroTitle.join("\n") : (meta.heroTitle || "");
    $("ed-h-intro").value = meta.heroIntro || "";
    $("ed-h-dept-title").value = home.departmentTitle || "";
    $("ed-h-dept-lead").value = home.departmentLead || "";
    $("ed-h-quick-title").value = home.quickTitle || "";
    $("ed-h-lead").value = home.lead || "";
    $("ed-h-visual-title").value = home.visualTitle || "";
    $("ed-h-visual-lead").value = home.visualLead || "";
    $("ed-h-closing-title").value = home.closingTitle || "";
    $("ed-h-closing-text").value = home.closingText || "";
    setStatus("ed-h-status", "");
  };

  const saveHome = async () => {
    const button = $("ed-h-save");
    try {
      ensureConnection();
      const titleLines = $("ed-h-title").value.split("\n").map((line) => line.trim()).filter(Boolean);
      if (!titleLines.length) throw new Error("请填写首屏标题。");
      setBusy(button, true, "正在保存…");
      setStatus("ed-h-status", "正在提交首页内容…");
      await commitData((data) => {
        data.meta = data.meta || {};
        data.home = data.home || {};
        data.meta.heroKicker = $("ed-h-kicker").value.trim();
        data.meta.location = $("ed-h-location").value.trim();
        data.meta.heroTitle = titleLines;
        data.meta.heroIntro = $("ed-h-intro").value.trim();
        data.home.departmentTitle = $("ed-h-dept-title").value.trim();
        data.home.departmentLead = $("ed-h-dept-lead").value.trim();
        data.home.quickTitle = $("ed-h-quick-title").value.trim();
        data.home.lead = $("ed-h-lead").value.trim();
        data.home.visualTitle = $("ed-h-visual-title").value.trim();
        data.home.visualLead = $("ed-h-visual-lead").value.trim();
        data.home.closingTitle = $("ed-h-closing-title").value.trim();
        data.home.closingText = $("ed-h-closing-text").value.trim();
      }, "Update homepage content");
      setStatus("ed-h-status", "已保存。刷新首页后生效。", "ok");
      showToast("首页内容已保存。");
    } catch (error) {
      setStatus("ed-h-status", `保存失败：${error.message}`, "error");
      showToast(`保存失败：${error.message}`, "error");
    } finally {
      setBusy(button, false);
    }
  };

  /* ------------------------------------------------------------------------
     Calendar editor
     ------------------------------------------------------------------------ */

  const eventSort = (a, b) =>
    String(a.date || "").localeCompare(String(b.date || "")) ||
    String(a.time || "").localeCompare(String(b.time || ""));

  const renderEventOptions = (selected = state.editingEventId) => {
    const select = $("ed-c-select");
    const events = [...(window.QINGSU.data.calendar || [])].sort(eventSort);
    select.innerHTML = [
      '<option value="">新建安排</option>',
      ...events.map((event) =>
        `<option value="${esc(event.id)}">${esc(event.date)} ${esc(event.time || "")} · ${esc(event.title)}</option>`
      ),
    ].join("");
    select.value = selected || "";
  };

  const renderEventDeptOptions = () => {
    $("ed-c-dept").innerHTML = (window.QINGSU.data.departments || [])
      .map((department) => `<option value="${esc(department.id)}">${esc(department.name)}组</option>`)
      .join("");
  };

  const resetEvent = () => {
    state.editingEventId = null;
    const selected = document.getElementById("calendar-selected")?.dataset.date || today();
    $("ed-c-date").value = selected;
    $("ed-c-time").value = "10:00";
    $("ed-c-title").value = "";
    $("ed-c-dept").value = "social";
    $("ed-c-state").value = "待办";
    $("ed-c-note").value = "";
    setStatus("ed-c-status", "");
    $("ed-c-select").value = "";
    $("ed-c-delete").disabled = true;
  };

  const fillEvent = (id) => {
    const event = (window.QINGSU.data.calendar || []).find((item) => item.id === id);
    if (!event) {
      resetEvent();
      return;
    }
    state.editingEventId = event.id;
    $("ed-c-date").value = event.date || today();
    $("ed-c-time").value = event.time || "10:00";
    $("ed-c-title").value = event.title || "";
    $("ed-c-dept").value = event.dept || "social";
    $("ed-c-state").value = event.status || "待办";
    $("ed-c-note").value = event.note || "";
    setStatus("ed-c-status", `正在编辑：${event.title}`);
    $("ed-c-select").value = event.id;
    $("ed-c-delete").disabled = false;
  };

  const saveEvent = async () => {
    const button = $("ed-c-save");
    try {
      ensureConnection();
      const date = $("ed-c-date").value;
      const title = $("ed-c-title").value.trim();
      if (!date || !title) throw new Error("请填写日期和标题。");
      setBusy(button, true, "正在保存…");
      const remote = await getFile("data/content.js");
      const parsed = parseContent(remote.text);
      const data = parsed.data;
      data.calendar = data.calendar || [];
      const index = state.editingEventId
        ? data.calendar.findIndex((event) => event.id === state.editingEventId)
        : -1;
      const event = {
        ...(index >= 0 ? data.calendar[index] : {}),
        id: state.editingEventId || `evt-${date.replace(/-/g, "")}-${Date.now()}`,
        date,
        time: $("ed-c-time").value,
        title,
        dept: $("ed-c-dept").value,
        status: $("ed-c-state").value,
        note: $("ed-c-note").value.trim(),
      };
      if (index >= 0) data.calendar[index] = event;
      else data.calendar.push(event);
      await putFile(
        "data/content.js",
        new TextEncoder().encode(serializeContent(parsed, data)),
        `Update calendar event: ${title}`,
        remote.sha
      );
      Object.assign(window.QINGSU.data, data);
      renderEventOptions(event.id);
      fillEvent(event.id);
      setStatus("ed-c-status", "已保存。", "ok");
      showToast("日历安排已保存。");
      if (window.QINGSU.refreshCalendar) window.QINGSU.refreshCalendar(event.date);
    } catch (error) {
      setStatus("ed-c-status", `保存失败：${error.message}`, "error");
      showToast(`保存失败：${error.message}`, "error");
    } finally {
      setBusy(button, false);
    }
  };

  const deleteEvent = async () => {
    if (!state.editingEventId) return;
    if (!window.confirm("确定删除这条日历安排吗？")) return;
    const button = $("ed-c-delete");
    try {
      ensureConnection();
      setBusy(button, true, "正在删除…");
      const remote = await getFile("data/content.js");
      const parsed = parseContent(remote.text);
      const data = parsed.data;
      data.calendar = (data.calendar || []).filter((event) => event.id !== state.editingEventId);
      await putFile(
        "data/content.js",
        new TextEncoder().encode(serializeContent(parsed, data)),
        `Delete calendar event ${state.editingEventId}`,
        remote.sha
      );
      Object.assign(window.QINGSU.data, data);
      renderEventOptions();
      resetEvent();
      setStatus("ed-c-status", "已删除。", "ok");
      showToast("日历安排已删除。");
      if (window.QINGSU.refreshCalendar) window.QINGSU.refreshCalendar();
    } catch (error) {
      setStatus("ed-c-status", `删除失败：${error.message}`, "error");
    } finally {
      setBusy(button, false);
    }
  };

  /* ------------------------------------------------------------------------
     Department editor
     ------------------------------------------------------------------------ */

  const renderDepartmentOptions = (selected = state.editingDeptId) => {
    const select = $("ed-d-select");
    select.innerHTML = (window.QINGSU.data.departments || [])
      .map((department) => `<option value="${esc(department.id)}">${esc(department.name)} · ${esc(department.en)}</option>`)
      .join("");
    select.value = selected || (window.QINGSU.data.departments?.[0]?.id || "");
  };

  const resetDeptFiles = () => {
    state.newDeptFiles = [];
    $("ed-d-files").value = "";
    renderNewFiles("ed-d-new-files", []);
  };

  const fillDepartment = (id) => {
    const department = (window.QINGSU.data.departments || []).find((item) => item.id === id);
    if (!department) return;
    state.editingDeptId = department.id;
    $("ed-d-select").value = department.id;
    $("ed-d-name").value = department.name || "";
    $("ed-d-en").value = department.en || "";
    $("ed-d-tagline").value = department.tagline || "";
    $("ed-d-cadence").value = department.cadence || "";
    $("ed-d-description").value = department.description || "";
    $("ed-d-deliverables").value = (department.deliverables || []).join(", ");
    $("ed-d-requirements").value = (department.requirements || []).join("\n");
    $("ed-d-members").value = (department.members || [])
      .map((member) => [member.name, member.role, member.email, member.wechat, member.bio].filter(Boolean).join(" | "))
      .join("\n");
    $("ed-d-image-path").value = department.image || "";
    $("ed-d-image-alt").value = department.imageAlt || "";
    $("ed-d-image").value = "";
    renderExistingFiles("ed-d-existing-files", department.files || []);
    resetDeptFiles();
    preview("ed-d-image-preview", department.image || "", null);
    setStatus("ed-d-status", `正在编辑：${department.name}`);
  };

  const parseMembers = (value) =>
    String(value || "")
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean)
      .map((line) => {
        const [name, role, email, wechat, bio] = line.split("|").map((part) => part.trim());
        return { name, role, email, wechat, bio };
      })
      .filter((member) => member.name);

  const saveDepartment = async () => {
    const button = $("ed-d-save");
    try {
      ensureConnection();
      const name = $("ed-d-name").value.trim();
      if (!name) throw new Error("请填写部门名称。");
      setBusy(button, true, "正在保存…");
      setStatus("ed-d-status", "正在读取 GitHub 数据…");
      const remote = await getFile("data/content.js");
      const parsed = parseContent(remote.text);
      const data = parsed.data;
      const index = (data.departments || []).findIndex((item) => item.id === state.editingDeptId);
      if (index < 0) throw new Error("部门不存在。");
      const existing = data.departments[index];

      let imagePath = $("ed-d-image-path").value.trim().replace(/^\/+/, "");
      const imageFile = $("ed-d-image").files?.[0] || null;
      if (imageFile) {
        const ext = extOf(imageFile.name);
        if (!imagePath) imagePath = `assets/departments/${slug(existing.id)}-${Date.now()}.${ext}`;
        else if (!/\.[a-z0-9]+$/i.test(imagePath)) imagePath = `${imagePath}.${ext}`;
        else if (!imagePath.toLowerCase().endsWith(`.${ext}`)) imagePath = imagePath.replace(/\.[a-z0-9]+$/i, `.${ext}`);
        await uploadBinary(imagePath, imageFile, `Update department cover ${existing.id}`);
      }

      const checked = new Set(
        [...document.querySelectorAll("#ed-d-existing-files input[data-existing-file]:checked")]
          .map((input) => input.dataset.existingFile)
      );
      const existingFiles = (existing.files || []).filter((file) => checked.has(file.id));
      const newFiles = [];
      for (const file of state.newDeptFiles) {
        const path = `assets/files/${slug(existing.id)}-${Date.now()}-${safeName(file.name)}`;
        await uploadBinary(path, file, `Upload department file ${file.name}`);
        newFiles.push({
          id: `file-${Date.now()}-${newFiles.length + 1}`,
          title: file.name.replace(/\.[^.]+$/, ""),
          category: "部门文件",
          year: String(new Date().getFullYear()),
          format: formatOf(extOf(file.name)),
          mime: mimeOf(file),
          path,
          size: sizeLabel(file.size),
          description: "",
        });
      }

      const department = {
        ...existing,
        name,
        en: $("ed-d-en").value.trim(),
        tagline: $("ed-d-tagline").value.trim(),
        description: $("ed-d-description").value.trim(),
        cadence: $("ed-d-cadence").value.trim(),
        deliverables: $("ed-d-deliverables").value.split(/[,，]/).map((item) => item.trim()).filter(Boolean),
        requirements: $("ed-d-requirements").value.split("\n").map((item) => item.trim()).filter(Boolean),
        members: parseMembers($("ed-d-members").value),
        image: imagePath || existing.image,
        imageAlt: $("ed-d-image-alt").value.trim() || existing.imageAlt || name,
        files: [...existingFiles, ...newFiles],
      };
      data.departments[index] = department;

      await putFile(
        "data/content.js",
        new TextEncoder().encode(serializeContent(parsed, data)),
        `Update department ${department.id}`,
        remote.sha
      );
      Object.assign(window.QINGSU.data, data);
      fillDepartment(department.id);
      renderDepartmentOptions(department.id);
      setStatus("ed-d-status", "已保存。刷新页面或等待 GitHub Pages 发布后生效。", "ok");
      showToast("部门内容已保存。");
    } catch (error) {
      setStatus("ed-d-status", `保存失败：${error.message}`, "error");
      showToast(`保存失败：${error.message}`, "error");
    } finally {
      setBusy(button, false);
    }
  };

  /* ------------------------------------------------------------------------
     Appearance: theme + any image
     ------------------------------------------------------------------------ */

  const fillFontSelect = (id, current) => {
    const select = $(id);
    const options = [...FONT_OPTIONS];
    if (current && !options.some((item) => item.value === current)) {
      options.push({ label: "当前自定义字体", value: current });
    }
    select.innerHTML = options.map((item) => `<option value="${esc(item.value)}">${esc(item.label)}</option>`).join("");
    select.value = current;
  };

  const fillTheme = () => {
    const theme = { ...DEFAULT_THEME, ...(window.QINGSU.data.theme || {}) };
    fillFontSelect("ed-t-font-sans", theme.fontSans);
    fillFontSelect("ed-t-font-display", theme.fontDisplay);
    fillFontSelect("ed-t-font-brand", theme.fontBrand);
    $("ed-t-accent").value = /^#[0-9a-f]{6}$/i.test(theme.accent) ? theme.accent : DEFAULT_THEME.accent;
    $("ed-t-accent-text").value = $("ed-t-accent").value;
  };

  const saveTheme = async () => {
    const button = $("ed-t-save");
    const accent = $("ed-t-accent-text").value.trim();
    try {
      ensureConnection();
      if (!/^#[0-9a-f]{6}$/i.test(accent)) throw new Error("强调色必须是 6 位 HEX。");
      setBusy(button, true, "正在保存…");
      const theme = {
        fontSans: $("ed-t-font-sans").value,
        fontBrand: $("ed-t-font-brand").value,
        fontDisplay: $("ed-t-font-display").value,
        accent,
      };
      await commitData((data) => {
        data.theme = theme;
      }, "Update typography and accent color");
      applyThemeValues(theme);
      setStatus("ed-t-status", "已保存，刷新页面即可看到新字体与颜色。", "ok");
      showToast("字体与颜色已保存。");
    } catch (error) {
      setStatus("ed-t-status", `保存失败：${error.message}`, "error");
    } finally {
      setBusy(button, false);
    }
  };

  const previewImage = (mountId, path, file) => {
    const mount = $(mountId);
    mount.innerHTML = "";
    const src = file ? URL.createObjectURL(file) : path ? window.QINGSU.asset(path) : "";
    if (!src) {
      mount.innerHTML = "<span>图片预览</span>";
      return;
    }
    const image = document.createElement("img");
    image.alt = "预览";
    image.src = src;
    image.onerror = () => {
      mount.innerHTML = `<span>暂时无法预览：${esc(path || "")}</span>`;
    };
    mount.appendChild(image);
  };

  const renderImageQuick = () => {
    const items = [];
    if (window.QINGSU.data.meta?.heroImage) {
      items.push({ label: "首页首屏", path: window.QINGSU.data.meta.heroImage, use: "home" });
    }
    (window.QINGSU.data.departments || []).forEach((department) => {
      items.push({ label: `${department.name}组封面`, path: department.image, use: department.id });
    });
    $("ed-i-quick").innerHTML = items
      .filter((item) => item.path)
      .map((item) => `<button type="button" data-image-path="${esc(item.path)}" data-image-use="${esc(item.use)}">${esc(item.label)}</button>`)
      .join("");
    $("ed-i-quick").querySelectorAll("button").forEach((button) => {
      button.addEventListener("click", () => {
        $("ed-i-path").value = button.dataset.imagePath;
        $("ed-i-use").value = button.dataset.imageUse;
        previewImage("ed-i-preview", button.dataset.imagePath, null);
      });
    });
  };

  const saveImage = async () => {
    const button = $("ed-i-save");
    try {
      ensureConnection();
      const path = $("ed-i-path").value.trim().replace(/^\/+/, "");
      const file = $("ed-i-file").files?.[0] || null;
      if (!path.startsWith("assets/")) throw new Error("图片路径必须以 assets/ 开头。");
      if (!file) throw new Error("请选择图片。");
      if (!/\.(png|jpe?g|webp|gif|svg|avif)$/i.test(path)) throw new Error("路径需要正确的图片扩展名。");
      setBusy(button, true, "正在上传…");
      await uploadBinary(path, file, `Replace image ${path}`);
      const use = $("ed-i-use").value;
      if (use !== "none") {
        await commitData((data) => {
          if (use === "home") data.meta.heroImage = path;
          else {
            const department = (data.departments || []).find((item) => item.id === use);
            if (department) department.image = path;
          }
        }, `Point ${use} image to ${path}`);
      }
      setStatus("ed-i-status", `已上传 ${path}。`, "ok");
      showToast("图片已上传。");
      previewImage("ed-i-preview", path, null);
      renderImageQuick();
    } catch (error) {
      setStatus("ed-i-status", `上传失败：${error.message}`, "error");
    } finally {
      setBusy(button, false);
    }
  };

  /* ------------------------------------------------------------------------
     Connection
     ------------------------------------------------------------------------ */

  const testConnection = async () => {
    saveSettings();
    const badge = $("ed-gh-badge");
    badge.textContent = "连接中…";
    badge.className = "admin-badge";
    setStatus("ed-gh-status", "正在检查仓库权限…");
    try {
      const repo = await request("");
      const branch = await request(`/branches/${encodeURIComponent(state.settings.branch)}`);
      badge.textContent = "已连接";
      badge.classList.add("is-ok");
      setStatus("ed-gh-status", `连接成功：${repo.full_name} / ${branch.name}`, "ok");
    } catch (error) {
      badge.textContent = "连接失败";
      badge.classList.add("is-error");
      setStatus("ed-gh-status", `连接失败：${error.message}`, "error");
    }
  };

  /* ------------------------------------------------------------------------
     Bind
     ------------------------------------------------------------------------ */

  const bindDrawer = () => {
    $("editor-lock-form").addEventListener("submit", (event) => {
      event.preventDefault();
      unlock();
    });
    document.querySelector("[data-editor-lock-cancel]").addEventListener("click", () => $("editor-lock").close());
    document.querySelector("[data-editor-close]").addEventListener("click", closeDrawer);
    document.querySelector("[data-editor-lock]").addEventListener("click", lockEditor);

    document.querySelectorAll("[data-editor-tab]").forEach((button) => {
      button.addEventListener("click", () => switchTab(button.dataset.editorTab));
    });

    $("ed-m-select").addEventListener("change", () => {
      const id = $("ed-m-select").value;
      if (!id) resetMaterial();
      else fillMaterial((window.QINGSU.data.materials || []).find((item) => item.id === id));
    });
    $("ed-m-new").addEventListener("click", resetMaterial);
    $("ed-m-reset").addEventListener("click", resetMaterial);
    $("ed-m-save").addEventListener("click", saveMaterial);
    $("ed-m-type").addEventListener("change", () => {
      const map = { 海报: "poster", 推文: "social", 物料: "inside" };
      if (map[$("ed-m-type").value]) $("ed-m-dept").value = map[$("ed-m-type").value];
    });
    $("ed-m-image").addEventListener("change", () => {
      preview("ed-m-image-preview", $("ed-m-image-path").value.trim(), $("ed-m-image").files?.[0] || null);
    });
    $("ed-m-image-path").addEventListener("input", () => {
      if (!$("ed-m-image").files?.length) preview("ed-m-image-preview", $("ed-m-image-path").value.trim(), null);
    });
    $("ed-m-files").addEventListener("change", () => {
      state.newMaterialFiles = [...($("ed-m-files").files || [])];
      renderNewFiles("ed-m-new-files", state.newMaterialFiles);
    });

    $("ed-h-save").addEventListener("click", saveHome);

    $("ed-c-select").addEventListener("change", () => {
      const id = $("ed-c-select").value;
      if (!id) resetEvent();
      else fillEvent(id);
    });
    $("ed-c-new").addEventListener("click", resetEvent);
    $("ed-c-reset").addEventListener("click", resetEvent);
    $("ed-c-save").addEventListener("click", saveEvent);
    $("ed-c-delete").addEventListener("click", deleteEvent);

    $("ed-d-select").addEventListener("change", () => fillDepartment($("ed-d-select").value));
    $("ed-d-save").addEventListener("click", saveDepartment);
    $("ed-d-image").addEventListener("change", () => {
      preview("ed-d-image-preview", $("ed-d-image-path").value.trim(), $("ed-d-image").files?.[0] || null);
    });
    $("ed-d-files").addEventListener("change", () => {
      state.newDeptFiles = [...($("ed-d-files").files || [])];
      renderNewFiles("ed-d-new-files", state.newDeptFiles);
    });

    $("ed-t-save").addEventListener("click", saveTheme);
    $("ed-t-accent").addEventListener("input", () => {
      $("ed-t-accent-text").value = $("ed-t-accent").value;
    });
    $("ed-t-accent-text").addEventListener("input", () => {
      if (/^#[0-9a-f]{6}$/i.test($("ed-t-accent-text").value.trim())) {
        $("ed-t-accent").value = $("ed-t-accent-text").value.trim();
      }
    });
    $("ed-i-save").addEventListener("click", saveImage);
    $("ed-i-file").addEventListener("change", () => {
      previewImage("ed-i-preview", $("ed-i-path").value.trim(), $("ed-i-file").files?.[0] || null);
    });
    $("ed-i-path").addEventListener("input", () => {
      if (!$("ed-i-file").files?.length) previewImage("ed-i-preview", $("ed-i-path").value.trim(), null);
    });

    $("ed-gh-save").addEventListener("click", () => {
      saveSettings();
      setStatus("ed-gh-status", "设置已保存。", "ok");
    });
    $("ed-gh-test").addEventListener("click", testConnection);
    $("ed-gh-forget").addEventListener("click", () => {
      state.settings.token = "";
      $("ed-gh-token").value = "";
      try {
        localStorage.removeItem(SETTINGS_KEY);
      } catch {
        // ignore
      }
      $("ed-gh-badge").textContent = "未连接";
      $("ed-gh-badge").className = "admin-badge";
      setStatus("ed-gh-status", "Token 已清除。");
    });
  };

  const bindContextButtons = () => {
    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-editor-open]");
      if (trigger) {
        event.preventDefault();
        openDrawer("material");
        return;
      }
      const newMaterial = event.target.closest("[data-new-material]");
      if (newMaterial) {
        event.preventDefault();
        openDrawer("material", { fresh: true });
        return;
      }
      const editMaterial = event.target.closest("[data-edit-material]");
      if (editMaterial) {
        event.preventDefault();
        openDrawer("material", { materialId: editMaterial.dataset.editMaterial });
        return;
      }
      const newEvent = event.target.closest("[data-new-event]");
      if (newEvent) {
        event.preventDefault();
        openDrawer("calendar", { fresh: true });
        return;
      }
      const editEvent = event.target.closest("[data-edit-event]");
      if (editEvent) {
        event.preventDefault();
        openDrawer("calendar", { eventId: editEvent.dataset.editEvent });
        return;
      }
      const editDept = event.target.closest("[data-edit-department]");
      if (editDept) {
        event.preventDefault();
        openDrawer("department", { departmentId: editDept.dataset.editDepartment });
      }
    });
  };

  const init = () => {
    mountDrawer();
    readSettings();
    bindDrawer();
    bindContextButtons();
    renderMaterialOptions();
    resetMaterial();
    fillHome();
    renderEventDeptOptions();
    renderEventOptions();
    resetEvent();
    renderDepartmentOptions();
    fillDepartment(window.QINGSU.data.departments?.[0]?.id || "");
    fillTheme();
    renderImageQuick();
    previewImage("ed-i-preview", "", null);

    const hasUnlock = (() => {
      try {
        return sessionStorage.getItem(UNLOCK_KEY) === "1";
      } catch {
        return false;
      }
    })();
    applyUnlocked(hasUnlock);
    setStatus("ed-gh-status", state.settings.token ? "已读取本机 Token。" : "填入 Token 后点击“测试连接”。");
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
