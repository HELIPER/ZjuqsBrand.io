# 浙大青素品牌运营部 · 多页面工作网站

一个纯静态、无框架、可直接部署到 GitHub Pages 的部门工作网站。首页作为总入口，部门工作要求、工作日历、素材、灵感、品牌年鉴分别拆成独立页面；子页面提供左侧目录，可回跳。

> 无构建步骤、无后端、无数据库。所有内容来自 `data/content.js`，所有页面由共享的 HTML 外壳 + 页面 JS 模块渲染。

---

## 1. 页面地图

| 页面 | 路径 | 主要内容 |
|---|---|---|
| 首页 | `index.html` | 首屏、四部门工作导航、3D 素材索引、快速入口、最近素材 |
| 工作日历 | `calendar.html` | 月历、部门筛选、当日安排 |
| 素材总览 | `materials/index.html` | 素材分类、年份总览、全部素材 |
| 海报素材 | `materials/posters.html` | 海报分类，按年份归档 |
| 推文素材 | `materials/social.html` | 推文分类，按年份归档 |
| 物料素材 | `materials/merch.html` | 物料分类，按年份归档 |
| 学习资料 | `materials/learning.html` | 品牌规范、执行手册与归档索引 |
| 素材详情 | `material.html?id=mat-001` | 素材内容、图片、作者、作者文件 |
| 摄影组 | `departments/photography.html` | 档案、文件、要求、成员、照片书页 |
| 推文组 | `departments/social.html` | 同上 |
| 海报组 | `departments/poster.html` | 同上 |
| 内建组 | `departments/inside.html` | 同上 |
| 灵感 | `inspiration.html` | 图片/文字灵感墙 |
| 品牌年鉴 | `brand.html` | 年度品牌介绍时间线 |
| 编辑模式 | 所有页面右上角「编辑」 | 输入密码后编辑素材、日历、部门、字体/图片 |

页眉中的「部门工作要求」和「素材」在桌面端为 **悬停下拉**；四个小组的日常规则收在各自的部门页中，不再单独设页。移动端为全屏玻璃菜单。所有子页面左侧目录包含当前页锚点与返回入口。

编辑模式不再单独开页面，而是嵌在正常页面右上角。进入前需要输入编辑密码；真正写入仓库仍然需要自己的 GitHub Token。

---

## 2. 完整文件结构

```text
浙大青素品牌工作志/
├── index.html                       # 首页外壳
├── calendar.html                    # 工作日历
├── inspiration.html                 # 灵感墙
├── brand.html                       # 品牌年鉴
├── material.html                    # 素材详情（?id=...）
├── materials/
│   ├── index.html                   # 素材总览
│   ├── posters.html                 # 海报分类
│   ├── social.html                  # 推文分类
│   ├── merch.html                   # 物料分类
│   └── learning.html                # 学习资料（规范 / 手册 / 索引）
├── departments/
│   ├── photography.html             # 摄影组
│   ├── social.html                  # 推文组
│   ├── poster.html                  # 海报组
│   └── inside.html                  # 内建组
│
├── data/
│   └── content.js                   # 全站唯一内容源（window.QINGSU_DATA）
│
├── js/
│   ├── core.js                      # 工具函数、内容查找、TOC 监听、reveal
│   ├── site.js                      # 页眉/页脚、悬停下拉、移动菜单、TOC 渲染
│   ├── files.js                     # 文件列表 + 文件预览弹窗
│   ├── home.js                      # 首页渲染
│   ├── hero-nav.js                  # 首页右半边四部门悬停图片预览
│   ├── department.js                # 部门页渲染 + 书页照片流
│   ├── materials.js                 # 素材总览/分类/详情三个页面
│   ├── learning.js                  # 学习资料档案页
│   ├── calendar.js                  # 工作日历页
│   ├── inspiration.js               # 灵感墙
│   ├── brand.js                     # 品牌年鉴
│   ├── editor.js                    # 全站内联编辑器：密码、GitHub、素材/日历/部门/外观
│   ├── motion.js                    # 全屏幕布转场 + 标题逐行显现
│   ├── dock.js                      # 底部 macOS 鱼眼 Dock
│   └── showcase.js                  # 首页 3D 倾斜卡片轮播
│
├── css/
│   ├── base.css                     # 变量、reset、字体、按钮、通用工具
│   ├── layout.css                   # 页眉、下拉、移动菜单、页脚、左侧目录
│   ├── components.css               # 文件列表、文件预览弹窗、通用卡片
│   ├── home.css                     # 首页
│   ├── department.css               # 部门页 + 照片书页
│   ├── materials.css                # 素材分类/年份/详情 + 粘性叙事
│   ├── editorial.css                # 日历、灵感、品牌年鉴
│   ├── editor.css                   # 内联编辑器：抽屉、表单、上下文编辑按钮
│   ├── motion.css                   # 页面转场幕布、标题逐行显现
│   ├── dock.css                     # 底部鱼眼 Dock
│   └── showcase.css                 # 首页 3D 倾斜卡片
│
├── assets/
│   ├── brand/                       # 首屏、品牌年鉴视觉
│   ├── departments/                 # 四个部门封面
│   │   └── gallery/                 # 部门照片书页（每部门 4 张裁切图）
│   ├── materials/                   # 海报、推文、物料素材图
│   ├── gallery/                     # 首页 3D 卡片轮播图片
│   ├── inspiration/                 # 灵感墙图片
│   ├── files/                       # 部门 PDF / DOCX / XLSX / PPTX 示例文件
│   ├── brand/logo.png               # 页眉 / 页脚品牌标识
│   └── favicon.png
│
├── .nojekyll                        # GitHub Pages 关闭 Jekyll
├── .gitignore
├── LICENSE
└── README.md
```

