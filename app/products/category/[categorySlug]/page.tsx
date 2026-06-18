import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Breadcrumb } from "@/components/breadcrumb"
import { CategorySidebar } from "@/components/products/category-sidebar"
import { ProductExplorer } from "@/components/products/product-explorer"
import { categories, getCategoryBySlug, getProductsByCategory } from "@/lib/data/products"

export function generateStaticParams() {
  return categories.map((c) => ({ categorySlug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ categorySlug: string }>
}): Promise<Metadata> {
  const { categorySlug } = await params
  const category = getCategoryBySlug(categorySlug)
  if (!category) return { title: "产品分类" }
  return {
    title: category.name,
    description: category.description,
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categorySlug: string }>
}) {
  const { categorySlug } = await params
  const category = getCategoryBySlug(categorySlug)
  if (!category) notFound()

  const list = getProductsByCategory(categorySlug)

  return (
    <>
      <Breadcrumb
        items={[
          { label: "首页", href: "/" },
          { label: "产品中心", href: "/products" },
          { label: category.name },
        ]}
      />
      <div className="mx-auto max-w-[1200px] px-4 py-8">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-foreground sm:text-3xl">{category.name}</h1>
          <p className="mt-2 text-sm text-muted-foreground">{category.description}</p>
        </header>

        <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
          <aside className="min-w-0">
            <CategorySidebar activeSlug={categorySlug} />
          </aside>
          <ProductExplorer products={list} />
        </div>
      </div>
    </>
  )
}
