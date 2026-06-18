// 统一新闻模拟数据（演示占位内容，上线前由客户提供真实资料后替换）

export type NewsBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src: string; alt: string }
  | { type: "table"; headers: string[]; rows: string[][] }

export type Article = {
  id: string
  slug: string
  title: string
  summary: string
  content: NewsBlock[]
  coverImage: string
  category: string // 企业动态 | 促销新闻
  publishedAt: string // YYYY-MM-DD
}

export const newsCategories = ["全部", "企业动态", "促销新闻"]

export const articles: Article[] = [
  {
    id: "n001",
    slug: "new-yeast-culture-media",
    title: "新增多源酵母培养基产品，满足多样化科研需求",
    summary:
      "为进一步拓展培养基产品线，我们在原有基础上推出多种碳源的酵母培养基，适用于代谢研究、表达优化与发酵工艺开发等场景。",
    category: "企业动态",
    publishedAt: "2026-06-15",
    coverImage: "/images/news-1.png",
    content: [
      {
        type: "paragraph",
        text: "（演示内容）为进一步丰富培养基产品线，公司在原有产品基础上正式推出多种碳源的酵母培养基系列，适用于酵母代谢研究、蛋白表达优化、发酵工艺开发及遗传筛选等多种科研与工业应用场景。",
      },
      { type: "heading", text: "产品特点" },
      {
        type: "list",
        items: [
          "覆盖多种碳源，满足不同实验设计需求",
          "批次间一致性良好，便于结果重复",
          "配套使用说明，操作便捷",
        ],
      },
      {
        type: "image",
        src: "/images/news-2.png",
        alt: "实验人员使用移液器进行培养基相关操作（演示配图）",
      },
      {
        type: "paragraph",
        text: "（演示内容）新产品已陆续上线，欢迎相关领域的科研与检测客户咨询了解。具体规格与供货信息请通过联系方式页面与我们沟通。",
      },
    ],
  },
  {
    id: "n002",
    slug: "parvovirus-b19-control-launch",
    title: "人细小病毒 B19 型质控品全新上线",
    summary:
      "全新推出人细小病毒 B19 型质控品，可广泛应用于临床实验室日常核酸检测质控、第三方医学检验质控等多个场景。",
    category: "企业动态",
    publishedAt: "2026-06-09",
    coverImage: "/images/news-3.png",
    content: [
      {
        type: "paragraph",
        text: "（演示内容）公司全新推出人细小病毒 B19 型质控品，可广泛应用于临床实验室病毒日常核酸检测质控、第三方医学检验室常规质控、病毒检测试剂盒研发与性能验证、科研实验数据分析及室间质评考核等多个场景。",
      },
      { type: "heading", text: "适用场景" },
      {
        type: "list",
        items: [
          "临床实验室日常核酸检测质控",
          "检测试剂盒研发与性能验证",
          "科研实验与方法学评价",
          "室间质评与人员能力考核",
        ],
      },
      {
        type: "paragraph",
        text: "（演示内容）产品现货供应，欢迎咨询。更多产品参数请前往产品详情页查看。",
      },
    ],
  },
  {
    id: "n003",
    slug: "water-microbial-control-guide",
    title: "水质微生物检测定量质控样品全解析",
    summary:
      "水质检测定量质控菌株覆盖主流检测方法与国标要求，广泛应用于食品工业、水及废水检测和其他相关行业。",
    category: "企业动态",
    publishedAt: "2026-05-20",
    coverImage: "/images/news-1.png",
    content: [
      {
        type: "paragraph",
        text: "（演示内容）水质检测定量质控菌株覆盖主流检测方法与国标要求，广泛应用于食品工业、水及废水检测和其他相关行业，可作为微生物质控中的内部质量监控、方法适用性验证、人员技能考核与阳性对照等用途。",
      },
      { type: "heading", text: "常见应用指标" },
      {
        type: "table",
        headers: ["检测指标", "典型应用", "备注"],
        rows: [
          ["菌落总数", "水质常规检测", "演示数据"],
          ["大肠菌群", "卫生学指标", "演示数据"],
          ["特定致病菌", "专项检测", "演示数据"],
        ],
      },
      {
        type: "paragraph",
        text: "（演示内容）现货供应，欢迎选购。具体规格以实际供货为准。",
      },
    ],
  },
  {
    id: "n004",
    slug: "mid-year-promotion",
    title: "年中科研服务季：多款质控品限时优惠",
    summary:
      "活动期间，多款常用标准品与质控品参与限时优惠，并提供免费试用与代金券双重好礼。",
    category: "促销新闻",
    publishedAt: "2026-05-06",
    coverImage: "/images/news-2.png",
    content: [
      {
        type: "paragraph",
        text: "（演示内容）年中科研服务季活动正式启动，活动期间多款常用标准品与质控品参与限时优惠，并提供免费试用与代金券双重好礼，欢迎新老客户咨询参与。",
      },
      { type: "heading", text: "活动说明" },
      {
        type: "list",
        items: [
          "活动时间与具体优惠以最终公告为准（演示）",
          "免费试用名额有限，先到先得（演示）",
          "代金券可用于指定产品（演示）",
        ],
      },
      {
        type: "paragraph",
        text: "（演示内容）如需了解活动详情，请通过联系方式页面与我们联系。",
      },
    ],
  },
  {
    id: "n005",
    slug: "quality-system-update",
    title: "质量管理体系持续升级，保障产品稳定可靠",
    summary:
      "公司围绕研发、生产与质控环节持续优化质量管理流程，从源头到出厂建立全过程质量保障。",
    category: "企业动态",
    publishedAt: "2026-04-18",
    coverImage: "/images/news-3.png",
    content: [
      {
        type: "paragraph",
        text: "（演示内容）公司围绕研发、生产与质控各环节持续优化质量管理流程，从原料入厂、生产过程到成品出厂建立全过程质量保障，努力为客户提供稳定可靠的产品与服务。",
      },
      { type: "heading", text: "关键举措" },
      {
        type: "list",
        items: [
          "原料与过程控制标准化（演示）",
          "成品多指标检验（演示）",
          "可追溯的批次管理（演示）",
        ],
      },
      {
        type: "paragraph",
        text: "（演示内容）我们将持续投入资源完善质量体系，欢迎客户监督与反馈。",
      },
    ],
  },
]

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug)
}

export function getSortedArticles() {
  return [...articles].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1))
}

export function getArticlesByCategory(category: string) {
  if (category === "全部") return getSortedArticles()
  return getSortedArticles().filter((a) => a.category === category)
}

export function getAdjacentArticles(slug: string) {
  const sorted = getSortedArticles()
  const idx = sorted.findIndex((a) => a.slug === slug)
  return {
    prev: idx > 0 ? sorted[idx - 1] : null,
    next: idx >= 0 && idx < sorted.length - 1 ? sorted[idx + 1] : null,
  }
}

export function getRelatedArticles(slug: string, limit = 3) {
  return getSortedArticles()
    .filter((a) => a.slug !== slug)
    .slice(0, limit)
}