> 旧版的单页 `css/styles.css` 与 `js/app.js` 已移除，不再被任何页面引用。

---

## 3. 每个文件的代码结构

### 3.1 HTML 外壳

每个 HTML 文件只负责：

1. `<head>`：SEO、字体、当前页面需要的 CSS 模块。
2. `<body data-root data-page ...>`：告诉共享 JS 当前页面深度与页面类型。
3. `<div id="site-header"></div>`：共享页眉挂载点。
4. `<div id="page-hero"></div>`：页首区域挂载点（首页除外）。
5. `<div id="page-toc"></div>`：左侧目录挂载点。
6. `<div id="page-content"></div>`：页面正文挂载点。
7. `<div id="site-footer"></div>`：共享页脚挂载点。
8. 按顺序加载：`data/content.js` → `js/core.js` → `js/files.js` → `js/site.js` → 当前页面模块 → `js/editor.js`。

`body` 属性说明：

```html
data-root="./"                  <!-- 根目录页面 -->
data-root="../"                 <!-- 子目录页面 -->
data-page="home"                <!-- 页面类型 -->
data-department="photography"   <!-- 部门页专用 -->
data-material-type="海报"        <!-- 素材分类页专用 -->
```

### 3.2 `js/core.js`

共享命名空间 `window.QINGSU`，提供：

- `data`：`window.QINGSU_DATA`
- `base`：当前页面相对根目录
- `url(path)` / `asset(path)`：自动给链接和图片加 `../` 或 `./`
- `escapeHTML` / `esc`：模板注入前转义
- `departmentById` / `materialById` / `categoryByType`
- `uniqueYears` / `sortByYear`
- `formatDate` / `weekday`
- `initReveal()`：滚动显现
- `initTocSpy()`：滚动时高亮左侧目录
- `applyTheme()`：把 `data.theme` 里的字体与强调色写入 CSS 变量
- `icons`：共享 SVG 图标

### 3.3 `js/site.js`

共享页面外壳：

- `renderHeader()`：读取 `data.navigation` 渲染页眉；部门与素材自动变成悬停下拉。
- `renderFooter()`：读取 `data.footer` 渲染页脚。
- `bindHeader()`：悬停/点击下拉、键盘 Escape、移动菜单、滚动玻璃状态。
- `renderToc(items, options)`：生成左侧目录，并调用 `initTocSpy`。

