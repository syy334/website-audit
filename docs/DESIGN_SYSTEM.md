# 设计系统基线

本文只记录 `app/globals.css` 和现有组件中的实际规则，不构成重新设计授权。

## 色彩

颜色使用 OKLCH CSS 变量并映射到 Tailwind 语义类。

| 语义 | 当前浅色值 | 用途 |
| --- | --- | --- |
| `--primary` | `oklch(0.48 0.13 250)` | 深蓝主色、导航、按钮、重点文字 |
| `--primary-foreground` | `oklch(0.99 0 0)` | 主色背景上的文字 |
| `--accent` | `oklch(0.7 0.12 190)` | 青绿强调色变量 |
| `--background` | `oklch(1 0 0)` | 页面背景 |
| `--foreground` | `oklch(0.22 0.03 250)` | 主文字 |
| `--secondary` | `oklch(0.96 0.01 240)` | 浅灰蓝区块背景 |
| `--muted` | `oklch(0.97 0.005 240)` | 弱化背景 |
| `--muted-foreground` | `oklch(0.52 0.02 250)` | 次要文字 |
| `--card` | `oklch(1 0 0)` | 卡片背景 |
| `--border` | `oklch(0.91 0.008 240)` | 边框 |

CSS 同时定义 `.dark` 和系统深色偏好变量，但页面没有显式主题切换功能。

## 字体与字号

- 无外部字体下载。
- Sans：Arial、Microsoft YaHei、sans-serif。
- Mono：Consolas、Courier New、monospace。
- 页面 H1 常用 `text-2xl sm:text-3xl`。
- 主要区块标题常用 `text-xl sm:text-2xl`。
- 卡片标题常用 `text-sm` 或 `text-base`。
- 正文多为默认 16px，辅助文字为 `text-sm`，标签为 `text-xs`。

## 页面宽度

- 主要内容容器：`max-w-[1200px]`，水平 `px-4`。
- 新闻详情：`max-w-[900px]`。
- PageHeader：`max-w-7xl`（Tailwind 默认 1280px）。
- 联系页：`max-w-[900px]`。

## 间距

- 首页大区块通常使用 `py-12`。
- 列表和详情主体通常使用 `py-8` 或 `py-10`。
- 常见网格间距为 `gap-4`、`gap-8`。
- 卡片内部常用 `p-4`；分类卡片 `p-6`；CTA 使用 `p-8`。

## 圆角与阴影

- 基础圆角变量 `--radius: 0.5rem`。
- 常见组件使用 `rounded-md`、`rounded-lg`、`rounded-xl`。
- 卡片通常使用 `shadow-sm`，悬停时 `shadow-md`。
- 边框统一使用 `border-border`。

## 按钮与链接

- 主按钮：主色背景、白色文字、约 44px 高、`rounded-md`。
- 次按钮：背景色加边框，悬停使用 muted 背景。
- 文本链接：主色文字并带轻微颜色过渡。
- 当前不使用空链接；不可用下载资料使用 `aria-disabled="true"` 的非链接容器。

## 卡片

- ProductCard：纵向卡片、方形图片、产品字段、询价状态和详情提示。
- NewsCard：移动端纵向，`sm` 起图片与文字横排。
- 荣誉卡片：`3:4` 图片比例，标题居中。
- 卡片悬停仅改变边框、阴影、文字或轻微位移，不改变结构。

## 图片比例

- 产品卡片和产品详情主图：`aspect-square`。
- 新闻卡片：移动端 `16:10`，`sm` 起 `4:3`。
- 新闻详情和正文图片：`16:9`。
- 首页/关于实验室图：`4:3`。
- 荣誉图片：`3:4`。

## 响应式断点

项目使用 Tailwind 默认断点：

- `sm`: 640px。
- `md`: 768px。
- `lg`: 1024px。
- `xl`: 1280px。

## 移动端规则

- 390px 页面不得产生页面级水平溢出。
- Header 在 `md` 以下使用菜单按钮和折叠菜单。
- 产品分类在 `lg` 以下容器内横向滚动，父级必须保持 `min-w-0`。
- 产品网格移动端单列。
- 产品参数在 `sm` 以下隐藏表格并显示纵向卡片。
- 新闻正文宽表只允许在自身 `overflow-x-auto` 容器内滚动。
- CTA 按钮移动端纵向排列。
- 不得通过固定大宽度破坏现有断点行为。

