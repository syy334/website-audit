# 站点地图与路由

## App Router 结构

| 路由 | 文件 | 类型 | 用途 |
| --- | --- | --- | --- |
| `/` | `app/page.tsx` | 静态 | 首页聚合入口 |
| `/products` | `app/products/page.tsx` | 当前构建为动态 | 产品列表与 `q` 搜索参数入口 |
| `/products/category/[categorySlug]` | `app/products/category/[categorySlug]/page.tsx` | SSG 动态路由 | 产品分类列表 |
| `/products/[productSlug]` | `app/products/[productSlug]/page.tsx` | SSG 动态路由 | 产品详情 |
| `/news` | `app/news/page.tsx` | 静态 | 新闻列表与分类筛选 |
| `/news/[newsSlug]` | `app/news/[newsSlug]/page.tsx` | SSG 动态路由 | 新闻详情 |
| `/about` | `app/about/page.tsx` | 静态 | 关于我们 |
| `/honors` | `app/honors/page.tsx` | 静态 | 资质荣誉 |
| `/contact` | `app/contact/page.tsx` | 静态 | 联系我们 |

`app/layout.tsx` 为全站根布局，统一渲染 `SiteHeader`、页面主体和 `SiteFooter`。

## 动态参数

- `productSlug`：产品详情参数，对应 `Product.slug`。
- `categorySlug`：产品分类参数，对应 `ProductCategory.slug`。
- `newsSlug`：新闻详情参数，对应 `Article.slug`。
- `q`：`/products` 的可选查询参数，由 Header 搜索提交；页面将其作为产品客户端筛选初始值。

## 静态生成实现

- 产品详情通过 `generateStaticParams()` 遍历 `products` 生成全部 `productSlug`。
- 产品分类通过 `generateStaticParams()` 遍历 `categories` 生成全部 `categorySlug`。
- 新闻详情通过 `generateStaticParams()` 遍历 `articles` 生成全部 `newsSlug`。
- 产品和新闻详情通过 `generateMetadata()` 生成独立 title 与 description。
- 当前生产构建报告中，详情页和分类页均为 SSG；`/products` 因服务端读取 `searchParams` 为运行时动态页。

## 页面入口与跳转关系

- Header 和 Footer 的 `mainNav` 指向首页、产品、新闻、关于、荣誉和联系页面。
- Header 搜索跳转到 `/products?q=关键词`。
- 首页产品分类跳转到 `/products/category/{categorySlug}`。
- 首页推荐产品和产品列表的 `ProductCard` 跳转到 `/products/{productSlug}`。
- 产品详情面包屑返回产品中心和分类页，相关产品继续跳转到产品详情。
- 首页新闻和新闻列表的 `NewsCard` 跳转到 `/news/{newsSlug}`。
- 新闻详情提供相邻新闻和相关新闻内部链接。
- 首页企业简介、荣誉和联系模块分别跳转到对应静态页面。

## 404 处理

项目没有自定义 `app/not-found.tsx`。产品、分类和新闻详情在数据查找失败时调用 Next.js `notFound()`，由框架默认 404 页面处理。

## Slug 规则

- 当前 slug 均为小写英文单词，以连字符分隔。
- slug 必须在各自集合内唯一、稳定，发布后不应随意修改。
- 产品 slug 来源于 `lib/data/products.ts`。
- 分类 slug 来源于 `lib/data/products.ts` 的 `categories`。
- 新闻 slug 来源于 `lib/data/news.ts`。
- 不得通过复制详情页面代替新增数据和动态路由参数。