### 3.4 `js/files.js`

文件归档组件：

- `renderList(files, options)`：渲染文件行，登记文件 id。
- `openFile(file)`：打开共享文件预览弹窗。
- `openImage({src,title,description,meta})`：灵感墙图片预览。
- PDF → `iframe` 内嵌；图片/视频 → 直接展示；DOCX/XLSX/PPTX → 文件信息 + 下载。
- 预览弹窗只创建一次，所有页面共用。

### 3.5 `js/home.js`

- 读取 `meta`、`home`、`departments`、`materials`。
- 渲染首屏、部门入口卡、快速入口、最近素材和结束区。
- 设置首屏背景图。

### 3.6 `js/department.js`

根据 `body[data-department]` 读取对应部门：

- 部门 Hero：封面图、名称、英文名、介绍、统计。
- 往期文件：调用 `QINGSU.files.renderList()`。
- 日常要求：协作节奏 + 交付范围 + 规则列表。
- 部门成员：姓名/角色/邮箱/微信/简介。
- 照片书页：4 张重叠书页，自动缓慢流动；支持左右按钮、点击、悬停暂停。
- 内联注释标出了每个区块的职责。

### 3.7 `js/materials.js`

同一个模块处理三种页面：

- `page === "materials"`：素材总览、分类卡、年份总览、全部年份素材。
- `page === "material-category"`：读取 `data-material-type`，只显示该类型，按年份分组。
- `page === "material-detail"`：读取 `?id=`，渲染素材大图、内容、作者、作者文件。

### 3.8 其他页面模块

- `learning.js`：学习资料档案页，按“品牌规范 / 执行手册 / 归档索引”分组展示文件。
- `calendar.js`：月历、部门筛选、日期选择、当日安排面板。
- `inspiration.js`：瀑布流灵感墙，图片打开共享预览。
- `brand.js`：年度品牌介绍时间线。

### 3.9 `js/editor.js`

全站内联编辑器，所有页面共用：

- 页眉「编辑」按钮 + 密码解锁（密码只存在代码的 SHA-256 哈希里）。
- 素材卡片、素材详情、日历事件、部门页上的上下文编辑按钮。
- 抽屉式编辑：素材 / 日历 / 部门 / 外观 / GitHub 连接。
- GitHub Contents API：读取、更新 `data/content.js`，上传素材图、部门文件和封面。
- 素材新增/修改、日历新增/编辑/删除、部门介绍/要求/成员/文件/封面。
- 首页内容编辑：首屏标题/介绍、部门区、快速入口、素材索引、结束区文案。
- 主题字体与强调色、任意网页图片替换。
- 保存后素材/日历立即更新；部门页和主题在刷新后生效，并提示 GitHub Pages 发布延迟。

### 3.10 CSS 模块

- `base.css`：设计变量、字体、reset、按钮、chip、通用 `.glass`。
- `layout.css`：固定页眉、下拉玻璃面板、移动菜单、页脚、`.subpage-layout`、`.page-toc`。
- `components.css`：`.file-list`、`.file-viewer`、通用 `.info-card`。
- `home.css`：首屏、部门卡、快捷入口、最近素材。
- `department.css`：部门 Hero、文件面板、成员卡、`.book-stack`。
- `materials.css`：分类卡、年份组、素材卡、详情、作者卡。
- `editorial.css`：日历、灵感、品牌年鉴。
- `editor.css`：编辑模式的密码、抽屉、表单、预览和上下文按钮。
- `motion.css`：全屏幕布转场、标题逐行遮罩显现。
- `dock.css`：底部鱼眼 Dock。
- `showcase.css`：首页 3D 倾斜卡片轮播。

### 3.11 动效与展示模块

> 这些组件用原生 CSS / JS 实现，保持整站无构建、无框架依赖；素材、文案、尺寸与交互按参考值落到现有页面。

- `motion.js`：
  - 内部链接点击时用三层幕布遮挡，再跳转。
  - 将大标题拆成行，使用 `overflow:hidden` 遮罩与位移逐行显现。
