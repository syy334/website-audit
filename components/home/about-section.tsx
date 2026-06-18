import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"

export function AboutSection() {
  return (
    <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-12 lg:grid-cols-2">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border shadow-sm">
        <Image
          src="/images/about-lab.png"
          alt="公司研发实验室环境（演示配图）"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div>
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground sm:text-2xl">
          <span className="h-6 w-1 rounded-full bg-primary" aria-hidden="true" />
          公司简介
        </h2>
        <p className="mt-4 leading-relaxed text-muted-foreground">
          （演示文案）我们是一家专注于生物领域标准物质与质控品研发、生产与销售的科技企业，业务覆盖标准物质、微生物菌种与分子生物学产品等方向，为科研院校、医院检验科与第三方检测机构提供产品与技术支持。
        </p>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          （演示文案）公司围绕研发、生产与质量控制持续投入，致力于以稳定可靠的产品助力实验室的精准检测与科研工作。具体企业资料请以客户提供的真实内容为准。
        </p>
        <Link
          href="/about"
          className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          了解更多 <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  )
}
