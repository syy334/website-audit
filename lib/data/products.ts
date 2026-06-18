// 统一产品模拟数据（演示占位内容，上线前由客户提供真实资料后替换）

export type ProductCategory = {
  slug: string
  name: string
  description: string
}

export type ProductSpec = {
  label: string
  value: string
}

export type ProductDownload = {
  label: string
}

export type Product = {
  id: string
  slug: string
  name: string
  categorySlug: string
  productCode: string
  casNumber: string
  brand: string
  specification: string
  storageCondition: string
  priceMode: string
  summary: string
  description: string
  image: string
  featured: boolean
  specs: ProductSpec[]
  downloads: ProductDownload[]
}

export const categories: ProductCategory[] = [
  {
    slug: "standard-substance",
    name: "标准物质",
    description: "覆盖临床检验与体外诊断的有证标准物质与校准品，量值可溯源。",
  },
  {
    slug: "microbial-strains",
    name: "微生物菌种",
    description: "标准菌种与质控菌株，适用于培养基验证、方法学考核与日常质控。",
  },
  {
    slug: "molecular-biology",
    name: "分子生物学产品",
    description: "核酸提取、电泳与分子检测相关试剂与耗材，助力科研与检测流程。",
  },
]

// [需客户替换] 以下产品参数、价格策略、技术指标均为演示占位内容
export const products: Product[] = [
  {
    id: "p001",
    slug: "frozen-human-serum-standard",
    name: "冰冻人血清标准物质",
    categorySlug: "standard-substance",
    productCode: "RH-STD-1001",
    casNumber: "—",
    brand: "品牌待提供",
    specification: "1 mL × 5 支 / 盒",
    storageCondition: "-70℃ 避光保存",
    priceMode: "请询价",
    summary: "用于临床生化项目校准与质控的人血清基质标准物质，基质接近真实样本。",
    description:
      "本产品为基于人血清基质制备的标准物质，适用于临床生化分析仪的校准核查与日常质量控制。产品在制备过程中严格控制基质效应，量值经多方法定值，附带定值报告（演示占位）。适用于实验室内部质控、方法学验证与人员能力考核等场景。",
    image: "/images/product-vial-2.png",
    featured: true,
    specs: [
      { label: "产品编号", value: "RH-STD-1001" },
      { label: "基质类型", value: "人血清" },
      { label: "装量", value: "1 mL / 支" },
      { label: "保存条件", value: "-70℃ 避光" },
      { label: "有效期", value: "24 个月（演示）" },
      { label: "定值方法", value: "多方法定值（演示）" },
    ],
    downloads: [
      { label: "产品说明书（演示占位）" },
      { label: "定值报告（演示占位）" },
    ],
  },
  {
    id: "p002",
    slug: "afp-serum-standard",
    name: "甲胎蛋白血清标准物质",
    categorySlug: "standard-substance",
    productCode: "RH-STD-1002",
    casNumber: "—",
    brand: "品牌待提供",
    specification: "0.5 mL × 3 支 / 盒",
    storageCondition: "-70℃ 冷冻保存",
    priceMode: "请询价",
    summary: "适用于肿瘤标志物 AFP 检测项目的量值溯源与质量控制。",
    description:
      "甲胎蛋白（AFP）血清标准物质，用于免疫分析平台的校准核查与质控。产品采用人血清基质，量值溯源清晰，可用于不同检测系统间的比对与方法学评价（演示占位说明）。",
    image: "/images/product-vial-1.png",
    featured: true,
    specs: [
      { label: "产品编号", value: "RH-STD-1002" },
      { label: "检测项目", value: "甲胎蛋白 AFP" },
      { label: "装量", value: "0.5 mL / 支" },
      { label: "保存条件", value: "-70℃ 冷冻" },
      { label: "有效期", value: "24 个月（演示）" },
      { label: "适用平台", value: "主流免疫分析仪（演示）" },
    ],
    downloads: [{ label: "产品说明书（演示占位）" }],
  },
  {
    id: "p003",
    slug: "homocysteine-control",
    name: "血清同型半胱氨酸质控品",
    categorySlug: "standard-substance",
    productCode: "RH-QC-2003",
    casNumber: "454-29-5",
    brand: "品牌待提供",
    specification: "1 mL × 6 支 / 盒",
    storageCondition: "2-8℃ 冷藏",
    priceMode: "请询价",
    summary: "覆盖正常与异常两个浓度水平，用于 Hcy 检测的日常室内质控。",
    description:
      "血清同型半胱氨酸（Hcy）质控品，提供正常与病理两个浓度水平，适用于实验室日常室内质量控制与失控判断。产品均一性与稳定性良好（演示占位说明）。",
    image: "/images/product-powder.png",
    featured: false,
    specs: [
      { label: "产品编号", value: "RH-QC-2003" },
      { label: "CAS 号", value: "454-29-5" },
      { label: "浓度水平", value: "正常 / 异常 两水平" },
      { label: "装量", value: "1 mL / 支" },
      { label: "保存条件", value: "2-8℃ 冷藏" },
      { label: "有效期", value: "18 个月（演示）" },
    ],
    downloads: [{ label: "产品说明书（演示占位）" }],
  },
  {
    id: "p004",
    slug: "hbv-control",
    name: "乙型肝炎病毒（HBV）质控品",
    categorySlug: "standard-substance",
    productCode: "RH-QC-2004",
    casNumber: "—",
    brand: "品牌待提供",
    specification: "0.5 mL × 4 支 / 盒",
    storageCondition: "-20℃ 冷冻",
    priceMode: "请询价",
    summary: "适用于核酸检测平台 HBV 项目的阳性对照与质量控制。",
    description:
      "乙型肝炎病毒（HBV）核酸质控品，用于分子检测平台的阳性对照、性能验证与日常质控。产品经灭活处理，便于实验室安全操作（演示占位说明）。",
    image: "/images/product-vial-1.png",
    featured: true,
    specs: [
      { label: "产品编号", value: "RH-QC-2004" },
      { label: "检测项目", value: "HBV 核酸" },
      { label: "装量", value: "0.5 mL / 支" },
      { label: "保存条件", value: "-20℃ 冷冻" },
      { label: "有效期", value: "12 个月（演示）" },
      { label: "处理方式", value: "灭活处理（演示）" },
    ],
    downloads: [{ label: "产品说明书（演示占位）" }],
  },
  {
    id: "p005",
    slug: "ecoli-strain",
    name: "大肠埃希氏菌标准菌株",
    categorySlug: "microbial-strains",
    productCode: "RH-MIC-3005",
    casNumber: "—",
    brand: "品牌待提供",
    specification: "冻干粉 1 支 / 管",
    storageCondition: "2-8℃ 冷藏",
    priceMode: "请询价",
    summary: "常用质控菌株，适用于培养基质量验证与微生物检测方法学考核。",
    description:
      "大肠埃希氏菌标准菌株，提供冻干粉形式，适用于培养基性能验证、消毒灭菌效果评价及微生物检测人员能力考核等场景。附带菌株信息卡（演示占位）。",
    image: "/images/product-culture.png",
    featured: true,
    specs: [
      { label: "产品编号", value: "RH-MIC-3005" },
      { label: "形态", value: "冻干粉" },
      { label: "传代次数", value: "≤ 5 代（演示）" },
      { label: "保存条件", value: "2-8℃ 冷藏" },
      { label: "复苏方式", value: "液体培养基复苏（演示）" },
      { label: "用途", value: "质控 / 教学 / 验证" },
    ],
    downloads: [{ label: "菌株信息卡（演示占位）" }],
  },
  {
    id: "p006",
    slug: "staph-aureus-strain",
    name: "金黄色葡萄球菌标准菌株",
    categorySlug: "microbial-strains",
    productCode: "RH-MIC-3006",
    casNumber: "—",
    brand: "品牌待提供",
    specification: "冻干粉 1 支 / 管",
    storageCondition: "2-8℃ 冷藏",
    priceMode: "请询价",
    summary: "适用于药敏试验质控、培养基验证与抑菌效果评价。",
    description:
      "金黄色葡萄球菌标准菌株，适用于药敏试验质量控制、抑菌与抗菌产品效果评价及培养基性能验证。提供清晰的溯源信息（演示占位说明）。",
    image: "/images/product-culture.png",
    featured: false,
    specs: [
      { label: "产品编号", value: "RH-MIC-3006" },
      { label: "形态", value: "冻干粉" },
      { label: "传代次数", value: "≤ 5 代（演示）" },
      { label: "保存条件", value: "2-8℃ 冷藏" },
      { label: "用途", value: "药敏质控 / 验证" },
      { label: "复苏方式", value: "液体培养基复苏（演示）" },
    ],
    downloads: [{ label: "菌株信息卡（演示占位）" }],
  },
  {
    id: "p007",
    slug: "rna-extraction-reagent",
    name: "无酚型 RNA 提取液",
    categorySlug: "molecular-biology",
    productCode: "RH-MOL-4007",
    casNumber: "—",
    brand: "品牌待提供",
    specification: "100 mL / 瓶",
    storageCondition: "室温避光保存",
    priceMode: "请询价",
    summary: "无苯酚配方，操作更安全，适用于多种样本的总 RNA 提取。",
    description:
      "无酚型 RNA 提取液采用新型裂解体系，避免传统苯酚操作带来的安全隐患，适用于细胞、组织等多种样本的总 RNA 提取，得率与纯度稳定（演示占位说明）。",
    image: "/images/product-vial-2.png",
    featured: true,
    specs: [
      { label: "产品编号", value: "RH-MOL-4007" },
      { label: "装量", value: "100 mL / 瓶" },
      { label: "配方", value: "无苯酚体系" },
      { label: "保存条件", value: "室温避光" },
      { label: "适用样本", value: "细胞 / 组织（演示）" },
      { label: "有效期", value: "12 个月（演示）" },
    ],
    downloads: [{ label: "使用说明书（演示占位）" }],
  },
  {
    id: "p008",
    slug: "nucleic-acid-buffer",
    name: "核酸电泳缓冲液",
    categorySlug: "molecular-biology",
    productCode: "RH-MOL-4008",
    casNumber: "—",
    brand: "品牌待提供",
    specification: "500 mL / 瓶（10× 浓缩）",
    storageCondition: "室温保存",
    priceMode: "请询价",
    summary: "10× 浓缩型电泳缓冲液，稀释即用，条带清晰、批次稳定。",
    description:
      "核酸电泳缓冲液为 10× 浓缩配方，使用时按比例稀释即可，适用于琼脂糖凝胶电泳，电泳条带清晰、批次间一致性好（演示占位说明）。",
    image: "/images/product-kit.png",
    featured: false,
    specs: [
      { label: "产品编号", value: "RH-MOL-4008" },
      { label: "装量", value: "500 mL / 瓶" },
      { label: "浓度", value: "10× 浓缩" },
      { label: "保存条件", value: "室温保存" },
      { label: "适用", value: "琼脂糖凝胶电泳" },
      { label: "有效期", value: "24 个月（演示）" },
    ],
    downloads: [{ label: "使用说明书（演示占位）" }],
  },
]

export function getCategoryBySlug(slug: string) {
  return categories.find((c) => c.slug === slug)
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug)
}

export function getProductsByCategory(categorySlug: string) {
  return products.filter((p) => p.categorySlug === categorySlug)
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured)
}

export function getCategoryName(slug: string) {
  return getCategoryBySlug(slug)?.name ?? "产品"
}

// 关键词模拟匹配：产品名称 / 编号 / CAS 号 / 品牌
export function searchProducts(keyword: string) {
  const k = keyword.trim().toLowerCase()
  if (!k) return products
  return products.filter((p) =>
    [p.name, p.productCode, p.casNumber, p.brand]
      .join(" ")
      .toLowerCase()
      .includes(k),
  )
}

// 相关产品推荐：同分类其他产品
export function getRelatedProducts(product: Product, limit = 4) {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit)
}