- `dock.js`：
  - 固定底部图标栏，根据鼠标与图标中心的水平距离计算高斯缩放。
- `showcase.js`：
  - 首页 12 张素材卡片的 3D 透视轮播，支持拖动、滚轮、方向键。
- 首页四部门工作导航：
  - 列表使用宋体，每个部门前显示 `<` 符号。
  - `js/home.js` 生成 4 个部门入口；`js/hero-nav.js` 负责悬停/聚焦时的指针跟随图片预览。
  - 列表没有卡片边框，文字直接落在封面右侧；样式在 `css/home.css` 的 `.hero-dept-nav` 区块。
  - 编辑模式下显示「编辑部门导航」，可打开部门表单修改名称/一句话/介绍。
- 素材详情：
  - `js/materials.js` 内的 `initStory()` 负责粘性叙事章节切换；
  - 相关样式在 `css/materials.css` 的 Material sticky story 区块。

所有模块顶部都有区块注释；新增 UI 效果时，优先在对应模块追加，不要改动 `base.css` 的通用变量。

---

## 4. 内容数据结构

`data/content.js` 导出：

```js
window.QINGSU_DATA = {
  meta: { ... },                 // 品牌、首屏、统计、页脚
  theme: { ... },                // 字体栈、强调色
  sections: { ... },             // 各页面标题与引导文案
  navigation: [ ... ],           // 页眉导航与下拉子项
  departments: [ ... ],          // 四个部门
  materialCategories: [ ... ],   // 素材分类
  materials: [ ... ],            // 素材 + 作者 + 作者文件
  calendar: [ ... ],             // 工作日历
  inspirations: [ ... ],         // 灵感
  brandYears: [ ... ],           // 品牌年鉴
  footer: { ... },
  home: { ... }
};
```

### 4.1 部门字段

```js
{
  id: "photography",
  slug: "photography",
  page: "departments/photography.html",
  name: "摄影",
  en: "PHOTOGRAPHY",
  color: "#9fd8e3",
  tagline: "先看见，再记录。",
  description: "……",
  cadence: "每周 2 次拍摄 · 48 小时内初修",
  deliverables: [ ... ],
  requirements: [ ... ],
  stats: [ { value: "4", label: "归档文件" } ],
  members: [
    {
      name: "摄影负责人",
      role: "统筹 / 现场拍摄",
      email: "photography@qingsu.zju.edu.cn",
      wechat: "qingsu_photo",
      bio: "……"
    }
  ],
  files: [
    {
      id: "photo-review",
      title: "摄影组 2026 视觉复盘",
      category: "年度复盘",
      year: "2026",
      format: "PDF",
      mime: "application/pdf",
      path: "assets/files/photography-2026-review.pdf",
      size: "258 KB",
      description: "……"
    }
  ],
  gallery: [
    { src: "assets/departments/gallery/photography-01.webp", alt: "……", caption: "……" }
  ]
}
```

### 4.2 素材字段

```js
{
  id: "mat-001",
  title: "青素·山海之间",
  type: "海报",                 // 海报 / 推文 / 物料
  year: "2026",
  dept: "poster",
  image: "assets/materials/poster-mountains.webp",
  imageAlt: "……",
  description: "短说明",
  content: "长说明，支持 \\n\\n 分段",
  tags: [ ... ],
  license: "内部展示 / 已授权",
  author: {
    name: "青素海报组",
    role: "视觉设计 / 排版",
    email: "poster@qingsu.zju.edu.cn",
    bio: "……"
  },
  files: [ ... ]                // 作者存放文件，结构同部门 files
}
```

### 4.3 工作日历字段

```js
{
  id: "evt-20261210-01",
  date: "2026-12-10",
  time: "10:30",
  title: "日常选题会",
  dept: "social",
  status: "进行中",               // 待办 / 进行中 / 已完成
  note: "……"
}
```

### 4.4 灵感字段

```js
{
  id: "ins-001",
  title: "留白是一种主动的设计",
  source: "青素编辑部 / 2026",
  image: "assets/inspiration/space.webp",  // 留空则生成文字卡
  imageAlt: "……",
  note: "……",
  link: ""
}
```

