# 数据模型

## 数据来源

当前数据全部来自本地 TypeScript 文件，不使用数据库或远程 API：

- 产品与分类：`lib/data/products.ts`
- 新闻：`lib/data/news.ts`
- 荣誉：`lib/data/honors.ts`
- 站点配置：`lib/site-config.ts`

现有类型中的字段均为必填，因为没有使用可选属性。不得在未有页面需求时凭空扩展复杂字段。

## ProductCategory

| 字段 | 类型 | 用途 | 当前示例 |
| --- | --- | --- | --- |
| `slug` | `string` | 分类动态路由参数 | `standard-substance` |
| `name` | `string` | 分类名称 | `标准物质` |
| `description` | `string` | 分类页和 metadata 描述 | `覆盖临床检验...` |

要求：`slug` 在分类集合中唯一；产品的 `categorySlug` 必须能匹配一个分类。

## ProductSpec

| 字段 | 类型 | 用途 | 当前示例 |
| --- | --- | --- | --- |
| `label` | `string` | 参数名称 | `保存条件` |
| `value` | `string` | 参数值 | `-70℃ 避光` |

## ProductDownload

| 字段 | 类型 | 用途 | 当前示例 |
| --- | --- | --- | --- |
| `label` | `string` | 下载资料占位名称 | `产品说明书（演示占位）` |

当前没有下载 URL，页面以禁用展示状态呈现。

## Product

| 字段 | 类型 | 用途 | 当前示例 |
| --- | --- | --- | --- |
| `id` | `string` | 列表 key / 内部标识 | `p001` |
| `slug` | `string` | 产品详情路由 | `frozen-human-serum-standard` |
| `name` | `string` | 产品名称和 H1 | `冰冻人血清标准物质` |
| `categorySlug` | `string` | 关联分类 | `standard-substance` |
| `productCode` | `string` | 产品编号/货号 | `RH-STD-1001` |
| `casNumber` | `string` | CAS 号，无值时当前用 `—` | `454-29-5` |
| `brand` | `string` | 品牌 | `品牌待提供` |
| `specification` | `string` | 包装规格 | `1 mL × 5 支 / 盒` |
| `storageCondition` | `string` | 保存条件 | `-70℃ 避光保存` |
| `priceMode` | `string` | 价格展示方式 | `请询价` |
| `summary` | `string` | 列表摘要和 SEO description | 产品用途摘要 |
| `description` | `string` | 产品详情说明 | 演示说明文本 |
| `image` | `string` | `public` 下图片路径 | `/images/product-vial-2.png` |
| `featured` | `boolean` | 是否进入首页推荐 | `true` |
| `specs` | `ProductSpec[]` | 技术参数表 | 参数数组 |
| `downloads` | `ProductDownload[]` | 资料占位列表 | 说明书名称数组 |

要求：`id`、`slug`、`productCode` 均应唯一。产品名称、编号、CAS、规格和参数表中的重复信息必须一致。

## NewsBlock

当前新闻正文是判别联合类型：

- `{ type: "paragraph"; text: string }`
- `{ type: "heading"; text: string }`
- `{ type: "list"; items: string[] }`
- `{ type: "image"; src: string; alt: string }`
- `{ type: "table"; headers: string[]; rows: string[][] }`

## NewsArticle（代码类型名为 Article）

| 字段 | 类型 | 用途 | 当前示例 |
| --- | --- | --- | --- |
| `id` | `string` | 列表 key / 内部标识 | `n001` |
| `slug` | `string` | 新闻详情路由 | `new-yeast-culture-media` |
| `title` | `string` | 标题、H1、metadata title | 新闻标题 |
| `summary` | `string` | 卡片摘要和 metadata description | 新闻摘要 |
| `content` | `NewsBlock[]` | 结构化正文 | 段落、列表等 |
| `coverImage` | `string` | 封面路径 | `/images/news-1.png` |
| `category` | `string` | 现有分类筛选 | `企业动态` |
| `publishedAt` | `string` | 发布日期，当前约定 `YYYY-MM-DD` | `2026-06-15` |

要求：`id` 和 `slug` 唯一；日期必须是可排序的 `YYYY-MM-DD`；分类应来自 `newsCategories`。

## Honor / Certificate

代码类型名为 `Honor`：

| 字段 | 类型 | 用途 | 当前示例 |
| --- | --- | --- | --- |
| `id` | `string` | 列表 key | `h1` |
| `title` | `string` | 证书名称 | `营业执照（演示占位）` |
| `image` | `string` | 证书图片路径 | `/images/certificate.png` |

要求：上线前替换为真实、获授权且必要时脱敏的材料。

## SiteConfig

`siteConfig` 当前为推断对象类型，字段全部必填：

| 字段 | 类型 | 用途 |
| --- | --- | --- |
| `companyName` | `string` | 中文企业全称 |
| `brandShort` | `string` | 页脚品牌简称 |
| `companyNameEn` | `string` | 英文名展示 |
| `slogan` | `string` | 顶部和页脚定位 |
| `phone` | `string` | 电话展示文本 |
| `phoneHref` | `string` | `tel:` 使用的可拨号值，当前为空 |
| `email` | `string` | 邮箱展示 |
| `address` | `string` | 地址展示 |
| `workingHours` | `string` | 工作时间 |
| `businessScope` | `string` | 主营范围 |
| `icp` | `string` | 备案展示 |

## 后续 Excel 导入映射

不在本阶段实现导入功能。后续可采用以下最小映射方案：

- `products` 工作表：一行一个 Product，列名与简单字段一致。
- `product_specs` 工作表：`productCode`、`label`、`value`，按产品编号关联。
- `product_downloads` 工作表：`productCode`、`label`；只有确认真实文件方案后再讨论 URL 字段。
- `categories` 工作表：`slug`、`name`、`description`。
- `articles` 工作表：简单字段一行一篇；结构化 `content` 需另表或经确认的 JSON 列。
- `honors` 工作表：`id`、`title`、`image`。

导入前必须校验必填值、slug 唯一性、产品编号唯一性、分类引用、日期格式、图片路径和文本来源。Excel 只是数据交换格式，不代表本项目已引入数据库或后台。

