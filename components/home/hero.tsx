import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ShieldCheck } from "lucide-react"
import { siteConfig } from "@/lib/site-config"

export function Hero() {
  return (
    <section className="border-b border-border bg-gradient-to-b from-secondary/50 to-background">
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-12 lg:grid-cols-2 lg:py-16">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <ShieldCheck className="size-3.5" /> 量值溯源 · 稳定可靠
          </span>
          <h1 className="mt-4 text-balance text-3xl font-bold leading-tight text-foreground sm:text-4xl lg:text-5xl">
            {siteConfig.slogan}
          </h1>
          <p className="mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            （演示文案）专注于标准物质、微生物菌种与分子生物学产品的研发与供应，覆盖临床检验、科研与质量控制等多种应用场景，为实验室提供专业产品与技术服务。
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              浏览产品中心 <ArrowRight className="size-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex h-11 items-center rounded-md border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              联系我们
            </Link>
          </div>
        </div>

        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-sm">
          <Image
            src="/images/hero-lab.png"
            alt="实验室中排列整齐的试剂瓶（演示配图）"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  )
}