### 4.5 主题字段

`theme` 控制全站字体和强调色，由 `js/core.js` 的 `applyTheme()` 写入 CSS 变量：

```js
"theme": {
  "fontSans": "\"Noto Sans SC\", \"Geist\", \"Inter\", system-ui, sans-serif",
  "fontBrand": "\"Geist\", \"Noto Sans SC\", \"Inter\", system-ui, sans-serif",
  "fontDisplay": "\"Noto Serif SC\", \"Songti SC\", \"SimSun\", serif",
  "accent": "#d8ff63"
}
```

`fontSans` 是正文和界面，`fontDisplay` 是标题，`fontBrand` 是英文标签。`accent` 必须是 6 位 HEX。

### 4.6 学习资料字段

```js
"learning": {
  "kicker": "04 / LEARNING ARCHIVE",
  "title": "学习资料",
  "lead": "……",
  "resources": [
    {
      "id": "learning-brand-guideline",
      "title": "青素品牌视觉手册",
      "category": "品牌规范",
      "year": "2025",
      "format": "PDF",
      "mime": "application/pdf",
      "path": "assets/files/brand-guideline.pdf",
      "size": "245 KB",
      "description": "……"
    }
  ]
}
```

学习资料页按 `category` 分组；文件结构与部门/素材的 `files` 相同。

---

## 5. 在网页里编辑（推荐）

编辑模式直接嵌在正常页面里，不再打开单独的管理页。

- 入口：每个页面右上角的 **编辑**
- 编辑密码：`zjuqnszfzzxBrand2026`
- 真正写入 GitHub 仍需要你的 GitHub Token

> 密码只用于防止误触，不是安全边界；任何前端密码都能被查看源码的人绕过。真正保护仓库的是 GitHub Token 的权限。

### 5.1 进入编辑模式

1. 打开任意正常页面（首页、素材页、日历页、部门页都可以）。
2. 点击页眉右上角的 **编辑**。
3. 输入密码 `zjuqnszfzzxBrand2026`。
4. 进入后会出现编辑抽屉和页面上的上下文按钮。

解锁状态只保存在当前标签页的 `sessionStorage`，关闭标签页后需要重新输入密码。抽屉右上角的电源按钮可以随时退出编辑。

### 5.2 连接 GitHub

第一次保存前，先创建 Token：

1. GitHub 右上角头像 → **Settings**。
2. 左侧最下方 **Developer settings**。
3. **Personal access tokens → Fine-grained tokens → Generate new token**。
4. Repository access：**Only select repositories** → 选择本仓库。
5. Permissions → Repository permissions：
   - **Contents：Read and write**
   - **Metadata：Read-only**（自动勾选）
6. 生成并复制 `github_pat_...`。
7. 回到网页编辑抽屉 → **连接** 标签页。
8. 填入仓库所有者、仓库名、分支、Token。
9. 点击 **保存设置**，再点击 **测试连接**。显示「已连接」即可。

Token 只保存在当前浏览器的 `localStorage`，不会进入仓库。不要在公共电脑保存；泄露后在 GitHub 立即 Revoke。

### 5.3 修改首页内容

1. 进入编辑模式，点击抽屉里的 **首页** 标签。
2. 可修改：
   - 首屏眉标、地点
   - 首屏标题（每行一句）
   - 首屏介绍
   - 部门区标题与说明
   - 快速入口标题与说明
   - 素材索引标题与说明
   - 结束区标题与正文
3. 点击 **保存首页内容**。
4. 刷新首页查看效果（GitHub Pages 发布后）。

首页右侧四个部门导航的名称和描述来自部门数据：

- 点击封面上编辑模式里的 **编辑部门导航**，会打开部门表单。
- 在部门表单顶部选择具体部门，修改名称、一句话和介绍后保存。
- 四个部门前面的 `<` 符号和宋体样式由页面样式控制，不需要在内容里重复填写。
### 5.4 上传 / 修改素材

入口有三种：

- 素材总览/分类页：页面首屏的 **+ 新增素材**
- 任意素材卡片右上角：**编辑**
- 素材详情页：**编辑此素材** 或作者文件区的 **上传 / 编辑文件**

