# 当前状态

## 版本定位

- 建议版本：**V0.1**。
- 当前只能描述为“企业官网前端原型”。
- 不得描述为生产完成版、正式官网或已上线系统。
- 当前目录不是 Git 仓库，缺少 `.git`，因此没有可追踪的分支、提交和工作区状态。

## 已完成

- Next.js App Router 页面结构。
- 首页、产品、分类、新闻、关于、荣誉和联系页面。
- 产品、分类、新闻动态路由。
- `generateStaticParams()` 静态生成动态详情与分类页面。
- 产品和新闻独立 metadata。
- 统一本地模拟数据和共享组件。
- 产品关键词筛选与新闻分类筛选。
- 390px 响应式基础和移动端产品参数卡片。
- TypeScript 严格模式、ESLint 和生产构建基线。
- 无 Vercel 专属依赖。

## 模拟状态内容

- 企业名称、品牌、英文名、电话、邮箱、地址和备案信息。
- 企业介绍、业务定位和优势文案。
- 全部产品名称、编号、参数、用途、价格方式和下载资料。
- 全部新闻、日期、图片和正文。
- 全部资质名称和证书图片。
- 当前静态图片的最终版权与使用授权。

## 未完成

- 真实客户资料替换与内容审核。
- 真实产品说明书和报告下载。
- 微信二维码。
- 真实询价表单或接口（是否需要尚未确认）。
- sitemap、robots、canonical、分享卡片等完整 SEO 发布配置。
- 自定义 404 和错误页面。
- Cloudflare 或其他生产部署配置。
- HTTPS、域名、备案、安全响应头和监控方案。
- Git 仓库初始化及版本管理基线。

## 真实技术状态

- Next.js：16.2.6。
- React / React DOM：锁文件解析为 19.2.4。
- TypeScript：5.7.3。
- pnpm：`packageManager` 固定 10.28.2。
- Node：当前检查环境为 20.19.0；Next.js 锁文件声明最低 `>=20.9.0`；项目未声明 `engines`。
- 构建命令：`next build --webpack`。
- 构建输出：`.next` Next.js 应用产物，不是 `out/` 纯静态导出。
- `next.config.mjs` 只设置 `images.unoptimized: true`。
- `/products` 因服务端读取 `searchParams` 在构建中为动态路由。
- 产品详情、新闻详情和分类页通过 `generateStaticParams()` 预生成。
- 未使用 API Route、Server Action、数据库、Cookie、Header、认证或支付。
- 未使用 Vercel 专属依赖或服务。

## 是否适合纯静态部署

内容模型和大多数页面适合静态化，但当前工程不能直接当作纯静态文件部署：

- 未配置 `output: "export"`。
- 当前构建不会生成 `out/`。
- `/products` 当前被构建为需要 Next.js 运行时的动态页。

若直接部署 Cloudflare，当前应选择支持 Next.js 运行时的 Cloudflare Workers 适配方案，并补齐相应配置；项目当前没有这些配置。若目标是 Cloudflare Pages 纯静态托管，需要另一个经批准的任务改造并验证静态导出。本轮不实施。

## 已知风险

- 正式内容和企业身份尚未确认，不能上线。
- 图片和证书版权尚未形成交付记录。
- 无 Git 历史，变更无法可靠追踪或回滚。
- 当前无自定义错误页和完整 SEO 发布文件。
- 安全响应头依赖未来部署层配置。
- 使用带 `^` 的版本范围，未来重新解析依赖可能得到不同小版本；应以锁文件为准。

## 当前依赖风险

`pnpm audit --json` 报告 2 个 moderate，实际为同一 PostCSS 漏洞的两条依赖路径：

1. 项目直接依赖 `postcss@8.5.6`。
2. `next@16.2.6` 内部依赖 `postcss@8.4.31`。

公告为 GHSA-qx2v-qp2m-jg93 / CVE-2026-41305，修复建议为 PostCSS `>=8.5.10`。本轮禁止依赖升级，因此未处理。

## 待客户提供资料

- 公司名称、中英文品牌名、Logo 和品牌色确认。
- 电话、邮箱、地址、工作时间、微信二维码和备案信息。
- 公司介绍、业务范围和可验证企业事实。
- 产品分类、产品清单、字段、参数、图片和文档。
- 新闻清单、正文、日期、来源和图片。
- 资质材料、授权和脱敏要求。
- 域名、备案、部署平台和运维责任。
- 是否需要询价表单、客户维护、多语言。

## 下一步建议

1. 初始化 Git 仓库并提交 V0.1 工程基线。
2. 由客户完成资料确认表和内容来源清单。
3. 决定 Cloudflare Workers Next.js 运行时或 Pages 纯静态导出路线。
4. 单独评估依赖升级，处理 PostCSS 公告后重新执行完整检查。
5. 替换真实内容并进行内容、版权、SEO、GEO、安全和移动端验收。

## 本轮验证记录

2026-06-15 已使用 Corepack 调用项目锁定的 `pnpm 10.28.2` 恢复本地依赖环境：

- `pnpm install --frozen-lockfile`：通过，锁文件为最新状态，共安装 604 个包；未升级依赖，未修改锁文件。pnpm 提示默认阻止 `msw@2.14.6`、`sharp@0.34.5`、`unrs-resolver@1.12.2` 的构建脚本，本轮未执行 `pnpm approve-builds`。
- `pnpm exec tsc --noEmit`：通过，退出码 0，无类型错误。
- `pnpm run lint`：通过，退出码 0，无 ESLint 错误。
- `pnpm run build`：通过，退出码 0；Next.js 16.2.6 webpack 构建成功，静态生成进度为 24/24，无构建警告。
- `.next`：已生成。预渲染清单包含 23 个框架/路由条目，其中包括 `/_global-error` 与 `/_not-found`；可访问业务预渲染页面实例为 21 个，另有运行时动态页 `/products`。
- 路由状态：`/`、`/about`、`/contact`、`/honors`、`/news` 为静态；5 个新闻详情、8 个产品详情和 3 个分类页由 `generateStaticParams()` 生成 SSG；`/products` 因页面服务端读取 `searchParams` 被判定为动态渲染。
- 浏览器验证：首页、产品列表、产品详情、新闻列表、新闻详情和分类页均正常加载，控制台无 warning 或 error。
- `pnpm audit`：退出码 1，报告 2 个 moderate，均为 GHSA-qx2v-qp2m-jg93 的 PostCSS 风险，本轮未修复或升级。
- `pnpm why postcss`：生产依赖路径包括 `next@16.2.6 > postcss@8.4.31` 和 `shadcn@4.10.0 > postcss@8.5.6`；开发依赖路径包括直接 `postcss@8.5.6` 以及 `@tailwindcss/postcss@4.2.0 > postcss@8.5.6`。

当前系统没有全局 `pnpm` 命令，但 Corepack 可稳定解析并执行 `packageManager` 指定的 `pnpm@10.28.2`。当前 Node 为 20.19.0，满足 Next.js 声明的 `>=20.9.0`。
