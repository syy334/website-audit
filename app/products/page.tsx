import type { Metadata } from "next"
import { Breadcrumb } from "@/components/breadcrumb"
import { CategorySidebar } from "@/components/products/category-sidebar"
import { ProductExplorer } from "@/components/products/product-explorer"
import { products } from "@/lib/data/products"

export const metadata: Metadata = {
  title: "产品中心",
  description: "浏览标准物质、微生物菌种与分子生物学产品，支持按名称、编号、CAS 号与品牌检索。",
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = "" } = await searchParams

  return (
    <>
      <Breadcrumb items={[{ label: "首页", href: "/" }, { label: "产品中心" }]} />
      <div className="mx-auto max-w-[1200px] px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">产品中心</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            覆盖标准物质、微生物菌种与分子生物学产品，欢迎查询所需产品并咨询报价。
          </p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <aside className="min-w-0">
            <CategorySidebar />
          </aside>
          <ProductExplorer products={products} initialKeyword={q} />
        </div>
      </div>
    </>
  )
}