操作：

1. 打开 **素材** 标签页。
2. 新建，或从顶部下拉框选择已有素材。
3. 修改标题、年份、类型、部门、说明、内容、标签、作者。
4. 上传素材图片；路径留空会自动生成 `assets/materials/mat-013.webp`。
5. 可选上传作者文件，自动保存到 `assets/files/`。
6. 已有作者文件前的勾选框：
   - 保持勾选：保留
   - 取消勾选：从素材数据中移除（不删除仓库里的物理文件）
7. 点击 **保存到 GitHub**。

新素材会自动出现在素材总览、对应分类、对应年份和详情页。

### 5.5 修改部门日历

入口：

- 日历页工具栏：**+ 安排**
- 日历页当天事件卡右上角：**编辑**

操作：

1. 打开 **日历** 标签页。
2. 填写日期、时间、标题、小组、状态、备注。
3. 点击 **保存安排**。
4. 编辑已有安排时，点击 **删除这条** 可以删除。

保存后日历会立即用新数据重新渲染，不需要等 GitHub Pages。

### 5.6 修改部门工作内容

入口：

- 任意部门页 Hero 右侧：**编辑部门内容**
- 往期文件 / 日常要求 / 部门成员区块：对应编辑按钮

操作：

1. 打开 **部门** 标签页，或从部门页按钮进入并自动选中当前部门。
2. 可修改：
   - 部门名称、英文名、一句话、介绍
   - 协作节奏、交付范围
   - 日常要求（每行一条）
   - 成员（每行：`姓名 | 角色 | 邮箱 | 微信 | 简介`）
   - 封面图和替代文字
   - 部门归档文件（勾选保留，或上传新文件）
3. 点击 **保存部门**。

部门页不会立即重绘，保存后刷新页面或等待 GitHub Pages 发布即可。

### 5.7 修改字体、强调色和网页图片

打开 **外观** 标签页。

字体：

1. 选择正文 / 界面字体、标题字体、英文 / 标签字体。
2. 选择强调色，或填写 6 位 HEX。
3. 点击 **保存字体与颜色**。
4. 刷新前台页面查看。

当前可选字体来自页面已经加载的 Google Fonts：

- Noto Sans SC
- Noto Serif SC
- Geist
- 系统默认

如果要使用全新的字体文件，需要：

1. 在所有页面的 `<head>` 增加该字体的 Google Fonts `<link>`。
2. 在 `js/editor.js` 的 `FONT_OPTIONS` 中增加对应选项。

图片：

1. 点击快捷按钮选择首页首屏或部门封面。
2. 也可以手动填写任意 `assets/...` 图片路径。
3. 选择新图片。
4. 选择 **只替换文件**，或同时设为首页 / 某部门封面。
5. 点击 **上传并保存**。

素材详情页的主图建议在 **素材** 标签页里替换，这样会同时更新该素材的 `image` 和作者信息。

### 5.8 保存后多久生效

- 保存 = 在 GitHub 生成一次 commit。
- GitHub Pages 通常需要 **几十秒到 2 分钟** 重新发布。
- 页面没变化时先按 `Ctrl + F5`。
- 仍然没变化时，到 GitHub 仓库的 **Actions / Pages** 查看发布状态。
- 素材和日历保存后会在当前页面立即更新；部门页和字体/封面通常需要刷新。

### 5.9 常见问题

| 现象 | 处理 |
|---|---|
| 输入密码没反应 | 刷新页面后重试；密码区分大小写 |
| 测试连接 401 | Token 填错或已过期，重新生成 |
| 测试连接 403 | Token 没有本仓库 Contents 读写权限 |
| 测试连接 404 | 仓库所有者 / 仓库名 / 分支填错 |
| 保存失败 409 / 422 | 远程文件已被别人修改，关闭抽屉刷新页面后重试 |
| 图片不显示 | 路径大小写不一致，或 GitHub Pages 还没发布完 |
| 字体没变化 | 刷新缓存，或检查所选字体是否已加载 |
| 文件超过 24 MB | 单文件限制 24 MB，先压缩 |

