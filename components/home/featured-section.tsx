import { SectionHeading } from "@/components/section-heading"
import { ProductCard } from "@/components/product-card"
import { getFeaturedProducts } from "@/lib/data/products"

export function FeaturedSection() {
  const products = getFeaturedProducts().slice(0, 8)
  return (
    <section className="bg-secondary/30 py-12">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionHeading title="推荐产品" subtitle="精选常用标准品与质控品" moreHref="/products" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
