/*
  浙大青素品牌运营部 · 多页面站点数据
  ------------------------------------------------------------
  这是整站的内容源。页面、目录、文件列表、作者信息和页脚都从这里读取。
  修改后刷新页面即可。图片路径、文件路径均相对于项目根目录。
*/
window.QINGSU_DATA = {
  "meta": {
    "brand": "ZJUQS-Brand",
    "brandCn": "浙大青素品牌运营部",
    "title": "浙大青素品牌运营部 · 让品牌被看见，也被认真记住",
    "description": "浙江大学青素品牌运营部：负责青素品牌的视觉、内容、传播与内部协作。摄影、推文、海报与内建，记录青素品牌的视觉、内容与共同现场。",
    "heroKicker": "ZJU QINGSU / BRAND OPERATIONS",
    "heroTitle": [
      "让品牌被看见，",
      "也被认真记住。"
    ],
    "heroIntro": "浙江大学青素品牌运营部，负责青素品牌的视觉、内容、传播与内部协作。我们用摄影记录现场，用文字校准语气，用设计压缩观点，让品牌在每一次出现里保持一致，也保持新鲜。",
    "heroImage": "assets/brand/hero.webp",
    "heroImageAlt": "冰川河流穿过火山谷地，流向远处的雪山",
    "location": "ZHEJIANG UNIVERSITY · HANGZHOU",
    "updated": "2026-12-10",
    "stats": [
      {
        "value": "04",
        "label": "职能小组"
      },
      {
        "value": "128",
        "label": "年度内容"
      },
      {
        "value": "1998",
        "label": "品牌年份"
      }
    ]
  },
  "theme": {
    "fontSans": "\"Noto Sans SC\", \"Geist\", \"Inter\", system-ui, sans-serif",
    "fontBrand": "\"Geist\", \"Noto Sans SC\", \"Inter\", system-ui, sans-serif",
    "fontDisplay": "\"Noto Serif SC\", \"Songti SC\", \"SimSun\", serif",
    "accent": "#d8ff63"
  },
  "sections": {
    "calendar": {
      "kicker": "02 / WORKING CALENDAR",
      "title": "工作日历",
      "lead": "把青素的拍摄、发布、评审与内建放在同一张图上。点击日期查看当天安排，按小组筛选当月节奏。"
    },
    "materials": {
      "kicker": "03 / SELECTED WORK",
      "title": "历年素材精选",
      "lead": "青素的海报、推文与物料。不是作品集的全部，而是我们愿意反复回看的那些片段。"
    },
    "inspiration": {
      "kicker": "04 / FIELD NOTES",
      "title": "灵感收集",
      "lead": "随手存下的画面、句子和颜色。灵感不是库存，是被重新连接的可能性。"
    },
    "brand": {
      "kicker": "05 / BRAND ARCHIVE",
      "title": "历年品牌介绍",
      "lead": "每一年，我们都会为青素重新写一次自我介绍。语气在变，观看的方式也在变。"
    }
  },
  "departments": [
    {
      "id": "photography",
      "index": "01",
      "name": "摄影",
      "en": "PHOTOGRAPHY",
      "color": "#9fd8e3",
      "tagline": "先看见，再记录。",
      "description": "摄影组负责青素品牌日常、校园现场与人物故事的视觉采集。我们追求的不是精修后的完美，而是现场真实发生的判断、关系与光线。",
      "cadence": "每周 2 次拍摄 · 48 小时内初修",
      "image": "assets/departments/photography.webp",
      "imageAlt": "航拍视角下蓝白色冰川与融水河流",
      "deliverables": [
        "日常记录",
        "项目跟拍",
        "人物肖像",
        "空间静物"
      ],
      "requirements": [
        "拍摄前 24 小时完成脚本、场景清单与设备检查。",
        "每日拍摄结束前，提交 9 张现场精选至共享盘。",
        "原片完整保留，命名为「日期_项目_摄影师」，48 小时内完成初修。",
        "涉及人物肖像必须取得书面授权，敏感画面先内部复核。",
        "每周五 17:00 前完成一次本周视觉复盘，沉淀 3 条可复用经验。"
      ],
      "slug": "photography",
      "page": "departments/photography.html",
      "members": [
        {
          "name": "摄影负责人",
          "role": "统筹 / 现场拍摄",
          "email": "photography@qingsu.zju.edu.cn",
          "wechat": "qingsu_photo",
          "bio": "负责拍摄计划、现场判断与最终交付。"
        },
        {
          "name": "后期协作",
          "role": "初修 / 资产归档",
          "email": "photo.edit@qingsu.zju.edu.cn",
          "wechat": "qingsu_edit",
          "bio": "负责初修、色彩统一与影像资产索引。"
        },
        {
          "name": "内容记录",
          "role": "脚本 / 采访",
          "email": "photo.story@qingsu.zju.edu.cn",
          "wechat": "qingsu_story",
          "bio": "负责现场文字、人物采访与拍摄脚本。"
        }
      ],
      "files": [
        {
          "id": "photo-review",
          "title": "摄影组 2026 视觉复盘",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/photography-2026-review.pdf",
          "size": "258 KB",
          "description": "年度拍摄、现场记录与视觉资产整理。"
        },
        {
          "id": "photo-handbook",
          "title": "摄影执行手册",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/photography-handbook.docx",
          "size": "36 KB",
          "description": "从拍摄前准备到原片归档的完整流程。"
        },
        {
          "id": "photo-archive",
          "title": "影像资产归档表",
          "category": "归档表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/photography-archive.xlsx",
          "size": "5 KB",
          "description": "按日期、项目、摄影师与文件类型建立的索引。"
        },
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        }
      ],
      "gallery": [
        {
          "src": "assets/departments/gallery/photography-01.webp",
          "alt": "冰川影像 01",
          "caption": "现场 / 冰川的纹理"
        },
        {
          "src": "assets/departments/gallery/photography-02.webp",
          "alt": "冰川影像 02",
          "caption": "现场 / 光线的边缘"
        },
        {
          "src": "assets/departments/gallery/photography-03.webp",
          "alt": "冰川影像 03",
          "caption": "现场 / 蓝色的层次"
        },
        {
          "src": "assets/departments/gallery/photography-04.webp",
          "alt": "冰川影像 04",
          "caption": "现场 / 被记录的时间"
        }
      ],
      "stats": [
        {
          "value": "4",
          "label": "归档文件"
        },
        {
          "value": "3",
          "label": "小组成员"
        },
        {
          "value": "4",
          "label": "现场书页"
        }
      ]
    },
    {
      "id": "social",
      "index": "02",
      "name": "推文",
      "en": "SOCIAL",
      "color": "#e8b463",
      "tagline": "让信号穿过噪音。",
      "description": "推文组负责青素品牌账号的选题、写作、发布与社群反馈。我们把每一次发布当成一次小型的编辑实践：有观点、有节奏、有下文。",
      "cadence": "每日 1 条 · 每周 1 次选题会",
      "image": "assets/departments/social.webp",
      "imageAlt": "夕阳下连绵起伏的橙色沙丘",
      "deliverables": [
        "日常推文",
        "专题策划",
        "账号运营",
        "数据复盘"
      ],
      "requirements": [
        "每日 10:30 前完成当日选题卡：标题、核心句、配图方向、发布时间。",
        "文案默认提供 3 版，事实与引用必须二次核对。",
        "发布后 2 小时内回复评论与私信，异常反馈同步群内。",
        "每周一输出上周数据复盘，至少提出 1 个下周实验。",
        "禁止使用未授权字体、图片与未确认的外部数据。"
      ],
      "slug": "social",
      "page": "departments/social.html",
      "members": [
        {
          "name": "推文负责人",
          "role": "选题 / 终审",
          "email": "social@qingsu.zju.edu.cn",
          "wechat": "qingsu_social",
          "bio": "负责账号语气、选题节奏与最终发布。"
        },
        {
          "name": "编辑",
          "role": "写作 / 采访",
          "email": "social.edit@qingsu.zju.edu.cn",
          "wechat": "qingsu_write",
          "bio": "负责长文、专题与人物采访的写作。"
        },
        {
          "name": "社群运营",
          "role": "发布 / 互动",
          "email": "social.community@qingsu.zju.edu.cn",
          "wechat": "qingsu_community",
          "bio": "负责评论、私信、社群反馈与数据记录。"
        }
      ],
      "files": [
        {
          "id": "social-review",
          "title": "推文组 2026 内容复盘",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/social-2026-review.pdf",
          "size": "252 KB",
          "description": "年度选题、发布节奏与互动数据复盘。"
        },
        {
          "id": "social-handbook",
          "title": "推文编辑规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/social-handbook.docx",
          "size": "36 KB",
          "description": "选题、写作、发布与反馈的标准流程。"
        },
        {
          "id": "content-index",
          "title": "年度内容索引",
          "category": "归档表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/content-index.xlsx",
          "size": "5 KB",
          "description": "所有已发布内容的日期、类型、负责人和归档位置。"
        },
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        }
      ],
      "gallery": [
        {
          "src": "assets/departments/gallery/social-01.webp",
          "alt": "沙丘影像 01",
          "caption": "现场 / 风的方向"
        },
        {
          "src": "assets/departments/gallery/social-02.webp",
          "alt": "沙丘影像 02",
          "caption": "现场 / 沙的层次"
        },
        {
          "src": "assets/departments/gallery/social-03.webp",
          "alt": "沙丘影像 03",
          "caption": "现场 / 落日的温度"
        },
        {
          "src": "assets/departments/gallery/social-04.webp",
          "alt": "沙丘影像 04",
          "caption": "现场 / 一条很长的线"
        }
      ],
      "stats": [
        {
          "value": "4",
          "label": "归档文件"
        },
        {
          "value": "3",
          "label": "小组成员"
        },
        {
          "value": "4",
          "label": "现场书页"
        }
      ]
    },
    {
      "id": "poster",
      "index": "03",
      "name": "海报",
      "en": "POSTER",
      "color": "#f07a50",
      "tagline": "一张海报，应该先于语言抵达。",
      "description": "海报组负责青素品牌从概念到落地的平面表达，包括品牌海报、活动物料与跨部门视觉需求。我们要求每一张画面在 3 秒内说清重点，也经得起 3 分钟的细看。",
      "cadence": "需求 T+3 交付 · 每周设计评审",
      "image": "assets/departments/poster.webp",
      "imageAlt": "夜色中喷发的火山与熔岩流",
      "deliverables": [
        "品牌海报",
        "活动视觉",
        "社媒配图",
        "印刷物料"
      ],
      "requirements": [
        "接需求时必须确认：目标、受众、尺寸、截止时间与审批人。",
        "每个项目先出 2 个方向的草图，再进入完整执行。",
        "交付文件包含可编辑源文件、PDF、PNG 与字体清单。",
        "印刷前完成打样与色彩校验，保留 3mm 出血。",
        "所有输出统一归档至 assets/materials/年份_项目/。"
      ],
      "slug": "poster",
      "page": "departments/poster.html",
      "members": [
        {
          "name": "海报负责人",
          "role": "概念 / 视觉统筹",
          "email": "poster@qingsu.zju.edu.cn",
          "wechat": "qingsu_poster",
          "bio": "负责概念方向、视觉系统与最终审批。"
        },
        {
          "name": "视觉设计",
          "role": "排版 / 图形",
          "email": "poster.design@qingsu.zju.edu.cn",
          "wechat": "qingsu_design",
          "bio": "负责字体、版式、图形与延展设计。"
        },
        {
          "name": "印刷对接",
          "role": "打样 / 物料",
          "email": "poster.print@qingsu.zju.edu.cn",
          "wechat": "qingsu_print",
          "bio": "负责印前检查、打样与物料验收。"
        }
      ],
      "files": [
        {
          "id": "poster-review",
          "title": "海报组 2026 作品集",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/poster-2026-review.pdf",
          "size": "256 KB",
          "description": "年度品牌海报、活动视觉与印刷物料存档。"
        },
        {
          "id": "poster-delivery",
          "title": "海报交付规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/poster-delivery.docx",
          "size": "36 KB",
          "description": "接需求、出草图、交付与归档的规范。"
        },
        {
          "id": "poster-pitch",
          "title": "2027 品牌视觉方向提案",
          "category": "提案",
          "year": "2026",
          "format": "PPTX",
          "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "path": "assets/files/poster-pitch.pptx",
          "size": "30 KB",
          "description": "延续与断开两个方向的内部讨论稿。"
        },
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        }
      ],
      "gallery": [
        {
          "src": "assets/departments/gallery/poster-01.webp",
          "alt": "火山影像 01",
          "caption": "现场 / 地表的能量"
        },
        {
          "src": "assets/departments/gallery/poster-02.webp",
          "alt": "火山影像 02",
          "caption": "现场 / 红色的路径"
        },
        {
          "src": "assets/departments/gallery/poster-03.webp",
          "alt": "火山影像 03",
          "caption": "现场 / 夜色与熔岩"
        },
        {
          "src": "assets/departments/gallery/poster-04.webp",
          "alt": "火山影像 04",
          "caption": "现场 / 仍在形成"
        }
      ],
      "stats": [
        {
          "value": "4",
          "label": "归档文件"
        },
        {
          "value": "3",
          "label": "小组成员"
        },
        {
          "value": "4",
          "label": "现场书页"
        }
      ]
    },
    {
      "id": "inside",
      "index": "04",
      "name": "内建",
      "en": "INSIDE",
      "color": "#b7d66a",
      "tagline": "先照顾好现场，再谈作品。",
      "description": "内建组负责青素品牌运营部的文化、流程与协作体验：例会、文档、空间、团建与新人融入。让创作发生得更顺畅，是我们唯一的产品。",
      "cadence": "每周 1 次例会 · 每月 1 次共创",
      "image": "assets/departments/internal.webp",
      "imageAlt": "晨光中沿山脊徒步的团队成员",
      "deliverables": [
        "例会机制",
        "文档规范",
        "空间维护",
        "团队活动"
      ],
      "requirements": [
        "每周一 10:00 站会，15 分钟内同步优先级与阻塞项。",
        "所有项目必须有共享文档，会议结束 24 小时内更新结论与待办。",
        "每月最后一周组织一次跨组共创，输出可执行的下月选题。",
        "新成员入职 7 天内完成工具、流程与文化三份清单。",
        "公共空间每日离场前复位，物料借用登记后归位。"
      ],
      "slug": "inside",
      "page": "departments/inside.html",
      "members": [
        {
          "name": "内建负责人",
          "role": "流程 / 协作",
          "email": "inside@qingsu.zju.edu.cn",
          "wechat": "qingsu_inside",
          "bio": "负责例会、文档规范与跨组协作。"
        },
        {
          "name": "文档与流程",
          "role": "文档 / 复盘",
          "email": "inside.docs@qingsu.zju.edu.cn",
          "wechat": "qingsu_docs",
          "bio": "负责模板、会议结论与知识库维护。"
        },
        {
          "name": "空间与物料",
          "role": "空间 / 物料",
          "email": "inside.space@qingsu.zju.edu.cn",
          "wechat": "qingsu_space",
          "bio": "负责公共空间、物料借用与活动执行。"
        }
      ],
      "files": [
        {
          "id": "inside-review",
          "title": "内建组 2026 协作报告",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/inside-2026-review.pdf",
          "size": "251 KB",
          "description": "会议、文档、空间与团队协作的年度总结。"
        },
        {
          "id": "inside-handbook",
          "title": "部门协作手册",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/inside-handbook.docx",
          "size": "36 KB",
          "description": "例会、文档、空间与物料借用的协作约定。"
        },
        {
          "id": "inside-budget",
          "title": "年度物料预算",
          "category": "预算表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/inside-budget.xlsx",
          "size": "5 KB",
          "description": "帆布袋、贴纸与笔记本的成本和状态。"
        },
        {
          "id": "photo-release",
          "title": "肖像授权模板",
          "category": "模板",
          "year": "2025",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/photo-release.docx",
          "size": "36 KB",
          "description": "人物拍摄前需要完成的书面授权模板。"
        }
      ],
      "gallery": [
        {
          "src": "assets/departments/gallery/inside-01.webp",
          "alt": "团队徒步 01",
          "caption": "现场 / 一起往前走"
        },
        {
          "src": "assets/departments/gallery/inside-02.webp",
          "alt": "团队徒步 02",
          "caption": "现场 / 山脊上的队伍"
        },
        {
          "src": "assets/departments/gallery/inside-03.webp",
          "alt": "团队徒步 03",
          "caption": "现场 / 早于日出的出发"
        },
        {
          "src": "assets/departments/gallery/inside-04.webp",
          "alt": "团队徒步 04",
          "caption": "现场 / 共同的现场"
        }
      ],
      "stats": [
        {
          "value": "4",
          "label": "归档文件"
        },
        {
          "value": "3",
          "label": "小组成员"
        },
        {
          "value": "4",
          "label": "现场书页"
        }
      ]
    }
  ],
  "calendar": [
    {
      "id": "evt-20261201-01",
      "date": "2026-12-01",
      "time": "10:00",
      "title": "12 月品牌选题会",
      "dept": "social",
      "status": "已完成",
      "note": "确认「青素在场」冬季专题与期末季内容排期。"
    },
    {
      "id": "evt-20261202-01",
      "date": "2026-12-02",
      "time": "09:30",
      "title": "青素冬季人物棚拍",
      "dept": "photography",
      "status": "已完成",
      "note": "棚 A，学生模特 2 位，妆造 08:30 到场。"
    },
    {
      "id": "evt-20261203-01",
      "date": "2026-12-03",
      "time": "14:00",
      "title": "「山海之间」主视觉二审",
      "dept": "poster",
      "status": "已完成",
      "note": "确认青素冬季主视觉与 3 个延展尺寸。"
    },
    {
      "id": "evt-20261204-01",
      "date": "2026-12-04",
      "time": "18:00",
      "title": "本周素材归档",
      "dept": "inside",
      "status": "已完成",
      "note": "原片、初修与发布版本统一入库。"
    },
    {
      "id": "evt-20261207-01",
      "date": "2026-12-07",
      "time": "10:00",
      "title": "周一站会",
      "dept": "inside",
      "status": "已完成",
      "note": "同步本周优先级与三个阻塞项。"
    },
    {
      "id": "evt-20261208-01",
      "date": "2026-12-08",
      "time": "11:00",
      "title": "推文数据复盘",
      "dept": "social",
      "status": "已完成",
      "note": "本周互动率提升 18%，继续测试长文开头。"
    },
    {
      "id": "evt-20261209-01",
      "date": "2026-12-09",
      "time": "15:00",
      "title": "棚拍补拍",
      "dept": "photography",
      "status": "进行中",
      "note": "补拍细节与人物侧脸，预计 18:00 收工。"
    },
    {
      "id": "evt-20261210-01",
      "date": "2026-12-10",
      "time": "10:30",
      "title": "日常选题会",
      "dept": "social",
      "status": "进行中",
      "note": "确定「青素在场」第三篇与期末季互动话题。"
    },
    {
      "id": "evt-20261210-02",
      "date": "2026-12-10",
      "time": "16:00",
      "title": "海报印刷打样",
      "dept": "poster",
      "status": "待办",
      "note": "打样 2 版，重点看深绿与荧光绿的偏差。"
    },
    {
      "id": "evt-20261211-01",
      "date": "2026-12-11",
      "time": "09:00",
      "title": "冬季校园品牌片外景",
      "dept": "photography",
      "status": "待办",
      "note": "紫金港校区，日出前 1 小时集合。"
    },
    {
      "id": "evt-20261214-01",
      "date": "2026-12-14",
      "time": "10:00",
      "title": "周会 / 月度复盘",
      "dept": "inside",
      "status": "待办",
      "note": "各组准备 5 分钟复盘，输出下月优先级。"
    },
    {
      "id": "evt-20261215-01",
      "date": "2026-12-15",
      "time": "14:00",
      "title": "专题「青素在场」上线",
      "dept": "social",
      "status": "待办",
      "note": "三平台同步，18:00 前完成首轮互动。"
    },
    {
      "id": "evt-20261217-01",
      "date": "2026-12-17",
      "time": "13:30",
      "title": "青素文创到货验收",
      "dept": "inside",
      "status": "待办",
      "note": "帆布袋、贴纸与笔记本，抽检色差与工艺。"
    },
    {
      "id": "evt-20261218-01",
      "date": "2026-12-18",
      "time": "18:30",
      "title": "冬至内建晚餐",
      "dept": "inside",
      "status": "待办",
      "note": "不聊 KPI，只带一件今年最喜欢的作品。"
    },
    {
      "id": "evt-20261222-01",
      "date": "2026-12-22",
      "time": "10:00",
      "title": "年末素材盘点",
      "dept": "inside",
      "status": "待办",
      "note": "核对全年 128 件内容与授权文件。"
    },
    {
      "id": "evt-20261223-01",
      "date": "2026-12-23",
      "time": "15:00",
      "title": "2027 品牌视觉方向提案",
      "dept": "poster",
      "status": "待办",
      "note": "准备 2 个方向：延续与断开。"
    },
    {
      "id": "evt-20261225-01",
      "date": "2026-12-25",
      "time": "11:00",
      "title": "圣诞特别推文",
      "dept": "social",
      "status": "待办",
      "note": "不借势，只分享一张今年冬天的照片。"
    },
    {
      "id": "evt-20261228-01",
      "date": "2026-12-28",
      "time": "10:00",
      "title": "年度复盘 / 作品集整理",
      "dept": "inside",
      "status": "待办",
      "note": "每人选 3 件作品，说清楚为什么。"
    },
    {
      "id": "evt-20261230-01",
      "date": "2026-12-30",
      "time": "16:00",
      "title": "12 月内容总归档",
      "dept": "inside",
      "status": "待办",
      "note": "关闭本月所有项目，更新素材索引。"
    },
    {
      "id": "evt-20270105-01",
      "date": "2027-01-05",
      "time": "10:00",
      "title": "新年品牌选题会",
      "dept": "social",
      "status": "待办",
      "note": "为第一周准备 3 个不追热点的选题。"
    }
  ],
  "materials": [
    {
      "id": "mat-001",
      "title": "青素·山海之间",
      "type": "海报",
      "year": "2026",
      "dept": "poster",
      "image": "assets/materials/poster-mountains.webp",
      "imageAlt": "深绿色背景下的大字海报「山海之间」",
      "description": "青素冬季品牌海报。用山的层叠与海的水平线，讲一种既远又近的观看。",
      "tags": [
        "品牌海报",
        "字体",
        "冬季"
      ],
      "link": "",
      "author": {
        "name": "青素海报组",
        "role": "视觉设计 / 排版",
        "email": "poster@qingsu.zju.edu.cn",
        "bio": "负责青素品牌海报、活动视觉与印刷物料。习惯先把观点压成一个清楚的画面，再处理细节。"
      },
      "files": [
        {
          "id": "poster-review",
          "title": "海报组 2026 作品集",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/poster-2026-review.pdf",
          "size": "256 KB",
          "description": "年度品牌海报、活动视觉与印刷物料存档。"
        },
        {
          "id": "poster-delivery",
          "title": "海报交付规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/poster-delivery.docx",
          "size": "36 KB",
          "description": "接需求、出草图、交付与归档的规范。"
        },
        {
          "id": "poster-pitch",
          "title": "2027 品牌视觉方向提案",
          "category": "提案",
          "year": "2026",
          "format": "PPTX",
          "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "path": "assets/files/poster-pitch.pptx",
          "size": "30 KB",
          "description": "延续与断开两个方向的内部讨论稿。"
        },
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        }
      ],
      "content": "青素冬季品牌海报。用山的层叠与海的水平线，讲一种既远又近的观看。\n\n创作说明：这张作品服务于青素 2026 年的品牌表达。我们在品牌海报、字体之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-002",
      "title": "NOISE / 青素字体实验",
      "type": "海报",
      "year": "2026",
      "dept": "poster",
      "image": "assets/materials/poster-noise.webp",
      "imageAlt": "荧光绿背景上的黑色大字 NOISE 与中文噪音",
      "description": "青素字体实验系列第 3 期。把噪音从干扰变成一种可被编排的节奏。",
      "tags": [
        "字体实验",
        "系列",
        "荧光绿"
      ],
      "link": "",
      "author": {
        "name": "青素海报组",
        "role": "视觉设计 / 排版",
        "email": "poster@qingsu.zju.edu.cn",
        "bio": "负责青素品牌海报、活动视觉与印刷物料。习惯先把观点压成一个清楚的画面，再处理细节。"
      },
      "files": [
        {
          "id": "poster-review",
          "title": "海报组 2026 作品集",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/poster-2026-review.pdf",
          "size": "256 KB",
          "description": "年度品牌海报、活动视觉与印刷物料存档。"
        },
        {
          "id": "poster-delivery",
          "title": "海报交付规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/poster-delivery.docx",
          "size": "36 KB",
          "description": "接需求、出草图、交付与归档的规范。"
        },
        {
          "id": "poster-pitch",
          "title": "2027 品牌视觉方向提案",
          "category": "提案",
          "year": "2026",
          "format": "PPTX",
          "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "path": "assets/files/poster-pitch.pptx",
          "size": "30 KB",
          "description": "延续与断开两个方向的内部讨论稿。"
        },
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        }
      ],
      "content": "青素字体实验系列第 3 期。把噪音从干扰变成一种可被编排的节奏。\n\n创作说明：这张作品服务于青素 2026 年的品牌表达。我们在字体实验、系列之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-003",
      "title": "留白·青素品牌哲学",
      "type": "海报",
      "year": "2026",
      "dept": "poster",
      "image": "assets/materials/poster-space.webp",
      "imageAlt": "米白色背景上的「留白」二字与红色圆点",
      "description": "青素品牌哲学海报。没有被说出的部分，也应该成为品牌的一部分。",
      "tags": [
        "品牌哲学",
        "极简",
        "编辑设计"
      ],
      "link": "",
      "author": {
        "name": "青素海报组",
        "role": "视觉设计 / 排版",
        "email": "poster@qingsu.zju.edu.cn",
        "bio": "负责青素品牌海报、活动视觉与印刷物料。习惯先把观点压成一个清楚的画面，再处理细节。"
      },
      "files": [
        {
          "id": "poster-review",
          "title": "海报组 2026 作品集",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/poster-2026-review.pdf",
          "size": "256 KB",
          "description": "年度品牌海报、活动视觉与印刷物料存档。"
        },
        {
          "id": "poster-delivery",
          "title": "海报交付规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/poster-delivery.docx",
          "size": "36 KB",
          "description": "接需求、出草图、交付与归档的规范。"
        },
        {
          "id": "poster-pitch",
          "title": "2027 品牌视觉方向提案",
          "category": "提案",
          "year": "2026",
          "format": "PPTX",
          "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "path": "assets/files/poster-pitch.pptx",
          "size": "30 KB",
          "description": "延续与断开两个方向的内部讨论稿。"
        },
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        }
      ],
      "content": "青素品牌哲学海报。没有被说出的部分，也应该成为品牌的一部分。\n\n创作说明：这张作品服务于青素 2026 年的品牌表达。我们在品牌哲学、极简之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-004",
      "title": "迁徙·青素年度主题",
      "type": "海报",
      "year": "2025",
      "dept": "poster",
      "image": "assets/materials/poster-migration.webp",
      "imageAlt": "橙红色背景上的「迁徙」与层叠弧线",
      "description": "青素年度主题海报。迁徙不是离开，而是带着自己的坐标移动。",
      "tags": [
        "年度主题",
        "插画",
        "橙色"
      ],
      "link": "",
      "author": {
        "name": "青素海报组",
        "role": "视觉设计 / 排版",
        "email": "poster@qingsu.zju.edu.cn",
        "bio": "负责青素品牌海报、活动视觉与印刷物料。习惯先把观点压成一个清楚的画面，再处理细节。"
      },
      "files": [
        {
          "id": "poster-review",
          "title": "海报组 2026 作品集",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/poster-2026-review.pdf",
          "size": "256 KB",
          "description": "年度品牌海报、活动视觉与印刷物料存档。"
        },
        {
          "id": "poster-delivery",
          "title": "海报交付规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/poster-delivery.docx",
          "size": "36 KB",
          "description": "接需求、出草图、交付与归档的规范。"
        },
        {
          "id": "poster-pitch",
          "title": "2027 品牌视觉方向提案",
          "category": "提案",
          "year": "2026",
          "format": "PPTX",
          "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "path": "assets/files/poster-pitch.pptx",
          "size": "30 KB",
          "description": "延续与断开两个方向的内部讨论稿。"
        },
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        }
      ],
      "content": "青素年度主题海报。迁徙不是离开，而是带着自己的坐标移动。\n\n创作说明：这张作品服务于青素 2025 年的品牌表达。我们在年度主题、插画之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-005",
      "title": "新声·青素品牌升级",
      "type": "海报",
      "year": "2025",
      "dept": "poster",
      "image": "assets/materials/poster-voice.webp",
      "imageAlt": "深蓝色与粉色渐变背景上的「新声」海报",
      "description": "青素品牌升级发布视觉。新的语气不是更响，而是更清楚。",
      "tags": [
        "品牌升级",
        "发布",
        "渐变"
      ],
      "link": "",
      "author": {
        "name": "青素海报组",
        "role": "视觉设计 / 排版",
        "email": "poster@qingsu.zju.edu.cn",
        "bio": "负责青素品牌海报、活动视觉与印刷物料。习惯先把观点压成一个清楚的画面，再处理细节。"
      },
      "files": [
        {
          "id": "poster-review",
          "title": "海报组 2026 作品集",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/poster-2026-review.pdf",
          "size": "256 KB",
          "description": "年度品牌海报、活动视觉与印刷物料存档。"
        },
        {
          "id": "poster-delivery",
          "title": "海报交付规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/poster-delivery.docx",
          "size": "36 KB",
          "description": "接需求、出草图、交付与归档的规范。"
        },
        {
          "id": "poster-pitch",
          "title": "2027 品牌视觉方向提案",
          "category": "提案",
          "year": "2026",
          "format": "PPTX",
          "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "path": "assets/files/poster-pitch.pptx",
          "size": "30 KB",
          "description": "延续与断开两个方向的内部讨论稿。"
        },
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        }
      ],
      "content": "青素品牌升级发布视觉。新的语气不是更响，而是更清楚。\n\n创作说明：这张作品服务于青素 2025 年的品牌表达。我们在品牌升级、发布之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-006",
      "title": "日常史诗·青素年度回顾",
      "type": "海报",
      "year": "2024",
      "dept": "poster",
      "image": "assets/materials/poster-epic.webp",
      "imageAlt": "米色背景上的拼贴海报「日常史诗」",
      "description": "青素年度回顾海报。宏大的叙事，最后都落在具体的一天里。",
      "tags": [
        "年度回顾",
        "拼贴",
        "编辑"
      ],
      "link": "",
      "author": {
        "name": "青素海报组",
        "role": "视觉设计 / 排版",
        "email": "poster@qingsu.zju.edu.cn",
        "bio": "负责青素品牌海报、活动视觉与印刷物料。习惯先把观点压成一个清楚的画面，再处理细节。"
      },
      "files": [
        {
          "id": "poster-review",
          "title": "海报组 2026 作品集",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/poster-2026-review.pdf",
          "size": "256 KB",
          "description": "年度品牌海报、活动视觉与印刷物料存档。"
        },
        {
          "id": "poster-delivery",
          "title": "海报交付规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/poster-delivery.docx",
          "size": "36 KB",
          "description": "接需求、出草图、交付与归档的规范。"
        },
        {
          "id": "poster-pitch",
          "title": "2027 品牌视觉方向提案",
          "category": "提案",
          "year": "2026",
          "format": "PPTX",
          "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
          "path": "assets/files/poster-pitch.pptx",
          "size": "30 KB",
          "description": "延续与断开两个方向的内部讨论稿。"
        },
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        }
      ],
      "content": "青素年度回顾海报。宏大的叙事，最后都落在具体的一天里。\n\n创作说明：这张作品服务于青素 2024 年的品牌表达。我们在年度回顾、拼贴之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-007",
      "title": "内容不是填充",
      "type": "推文",
      "year": "2026",
      "dept": "social",
      "image": "assets/materials/social-quote.webp",
      "imageAlt": "深蓝色社交卡片上的引言「内容不是填充，是注意力的邀请」",
      "description": "青素品牌账号高互动金句卡。一次关于内容价值的内部共识，也意外成为外部共鸣。",
      "tags": [
        "金句卡",
        "品牌观点",
        "社交"
      ],
      "link": "",
      "author": {
        "name": "青素推文组",
        "role": "编辑 / 内容策划",
        "email": "social@qingsu.zju.edu.cn",
        "bio": "负责青素品牌账号的选题、写作与发布。相信好的内容不是声音更大，而是更早看见。"
      },
      "files": [
        {
          "id": "social-review",
          "title": "推文组 2026 内容复盘",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/social-2026-review.pdf",
          "size": "252 KB",
          "description": "年度选题、发布节奏与互动数据复盘。"
        },
        {
          "id": "social-handbook",
          "title": "推文编辑规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/social-handbook.docx",
          "size": "36 KB",
          "description": "选题、写作、发布与反馈的标准流程。"
        },
        {
          "id": "content-index",
          "title": "年度内容索引",
          "category": "归档表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/content-index.xlsx",
          "size": "5 KB",
          "description": "所有已发布内容的日期、类型、负责人和归档位置。"
        }
      ],
      "content": "青素品牌账号高互动金句卡。一次关于内容价值的内部共识，也意外成为外部共鸣。\n\n创作说明：这张作品服务于青素 2026 年的品牌表达。我们在金句卡、品牌观点之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-008",
      "title": "Week 49 选题清单",
      "type": "推文",
      "year": "2026",
      "dept": "social",
      "image": "assets/materials/social-weekly.webp",
      "imageAlt": "荧光绿背景上的 Week 49 选题清单",
      "description": "青素每周选题清单的视觉化。让编辑部的讨论过程，也成为可发布的内容。",
      "tags": [
        "选题",
        "清单",
        "系列"
      ],
      "link": "",
      "author": {
        "name": "青素推文组",
        "role": "编辑 / 内容策划",
        "email": "social@qingsu.zju.edu.cn",
        "bio": "负责青素品牌账号的选题、写作与发布。相信好的内容不是声音更大，而是更早看见。"
      },
      "files": [
        {
          "id": "social-review",
          "title": "推文组 2026 内容复盘",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/social-2026-review.pdf",
          "size": "252 KB",
          "description": "年度选题、发布节奏与互动数据复盘。"
        },
        {
          "id": "social-handbook",
          "title": "推文编辑规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/social-handbook.docx",
          "size": "36 KB",
          "description": "选题、写作、发布与反馈的标准流程。"
        },
        {
          "id": "content-index",
          "title": "年度内容索引",
          "category": "归档表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/content-index.xlsx",
          "size": "5 KB",
          "description": "所有已发布内容的日期、类型、负责人和归档位置。"
        }
      ],
      "content": "青素每周选题清单的视觉化。让编辑部的讨论过程，也成为可发布的内容。\n\n创作说明：这张作品服务于青素 2026 年的品牌表达。我们在选题、清单之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-009",
      "title": "在边缘工作",
      "type": "推文",
      "year": "2025",
      "dept": "social",
      "image": "assets/materials/social-edge.webp",
      "imageAlt": "深绿色山脉图形与「在边缘工作」文字",
      "description": "青素专题系列封面。记录那些不在中心、却更早看见变化的工作方式。",
      "tags": [
        "专题",
        "封面",
        "工作方法"
      ],
      "link": "",
      "author": {
        "name": "青素推文组",
        "role": "编辑 / 内容策划",
        "email": "social@qingsu.zju.edu.cn",
        "bio": "负责青素品牌账号的选题、写作与发布。相信好的内容不是声音更大，而是更早看见。"
      },
      "files": [
        {
          "id": "social-review",
          "title": "推文组 2026 内容复盘",
          "category": "年度复盘",
          "year": "2026",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/social-2026-review.pdf",
          "size": "252 KB",
          "description": "年度选题、发布节奏与互动数据复盘。"
        },
        {
          "id": "social-handbook",
          "title": "推文编辑规范",
          "category": "执行规范",
          "year": "2026",
          "format": "DOCX",
          "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
          "path": "assets/files/social-handbook.docx",
          "size": "36 KB",
          "description": "选题、写作、发布与反馈的标准流程。"
        },
        {
          "id": "content-index",
          "title": "年度内容索引",
          "category": "归档表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/content-index.xlsx",
          "size": "5 KB",
          "description": "所有已发布内容的日期、类型、负责人和归档位置。"
        }
      ],
      "content": "青素专题系列封面。记录那些不在中心、却更早看见变化的工作方式。\n\n创作说明：这张作品服务于青素 2025 年的品牌表达。我们在专题、封面之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-010",
      "title": "QINGSU 帆布袋",
      "type": "物料",
      "year": "2026",
      "dept": "poster",
      "image": "assets/materials/merch-tote.webp",
      "imageAlt": "米黄色背景上的 QINGSU 帆布袋",
      "description": "青素品牌周边第 1 件。把品牌带走，也把日常带回现场。",
      "tags": [
        "周边",
        "帆布袋",
        "品牌"
      ],
      "link": "",
      "author": {
        "name": "青素视觉组",
        "role": "品牌周边 / 物料",
        "email": "design@qingsu.zju.edu.cn",
        "bio": "负责把青素的视觉语言延伸到可以被触摸的物件上，让品牌从屏幕走进日常。"
      },
      "files": [
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        },
        {
          "id": "content-index",
          "title": "年度内容索引",
          "category": "归档表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/content-index.xlsx",
          "size": "5 KB",
          "description": "所有已发布内容的日期、类型、负责人和归档位置。"
        },
        {
          "id": "inside-budget",
          "title": "年度物料预算",
          "category": "预算表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/inside-budget.xlsx",
          "size": "5 KB",
          "description": "帆布袋、贴纸与笔记本的成本和状态。"
        }
      ],
      "content": "青素品牌周边第 1 件。把品牌带走，也把日常带回现场。\n\n创作说明：这张作品服务于青素 2026 年的品牌表达。我们在周边、帆布袋之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-011",
      "title": "Field Notes 笔记本",
      "type": "物料",
      "year": "2025",
      "dept": "inside",
      "image": "assets/materials/merch-notebook.webp",
      "imageAlt": "深绿色背景上的 Field Notes 笔记本",
      "description": "给青素的每一次拍摄、会议与路上偶遇准备的空白。",
      "tags": [
        "周边",
        "笔记本",
        "内建"
      ],
      "link": "",
      "author": {
        "name": "青素视觉组",
        "role": "品牌周边 / 物料",
        "email": "design@qingsu.zju.edu.cn",
        "bio": "负责把青素的视觉语言延伸到可以被触摸的物件上，让品牌从屏幕走进日常。"
      },
      "files": [
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        },
        {
          "id": "content-index",
          "title": "年度内容索引",
          "category": "归档表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/content-index.xlsx",
          "size": "5 KB",
          "description": "所有已发布内容的日期、类型、负责人和归档位置。"
        },
        {
          "id": "inside-budget",
          "title": "年度物料预算",
          "category": "预算表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/inside-budget.xlsx",
          "size": "5 KB",
          "description": "帆布袋、贴纸与笔记本的成本和状态。"
        }
      ],
      "content": "给青素的每一次拍摄、会议与路上偶遇准备的空白。\n\n创作说明：这张作品服务于青素 2025 年的品牌表达。我们在周边、笔记本之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    },
    {
      "id": "mat-012",
      "title": "QINGSU 贴纸套装",
      "type": "物料",
      "year": "2026",
      "dept": "inside",
      "image": "assets/materials/merch-stickers.webp",
      "imageAlt": "米色背景上的 QINGSU 贴纸套装",
      "description": "六枚贴纸，三种形状。适合贴在电脑、行李箱和不想解释的地方。",
      "tags": [
        "周边",
        "贴纸",
        "视觉"
      ],
      "link": "",
      "author": {
        "name": "青素视觉组",
        "role": "品牌周边 / 物料",
        "email": "design@qingsu.zju.edu.cn",
        "bio": "负责把青素的视觉语言延伸到可以被触摸的物件上，让品牌从屏幕走进日常。"
      },
      "files": [
        {
          "id": "brand-guideline",
          "title": "青素品牌视觉手册",
          "category": "品牌手册",
          "year": "2025",
          "format": "PDF",
          "mime": "application/pdf",
          "path": "assets/files/brand-guideline.pdf",
          "size": "245 KB",
          "description": "品牌色彩、字体、图形与影像使用规范。"
        },
        {
          "id": "content-index",
          "title": "年度内容索引",
          "category": "归档表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/content-index.xlsx",
          "size": "5 KB",
          "description": "所有已发布内容的日期、类型、负责人和归档位置。"
        },
        {
          "id": "inside-budget",
          "title": "年度物料预算",
          "category": "预算表",
          "year": "2026",
          "format": "XLSX",
          "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "path": "assets/files/inside-budget.xlsx",
          "size": "5 KB",
          "description": "帆布袋、贴纸与笔记本的成本和状态。"
        }
      ],
      "content": "六枚贴纸，三种形状。适合贴在电脑、行李箱和不想解释的地方。\n\n创作说明：这张作品服务于青素 2026 年的品牌表达。我们在周边、贴纸之间寻找平衡，让它既能独立成立，也能放回完整的品牌系统中使用。",
      "license": "内部展示 / 已授权"
    }
  ],
  "inspirations": [
    {
      "id": "ins-001",
      "title": "留白是一种主动的设计",
      "source": "青素编辑部 / 2026",
      "image": "assets/inspiration/space.webp",
      "imageAlt": "雾色风景上方的一条红色细线",
      "note": "不是所有空间都需要被填满。留白让观看发生。",
      "link": ""
    },
    {
      "id": "ins-002",
      "title": "节奏来自重复，也来自打断",
      "source": "青素视觉观察 / 2025",
      "image": "assets/inspiration/rhythm.webp",
      "imageAlt": "黑、红、米色竖条构成的建筑节奏",
      "note": "重复建立秩序，打断产生记忆点。",
      "link": ""
    },
    {
      "id": "ins-003",
      "title": "色彩不是装饰，是立场",
      "source": "青素色彩研究 / 2026",
      "image": "assets/inspiration/colour.webp",
      "imageAlt": "荧光绿、橙红、深绿、蓝色与米色色块",
      "note": "先决定要站在哪里，再决定用什么颜色说话。",
      "link": ""
    },
    {
      "id": "ins-004",
      "title": "快是能力，慢是判断",
      "source": "青素工作方法 / 2026",
      "image": "assets/inspiration/slow.webp",
      "imageAlt": "深色背景上的大字「慢」",
      "note": "速度解决抵达，慢决定抵达哪里。",
      "link": ""
    },
    {
      "id": "ins-005",
      "title": "灵感不是等待，而是持续靠近",
      "source": "青素研究笔记 / 2025",
      "image": "assets/inspiration/orbit.webp",
      "imageAlt": "深色背景上的同心轨道与光点",
      "note": "建立一个能反复回来的资料库，比等待灵光更可靠。",
      "link": ""
    },
    {
      "id": "ins-006",
      "title": "不要追赶热点，去成为坐标",
      "source": "青素灵感墙 / 2026",
      "image": "",
      "imageAlt": "",
      "note": "热点会过去，坐标会留下。内容是让人找到青素的方式。",
      "link": ""
    }
  ],
  "brandYears": [
    {
      "id": "brand-2026",
      "year": "2026",
      "title": "RE:WILD / 回到野性",
      "intro": "我们停止抛光，开始观察。",
      "image": "assets/brand/2026.webp",
      "imageAlt": "深绿色背景上的 RE:WILD 品牌视觉",
      "description": "2026 年，青素品牌运营部把镜头从「完美」移回「真实」。品牌语气更短、更具体，也更愿意保留粗糙的边缘。我们相信，野性不是失控，而是对现场保持诚实。",
      "keywords": [
        "观察",
        "真实",
        "野性",
        "现场"
      ]
    },
    {
      "id": "brand-2025",
      "year": "2025",
      "title": "SIGNAL / 让信号穿过噪音",
      "intro": "在过量的内容里，做更清楚的表达。",
      "image": "assets/brand/2025.webp",
      "imageAlt": "蓝色背景上的 SIGNAL 品牌视觉",
      "description": "2025 年，青素重新设计了品牌的表达层级：先给观点，再给解释，最后才给装饰。SIGNAL 是一次关于「少说一点，说准一点」的练习，也奠定了后来所有内容的基本语气。",
      "keywords": [
        "信号",
        "清晰",
        "减法",
        "语气"
      ]
    },
    {
      "id": "brand-2024",
      "year": "2024",
      "title": "COMMON GROUND / 共同的现场",
      "intro": "从个人表达，走向共同语言。",
      "image": "assets/brand/2024.webp",
      "imageAlt": "米色与橙色构成的 COMMON GROUND 品牌视觉",
      "description": "2024 年，青素的四个小组第一次使用同一套视觉与编辑规则。我们开始把「我拍到了什么」变成「我们看见了什么」。共同的现场，不是抹平差异，而是让差异可以对话。",
      "keywords": [
        "共识",
        "协作",
        "现场",
        "语言"
      ]
    },
    {
      "id": "brand-2023",
      "year": "2023",
      "title": "FIRST LIGHT / 第一束光",
      "intro": "我们第一次学会认真观看。",
      "image": "assets/brand/2023.webp",
      "imageAlt": "粉橙色背景上的 FIRST LIGHT 品牌视觉",
      "description": "2023 年，浙大青素品牌运营部正式成立。没有完整的流程，只有一群愿意早起、愿意重拍、愿意为一个标点争论的人。FIRST LIGHT 记录的不是答案，而是我们开始提问的那个清晨。",
      "keywords": [
        "起点",
        "观看",
        "清晨",
        "提问"
      ]
    }
  ],
  "footer": {
    "eyebrow": "06 / BE PART OF QINGSU",
    "title": [
      "让品牌，",
      "成为共同语言。"
    ],
    "text": "如果你也关心品牌如何被看见、被理解、被记住，欢迎加入青素品牌运营部。",
    "email": "zjuqnszfzzx@163.com",
    "note": "浙大青素品牌运营部 · 品牌内容与协作档案",
    "social": [
      {
        "label": "Instagram",
        "href": "https://instagram.com/"
      },
      {
        "label": "小红书",
        "href": "https://www.xiaohongshu.com/"
      },
      {
        "label": "GitHub",
        "href": "https://github.com/"
      }
    ]
  },
  "materialCategories": [
    {
      "id": "all",
      "name": "全部素材",
      "en": "ALL WORK",
      "type": "",
      "href": "materials/index.html",
      "description": "按年份与类型浏览青素历年积累的海报、推文和物料。",
      "image": "assets/materials/poster-mountains.webp"
    },
    {
      "id": "posters",
      "name": "海报",
      "en": "POSTERS",
      "type": "海报",
      "href": "materials/posters.html",
      "description": "品牌海报、活动视觉与字体实验。",
      "image": "assets/materials/poster-noise.webp"
    },
    {
      "id": "social",
      "name": "推文",
      "en": "SOCIAL",
      "type": "推文",
      "href": "materials/social.html",
      "description": "账号内容、专题封面与互动卡片。",
      "image": "assets/materials/social-quote.webp"
    },
    {
      "id": "merch",
      "name": "物料",
      "en": "MERCH",
      "type": "物料",
      "href": "materials/merch.html",
      "description": "帆布袋、笔记本、贴纸与可以被带走的品牌。",
      "image": "assets/materials/merch-tote.webp"
    }
  ],
  "learning": {
    "kicker": "04 / LEARNING ARCHIVE",
    "title": "学习资料",
    "lead": "品牌规范、执行手册与归档索引。把做过的事整理成可以再次学习、再次使用的方法。",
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
        "description": "品牌色彩、字体、图形与影像使用规范。"
      },
      {
        "id": "learning-photography-handbook",
        "title": "摄影执行手册",
        "category": "执行手册",
        "year": "2026",
        "format": "DOCX",
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "path": "assets/files/photography-handbook.docx",
        "size": "36 KB",
        "description": "从前期准备、现场拍摄到归档的完整流程。"
      },
      {
        "id": "learning-social-handbook",
        "title": "推文写作与发布规范",
        "category": "执行手册",
        "year": "2026",
        "format": "DOCX",
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "path": "assets/files/social-handbook.docx",
        "size": "36 KB",
        "description": "选题、写作、校对与发布前的检查清单。"
      },
      {
        "id": "learning-poster-delivery",
        "title": "海报交付规范",
        "category": "执行手册",
        "year": "2026",
        "format": "DOCX",
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "path": "assets/files/poster-delivery.docx",
        "size": "36 KB",
        "description": "接需求、出草图、交付与归档的规范。"
      },
      {
        "id": "learning-inside-handbook",
        "title": "内建协作手册",
        "category": "执行手册",
        "year": "2026",
        "format": "DOCX",
        "mime": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "path": "assets/files/inside-handbook.docx",
        "size": "36 KB",
        "description": "内部协作、活动执行与资料沉淀的工作方法。"
      },
      {
        "id": "learning-content-index",
        "title": "内容归档索引",
        "category": "归档索引",
        "year": "2026",
        "format": "XLSX",
        "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "path": "assets/files/content-index.xlsx",
        "size": "8 KB",
        "description": "按年份与类型整理的内容资产索引。"
      },
      {
        "id": "learning-poster-pitch",
        "title": "2027 品牌视觉方向提案",
        "category": "品牌规范",
        "year": "2026",
        "format": "PPTX",
        "mime": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "path": "assets/files/poster-pitch.pptx",
        "size": "30 KB",
        "description": "延续与断开两个方向的内部讨论稿。"
      }
    ]
  },
  "navigation": [
    {
      "key": "home",
      "label": "首页",
      "href": "index.html"
    },
    {
      "key": "departments",
      "label": "部门工作要求",
      "children": [
        {
          "label": "摄影",
          "sub": "PHOTOGRAPHY",
          "href": "departments/photography.html",
          "color": "#9fd8e3",
          "description": "先看见，再记录。"
        },
        {
          "label": "推文",
          "sub": "SOCIAL",
          "href": "departments/social.html",
          "color": "#e8b463",
          "description": "让信号穿过噪音。"
        },
        {
          "label": "海报",
          "sub": "POSTER",
          "href": "departments/poster.html",
          "color": "#f07a50",
          "description": "一张海报，应该先于语言抵达。"
        },
        {
          "label": "内建",
          "sub": "INSIDE",
          "href": "departments/inside.html",
          "color": "#b7d66a",
          "description": "先照顾好现场，再谈作品。"
        }
      ]
    },
    {
      "key": "calendar",
      "label": "工作日历",
      "href": "calendar.html"
    },
    {
      "key": "materials",
      "label": "素材",
      "children": [
        {
          "label": "全部素材",
          "sub": "ALL WORK",
          "href": "materials/index.html",
          "color": "#d8ff63",
          "description": "按年份与类型浏览青素历年积累的海报、推文和物料。"
        },
        {
          "label": "海报",
          "sub": "POSTERS",
          "href": "materials/posters.html",
          "color": "#d8ff63",
          "description": "品牌海报、活动视觉与字体实验。"
        },
        {
          "label": "推文",
          "sub": "SOCIAL",
          "href": "materials/social.html",
          "color": "#d8ff63",
          "description": "账号内容、专题封面与互动卡片。"
        },
        {
          "label": "物料",
          "sub": "MERCH",
          "href": "materials/merch.html",
          "color": "#d8ff63",
          "description": "帆布袋、笔记本、贴纸与可以被带走的品牌。"
        },
        {
          "label": "学习资料",
          "sub": "LEARNING",
          "href": "materials/learning.html",
          "color": "#d8ff63",
          "description": "品牌规范、执行手册与归档索引。"
        }
      ]
    },
    {
      "key": "inspiration",
      "label": "灵感",
      "href": "inspiration.html"
    },
    {
      "key": "brand",
      "label": "品牌年鉴",
      "href": "brand.html"
    }
  ],
  "home": {
    "lead": "四个职能小组，五个内容入口。把青素的判断、现场与文件放进同一个可以被找到的地方。",
    "quickTitle": "从这里，进入青素的现场。",
    "departmentTitle": "四个小组，\n一种观看方式。",
    "departmentLead": "每个部门都有独立的档案页：往期文件、工作要求、成员联系方式与现场书页。",
    "visualTitle": "让画面先于语言发生。",
    "visualLead": "从青素的素材库里抽出 12 个画面，作为进入作品的另一种方式。",
    "closingTitle": "让品牌，\n成为共同语言。",
    "closingText": "这里保存的不只是作品，还有每一次判断、每一次协作和每一个可以被重新调用的现场。",
    "quickLinks": [
      {
        "title": "部门工作要求",
        "en": "DEPARTMENT PRACTICE",
        "href": "index.html#departments",
        "description": "四个小组的日常规则、交付标准与部门档案。"
      },
      {
        "title": "工作日历",
        "en": "CALENDAR",
        "href": "calendar.html",
        "description": "拍摄、发布、评审与内建的同一张图。"
      },
      {
        "title": "素材积累",
        "en": "ARCHIVE",
        "href": "materials/index.html",
        "description": "按年份、按类型回看青素的表达。"
      },
      {
        "title": "灵感收集",
        "en": "NOTES",
        "href": "inspiration.html",
        "description": "画面、句子、颜色与被重新连接的可能。"
      },
      {
        "title": "品牌年鉴",
        "en": "BRAND",
        "href": "brand.html",
        "description": "每一年，我们如何重新介绍青素。"
      }
    ]
  }
};