> 编辑器会重写 `data/content.js` 的 JSON 格式。内容不变，但 Git diff 可能显示整份文件重新排版，这是正常的。

---
## 6. 手动修改（备用）

如果不想使用 Token，也可以直接在 GitHub 网页上改文件。

### 在 GitHub 网页上传图片或文件

1. 打开仓库，进入目标文件夹，例如 `assets/materials/` 或 `assets/files/`。
2. 点击 **Add file → Upload files**。
3. 拖入图片/文件，填写 commit message，点击 **Commit changes**。
4. 回到 `data/content.js`，点击右上角铅笔图标编辑。
5. 在对应数组里增加或修改对象，使用上面的字段结构。
6. 点击 **Commit changes**。

图片和文件路径必须与 `data/content.js` 里写的路径完全一致，包括大小写。

### 新增一个部门

1. 复制 `data/content.js` 中一个部门对象。
2. 修改 `id`、`slug`、`page`、名称、颜色、介绍、成员、文件、gallery。
3. 复制 `departments/photography.html` 为 `departments/新id.html`。
4. 把 `data-department` 改成新 id，并把 `<title>` 改掉。
5. 在 `data.navigation` 的部门 children 中增加链接。
6. 把新照片放进 `assets/departments/`，文件放进 `assets/files/`。

### 新增一件素材

1. 把图片放进 `assets/materials/`。
2. 在 `materials` 数组增加对象，填 `author` 与 `files`。
3. 不需要新建页面；`material.html?id=新id` 会自动生成详情页。
4. 分类页与年份组会自动出现。

### 新增一个归档文件

1. 文件放进 `assets/files/`。
2. 在部门 `files` 或素材 `files` 中增加文件对象。
3. PDF 自动内嵌预览；DOCX/XLSX/PPTX 提供信息与下载。

### 新增一条日历/灵感/品牌

直接在对应数组追加对象，页面会自动渲染。不需要改 HTML。

---

## 7. 本地预览

直接双击 `index.html` 也可以打开，但推荐使用本地服务器，避免 PDF/文件预览与缓存问题：

```bash
python -m http.server 8000
```

访问 <http://localhost:8000>。

本地也可以测试编辑模式：打开任意页面 → 右上角 **编辑** → 输入密码。建议用本地服务器而不是直接双击 HTML，避免部分浏览器对 Web Crypto / 文件预览的限制。

---

## 8. 部署到 GitHub Pages

1. 提交所有文件：

```bash
git add .
git commit -m "Restructure site into department and archive pages"
git push
```

2. GitHub 仓库 **Settings → Pages**：
   - Source: **Deploy from a branch**
   - Branch: `main`
   - Folder: `/ (root)`

3. 等待发布后访问：

```text
https://<用户名>.github.io/<仓库名>/
```

`.nojekyll` 已包含，静态文件和 `assets/files/` 会正常提供。

---

## 9. 维护约定

- 所有内容改动优先改 `data/content.js`，不要改 HTML 里的占位结构。
- 日常上传素材、改字体/颜色、换网页图片，优先用页面右上角的 **编辑**，它会自动提交 GitHub。
- `data.theme` 控制全站字体和强调色；编辑器写回后刷新前台即可。
- 页面 JS 只负责渲染，不直接写死文案。
- CSS 按模块追加；通用变量在 `base.css` 的 `:root`。
- 文件路径统一相对于项目根目录，例如 `assets/files/xxx.pdf`。
- 成员姓名、邮箱、微信、示例文件目前是**占位数据**，上线前请替换成真实信息。
- Token 只保存在浏览器本地；不要把 Token 写进任何文件、Issue 或截图。
- 编辑密码的 SHA-256 哈希在 `js/editor.js` 的 `PASSWORD_HASH`；修改密码时同步替换这个哈希。
- 所有动态效果（悬停下拉、书页流动、玻璃、页面进入）都集中在 `layout.css` / `department.css` / 各模块 JS 中，后续可在不改内容的前提下整体替换。
