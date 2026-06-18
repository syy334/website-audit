import type { Metadata } from "next"
import { Mail, MapPin, Phone } from "lucide-react"
import { PageHeader } from "@/components/page-header"
import { siteConfig } from "@/lib/site-config"

export const metadata: Metadata = { title: "联系我们" }

export default function ContactPage() {
  const items = [
    { label: "联系电话", value: siteConfig.phone, Icon: Phone },
    { label: "联系邮箱", value: siteConfig.email, Icon: Mail },
    { label: "联系地址", value: siteConfig.address, Icon: MapPin },
  ]

  return (
    <>
      <PageHeader title="联系我们" description="联系资料待客户提供，当前页面不提交或存储任何信息。" crumbs={[{ label: "首页", href: "/" }, { label: "联系我们" }]} />
      <div className="mx-auto max-w-[900px] px-4 py-10">
        <dl className="grid gap-4 sm:grid-cols-3">
          {items.map(({ label, value, Icon }) => (
            <div key={label} className="rounded-lg border border-border bg-card p-5 text-center shadow-sm">
              <Icon className="mx-auto size-6 text-primary" />
              <dt className="mt-3 text-sm text-muted-foreground">{label}</dt>
              <dd className="mt-1 break-words font-medium text-foreground">{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 text-center text-sm text-muted-foreground">工作时间：{siteConfig.workingHours}</p>
      </div>
    </>
  )
}
