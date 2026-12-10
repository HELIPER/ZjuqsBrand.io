# 浙大青素品牌运营部 · 部门展示站

一个纯静态、无框架、可直接部署到 GitHub Pages 的部门内容展示仓库。包含：

- 可翻动 / 自动轮播的部门照片展示，切换时带毛玻璃过渡
- 四个职能小组的日常工作要求：摄影、推文、海报、内建
- 可逐日增删改的工作日历
- 历年素材精选：海报、推文、物料，支持大图预览
- 灵感收集墙
- 历年品牌介绍
- 页面内置编辑模式：所有内容均可增删改，支持导入 / 导出

> 不需要构建、不需要数据库、不需要安装任何依赖。把所有文件放进 GitHub 仓库，开启 Pages 即可。

---

## 1. 文件结构

```text
.
├── index.html                  # 页面结构
├── css/
│   └── styles.css              # 全站样式与响应式
├── js/
│   └── app.js                  # 轮播、日历、筛选、预览、编辑模式
├── data/
│   └── content.js              # 所有文字、日历、素材、品牌数据
├── assets/
│   ├── brand/                  # 首屏图、历年品牌视觉
│   ├── departments/            # 四个部门的照片
│   ├── materials/              # 海报、推文、物料素材
│   ├── inspiration/            # 灵感墙图片
│   └── favicon.svg
├── scripts/
│   └── generate_assets.py      # 可选：重新生成海报 / 物料 / 灵感视觉
└── README.md
```

所有图片都可以替换。把新图片放进 `assets/` 的任意子文件夹，在编辑模式的图片字段里填写相对路径即可，例如：

```text
assets/materials/2026-winter-poster.jpg
```

编辑模式里也支持直接选择本地图片，但它会以 Base64 形式写入当前浏览器的草稿，**只适合临时预览，不建议提交到 GitHub**。正式发布请使用仓库内的图片文件路径。

---

## 2. 本地预览

直接双击 `index.html` 即可打开，因为内容通过 `data/content.js` 引入，不依赖本地服务器或网络请求。

如果希望模拟 GitHub Pages 环境，可以在项目根目录运行：

```bash
python -m http.server 8000
```

然后访问 <http://localhost:8000>。

---

## 3. 在网页里编辑所有内容

1. 打开页面，点击右上角的 **编辑内容**。
2. 页面底部会出现编辑工具栏，各区块右上角会出现新增 / 编辑 / 删除按钮。
3. 修改会立即保存在当前浏览器的 `localStorage` 中，刷新不会丢失。
4. 修改完成后点击 **导出 content.js**。
5. 用下载的文件替换仓库里的 `data/content.js`，然后提交：

```bash
git add data/content.js
git commit -m "Update department content"
git push
```

> 因为这是纯静态站点，浏览器无法直接写入 GitHub 仓库。编辑模式 + 导出 `content.js` 是无需后端、无需 Token 的最安全方案。

### 可以编辑什么

- **首屏**：标题、介绍、背景图、坐标、数据、页脚文案与联系方式（编辑工具栏 → 站点文案）
- **部门**：名称、英文名、识别色、介绍、协作节奏、交付范围、日常规则、部门图片、新增 / 删除部门
- **工作日历**：新增日期安排、修改、删除、按部门筛选、按月翻页
- **素材**：标题、类型（海报 / 推文 / 物料）、年份、所属部门、图片、简介、标签、链接
- **灵感**：标题、来源、图片、备注、链接；没有图片时会自动变成文字卡
- **品牌年鉴**：年份、主题、一句话介绍、品牌介绍、关键词、年度视觉
- **段落标题**：每个区块的英文索引、中文标题与引导文案

> 页脚示例邮箱 `qingsu@zju.edu.cn` 是占位内容，请在「站点文案」里替换成实际联系邮箱。

### 恢复初始版本

编辑工具栏 → **恢复仓库版本**。这会清除当前浏览器里的草稿。操作前建议先导出备份。

### 导入 / 迁移

编辑工具栏 → **导入**，选择之前导出的 `content.js` 或 JSON。内容会保存到当前浏览器，再导出即可提交。

---

## 4. 直接编辑数据文件

如果不想用网页编辑器，也可以直接修改 `data/content.js`。这是一个 JavaScript 对象：

