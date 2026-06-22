"use client"

import { Suspense, useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { Search, PackageSearch } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import type { Product } from "@/lib/data/products"

// 产品列表 + 关键词搜索（模拟匹配：名称 / 编号 / CAS 号 / 品牌）
export function ProductExplorer({
  products,
}: {
  products: Product[]
}) {
  return (
    <Suspense fallback={<ProductExplorerContent products={products} initialKeyword="" />}>
      <ProductExplorerWithSearchParams products={products} />
    </Suspense>
  )
}

function ProductExplorerWithSearchParams({ products }: { products: Product[] }) {
  const searchParams = useSearchParams()
  const keywordFromUrl = searchParams.get("q") ?? ""

  return <ProductExplorerContent key={keywordFromUrl} products={products} initialKeyword={keywordFromUrl} />
}

function ProductExplorerContent({
  products,
  initialKeyword,
}: {
  products: Product[]
  initialKeyword: string
}) {
  const [keyword, setKeyword] = useState(initialKeyword)

  const filtered = useMemo(() => {
    const k = keyword.trim().toLowerCase()
    if (!k) return products
    return products.filter((p) =>
      [p.name, p.productCode, p.casNumber, p.brand].join(" ").toLowerCase().includes(k),
    )
  }, [keyword, products])

  return (
    <div className="min-w-0">
      <div className="relative mb-5 max-w-md">
        <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          type="search"
          placeholder="按产品名称、编号、CAS 号或品牌筛选"
          aria-label="筛选产品"
          className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
        />
      </div>

      <p className="mb-4 text-sm text-muted-foreground">
        共 <span className="font-medium text-foreground">{filtered.length}</span> 个产品
        {keyword.trim() && (
          <>
            ，关键词：<span className="font-medium text-foreground">{keyword}</span>
          </>
        )}
      </p>

      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border py-16 text-center">
          <PackageSearch className="size-10 text-muted-foreground" />
          <p className="mt-4 text-sm font-medium text-foreground">未找到匹配的产品</p>
          <p className="mt-1 text-sm text-muted-foreground">请尝试更换关键词，或浏览全部产品分类。</p>
        </div>
      )}
    </div>
  )
}
