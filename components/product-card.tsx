import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import type { Product } from "@/lib/data/products"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden bg-muted/40">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={`${product.name}产品图`}
          fill
          sizes="(max-width: 768px) 100vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="line-clamp-2 text-sm font-semibold text-foreground transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <dl className="mt-3 space-y-1.5 text-xs text-muted-foreground">
          <div className="flex gap-1">
            <dt className="shrink-0">编号：</dt>
            <dd className="truncate text-foreground/80">{product.productCode}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="shrink-0">品牌：</dt>
            <dd className="truncate text-foreground/80">{product.brand}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="shrink-0">规格：</dt>
            <dd className="truncate text-foreground/80">{product.specification}</dd>
          </div>
          <div className="flex gap-1">
            <dt className="shrink-0">保存：</dt>
            <dd className="truncate text-foreground/80">{product.storageCondition}</dd>
          </div>
        </dl>
        <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
          <span className="text-sm font-semibold text-primary">{product.priceMode}</span>
          <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-primary">
            查看详情 <ArrowRight className="size-3.5" />
          </span>
        </div>
      </div>
    </Link>
  )
}
