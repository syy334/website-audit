import type { Metadata } from "next"
import Image from "next/image"
import { PageHeader } from "@/components/page-header"

export const metadata: Metadata = { title: "关于我们" }

export default function AboutPage() {
  return (
    <>
      <PageHeader title="关于我们" description="企业介绍（演示占位）" crumbs={[{ label: "首页", href: "/" }, { label: "关于我们" }]} />
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 py-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border">
          <Image src="/images/about-lab.png" alt="研发实验室环境（演示配图）" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        </div>
        <div className="space-y-4 leading-7 text-muted-foreground">
          <p>（演示文案）本页面用于展示企业简介、业务范围与服务方向。当前未使用任何真实企业主体资料。</p>
          <p>（演示文案）网站内容聚焦标准物质、微生物菌种、分子生物学产品与 IVD 质控品等方向，具体企业背景、发展历程与能力信息需由客户确认后替换。</p>
        </div>
      </div>
    </>
  )
}
