// 站点全局配置（演示占位信息）
// 注意：以下公司名称、电话、邮箱、地址、备案号等均为演示占位内容，
// 上线前需由客户提供真实资料后替换。

export const siteConfig = {
  // [需客户替换] 公司中文全称
  companyName: "企业名称（待客户提供）",
  // [需客户替换] 公司简称 / 品牌
  brandShort: "品牌名称（待提供）",
  // [需客户替换] 英文名 / 域名展示
  companyNameEn: "COMPANY NAME TO BE PROVIDED",
  // [需客户替换] 一句话定位
  slogan: "体外诊断标准品与质控品的全品类供应商",
  // [需客户替换] 联系电话
  phone: "联系电话待客户提供",
  phoneHref: "",
  // [需客户替换] 邮箱
  email: "联系邮箱待客户提供",
  // [需客户替换] 公司地址
  address: "联系地址待客户提供",
  // [需客户替换] 工作时间
  workingHours: "周一至周五 9:00 - 18:00",
  // [需客户替换] 主营业务范围
  businessScope: "标准物质、微生物菌种、分子生物学产品、IVD 质控品",
  // [需客户替换] 备案号（演示占位）
  icp: "备案信息待客户提供",
}

export type NavItem = {
  label: string
  href: string
}

export const mainNav: NavItem[] = [
  { label: "首页", href: "/" },
  { label: "产品中心", href: "/products" },
  { label: "新闻资讯", href: "/news" },
  { label: "关于我们", href: "/about" },
  { label: "资质荣誉", href: "/honors" },
  { label: "联系我们", href: "/contact" },
]
