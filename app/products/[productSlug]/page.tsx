import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Phone, MessageSquare, Download, FileText } from "lucide-react"
import { Breadcrumb } from "@/components/breadcrumb"
import { SpecTable } from "@/components/products/spec-table"
import { ProductCard } from "@/components/product-card"
import { siteConfig } from "@/lib/site-config"
import {
  products,
  getProductBySlug,
  getCategoryName,
  getRelatedProducts,
} from "@/lib/data/products"

export function generateStaticParams() {
  return products.map((p) => ({ productSlug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ productSlug: string }>
}): Promise<Metadata> {
  const { productSlug } = await params
  const product = getProductBySlug(productSlug)
  if (!product) return { title: "产品详情" }
  return {
    title: `${product.name}（${product.productCode}）`,
    description: product.summary,
  }
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ productSlug: string }>
}) {
  const { productSlug } = await params
  const product = getProductBySlug(productSlug)
  if (!product) notFound()

  const related = getRelatedProducts(product)
  const categoryName = getCategoryName(product.categorySlug)

  const overview: { label: string; value: string }[] = [
    { label: "产品编号", value: product.productCode },
    { label: "CAS 号", value: product.casNumber },
    { label: "品牌", value: product.brand },
    { label: "规格", value: product.specification },
    { label: "保存条件", value: product.storageCondition },
  ]

  return (
    <>
      <Breadcrumb
        items={[
          { label: "首页", href: "/" },
          { label: "产品中心", href: "/products" },
          { label: categoryName, href: `/products/category/${product.categorySlug}` },
          { label: product.name },
        ]}
      />

      <div className="mx-auto max-w-[1200px] px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* 主图 */}
          <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted/30">
            <Image
              src={product.image || "/placeholder.svg"}
              alt={`${product.name}产品图`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* 概要信息 */}
          <div>
            <span className="text-xs font-medium text-primary">{categoryName}</span>
            <h1 className="mt-1 text-2xl font-bold text-foreground sm:text-3xl">{product.name}</h1>
            <p className="mt-3 leading-relaxed text-muted-foreground">{product.summary}</p>

            <dl className="mt-6 grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
              {overview.map((item) => (
                <div key={item.label} className="flex gap-2 text-sm">
                  <dt className="shrink-0 text-muted-foreground">{item.label}：</dt>
                  <dd className="font-medium text-foreground">{item.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex items-center gap-2 rounded-lg border border-border bg-secondary/40 px-4 py-3">
              <span className="text-sm text-muted-foreground">价格：</span>
              <span className="text-lg font-bold text-primary">{product.priceMode}</span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <MessageSquare className="size-4" /> 联系销售
              </Link>
              {siteConfig.phoneHref ? (
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="inline-flex h-11 items-center gap-2 rounded-md border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
                >
                  <Phone className="size-4" /> 电话咨询
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* 详细说明 */}
        <section className="mt-12">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <span className="h-5 w-1 rounded-full bg-primary" aria-hidden="true" /> 产品详情
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">{product.description}</p>
        </section>

        {/* 技术参数 */}
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <span className="h-5 w-1 rounded-full bg-primary" aria-hidden="true" /> 技术参数
          </h2>
          <div className="mt-4">
            <SpecTable specs={product.specs} />
          </div>
        </section>

        {/* 资料下载 */}
        <section className="mt-10">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
            <span className="h-5 w-1 rounded-full bg-primary" aria-hidden="true" /> 资料下载
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {product.downloads.map((d, i) => (
              <li key={i}>
                <div
                  className="flex items-center justify-between rounded-md border border-border bg-card px-4 py-3 text-sm text-muted-foreground"
                  aria-disabled="true"
                >
                  <span className="flex items-center gap-2 text-foreground">
                    <FileText className="size-4 text-primary" /> {d.label}
                  </span>
                  <Download className="size-4" />
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-muted-foreground">注：资料下载为演示占位，暂未提供真实文件。</p>
        </section>

        {/* 相关产品 */}
        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="flex items-center gap-2 text-xl font-bold text-foreground">
              <span className="h-5 w-1 rounded-full bg-primary" aria-hidden="true" /> 相关产品推荐
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </div>
    </>
  )
}