```js
window.QINGSU_CONTENT = {
  meta: { ... },
  departments: [ ... ],
  calendar: [ ... ],
  materials: [ ... ],
  inspirations: [ ... ],
  brandYears: [ ... ],
  footer: { ... }
};
```

### 日历数据格式

```js
{
  id: "evt-20261210-01",   // 唯一即可
  date: "2026-12-10",      // YYYY-MM-DD
  time: "10:30",           // 可留空
  title: "日常选题会",
  dept: "social",          // 对应 departments[].id
  status: "待办",           // 待办 / 进行中 / 已完成
  note: "确定第三篇专题。"
}
```

### 素材数据格式

```js
{
  id: "mat-001",
  title: "山海之间",
  type: "海报",             // 海报 / 推文 / 物料
  year: "2026",
  dept: "poster",
  image: "assets/materials/poster-mountains.webp",
  imageAlt: "海报预览",
  description: "冬季品牌海报。",
  tags: ["品牌海报", "字体"],
  link: ""
}
```

---

## 5. 部署到 GitHub Pages

1. 新建一个 GitHub 仓库，把本目录所有文件推上去。
2. 打开仓库 **Settings → Pages**。
3. Source 选择 **Deploy from a branch**，Branch 选择 `main`，目录选择 `/ (root)`。
4. 保存后等待一两分钟，访问：

```text
https://<你的用户名>.github.io/<仓库名>/
```

如果使用自定义域名，在 Pages 设置里填写域名，并按 GitHub 提示配置 DNS。

### 仓库建议

- 图片建议压缩后再提交：WebP 优先，单张控制在 300KB–800KB。
- 大文件（视频、原始照片）建议不要直接进仓库，可放对象存储后填写外链。
- 每次内容更新只需要提交 `data/content.js`（以及新增的图片），无需改 HTML / CSS / JS。

---

## 6. 替换视觉素材

目前仓库里的视觉分成两类：

- **纪实照片**：首屏冰川河流与四个部门的照片，已下载并转为本地 WebP，不依赖外链。
- **编辑视觉**：海报、推文、物料、灵感墙与品牌年鉴图，由 `scripts/generate_assets.py` 生成，已统一替换为 QINGSU 品牌字样。
- **毛玻璃界面**：部门面板、日历、事件卡、品牌年鉴、灵感卡与弹窗使用 `backdrop-filter` 半透明玻璃层。

替换成你们自己的真实部门照片时：

1. 将照片放入 `assets/departments/`、`assets/materials/` 等目录。
2. 在网页编辑模式里修改对应图片路径与图片描述，或直接改 `data/content.js`。
3. 部门卡片建议使用竖图（约 4:5）；素材海报建议 4:5 或 3:4；品牌视觉建议 7:5。
4. 如果图片比例不合适，页面会用 `object-fit: cover` 自动裁切，建议把主体放在画面中央。

### 重新生成编辑视觉（可选）

需要 Python 3、Pillow、numpy，并且 Windows 字体路径存在：

```bash
python scripts/generate_assets.py
```

这个脚本只重建海报、推文、物料、灵感与品牌年鉴图，**不会覆盖首屏与部门照片**。

---

## 7. 设计说明

- 深色编辑风格 + 暖纸色区块 + 荧光绿强调色
- 全站切换使用毛玻璃过渡：部门 Tab、轮播、月份、日期、素材筛选、弹窗与移动端菜单
- 中文标题使用 Noto Serif SC，正文使用 Noto Sans SC，品牌英文使用 Geist
- 响应式：桌面 / 平板 / 手机
- 支持键盘操作、`prefers-reduced-motion`
- 无外部 JS 依赖；字体加载失败时自动回退到系统中文字体

主要颜色在 `css/styles.css` 顶部的 `:root` 中，可以整体替换：

```css
--ink: #0a0d0c;
--paper: #efede4;
--lime: #d8ff63;
--coral: #f26a3d;
```

---

## 8. 本地检查

提交前可以运行仓库自带的静态检查，确认 HTML id、图片路径和内容数据没有断链：

```bash
python scripts/validate_site.py
```

需要 Python 3 与 `lxml`。检查内容包括：

- 重复的 HTML id
- HTML 中引用的本地文件是否存在
- `data/content.js` 中的图片路径是否存在
- 素材、部门、日历、品牌条目数量与类型
