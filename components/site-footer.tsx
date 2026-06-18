import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"
import { siteConfig, mainNav } from "@/lib/site-config"
import { categories } from "@/lib/data/products"

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-border bg-secondary/40">
      <div className="mx-auto grid max-w-[1200px] gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link href="/" className="flex items-center gap-2">
            <BrandLogo className="size-8" />
            <span className="text-base font-bold text-foreground">{siteConfig.brandShort}</span>
          </Link>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{siteConfig.slogan}</p>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-foreground">快速导航</h2>
          <ul className="space-y-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted-foreground transition-colors hover:text-primary">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-foreground">产品分类</h2>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/products/category/${c.slug}`}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 text-sm font-semibold text-foreground">联系我们</h2>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 size-4 shrink-0 text-primary" /> {siteConfig.phone}
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 size-4 shrink-0 text-primary" /> {siteConfig.email}
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" /> {siteConfig.address}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-1 px-4 py-5 text-center text-xs text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
          <span>
            © {new Date().getFullYear()} {siteConfig.companyName}. 版权所有（演示站点）
          </span>
          <span>{siteConfig.icp}</span>
        </div>
      </div>
    </footer>
  )
}
