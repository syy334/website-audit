import Link from "next/link"
import { cn } from "@/lib/utils"
import { categories } from "@/lib/data/products"

// 产品分类导航。桌面端为左侧竖向列表，移动端为横向滚动。
export function CategorySidebar({ activeSlug }: { activeSlug?: string }) {
  return (
    <nav aria-label="产品分类">
      <h2 className="mb-3 hidden text-sm font-semibold text-foreground lg:block">产品分类</h2>
      {/* 移动端：横向滚动；桌面端：竖向列表 */}
      <ul className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0">
        <li className="shrink-0">
          <Link
            href="/products"
            className={cn(
              "block whitespace-nowrap rounded-md border px-4 py-2 text-sm transition-colors lg:border-transparent",
              !activeSlug
                ? "border-primary bg-primary text-primary-foreground lg:border-transparent"
                : "border-border bg-background text-foreground hover:bg-muted lg:bg-transparent",
            )}
          >
            全部产品
          </Link>
        </li>
        {categories.map((c) => {
          const active = c.slug === activeSlug
          return (
            <li key={c.slug} className="shrink-0">
              <Link
                href={`/products/category/${c.slug}`}
                className={cn(
                  "block whitespace-nowrap rounded-md border px-4 py-2 text-sm transition-colors lg:border-transparent",
                  active
                    ? "border-primary bg-primary text-primary-foreground lg:border-transparent"
                    : "border-border bg-background text-foreground hover:bg-muted lg:bg-transparent",
                )}
              >
                {c.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
