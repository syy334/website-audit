import Link from "next/link"
import { Phone, Mail, ArrowRight } from "lucide-react"
import { siteConfig } from "@/lib/site-config"

export function ContactCta() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12">
      <div className="flex flex-col items-center gap-6 rounded-xl border border-border bg-card p-8 text-center shadow-sm md:flex-row md:justify-between md:text-left">
        <div>
          <h2 className="text-xl font-bold text-foreground sm:text-2xl">需要选型建议或产品报价？</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            （演示文案）欢迎通过电话或邮箱与我们联系，我们将为您提供专业的产品咨询与技术支持。
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          {siteConfig.phoneHref ? (
            <a
              href={`tel:${siteConfig.phoneHref}`}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              <Phone className="size-4" /> {siteConfig.phone}
            </a>
          ) : null}
          <Link
            href="/contact"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <Mail className="size-4" /> 联系方式 <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}
