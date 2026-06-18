import type { Metadata } from "next"
import Image from "next/image"
import { PageHeader } from "@/components/page-header"
import { honors } from "@/lib/data/honors"

export const metadata: Metadata = { title: "资质荣誉" }

export default function HonorsPage() {
  return (
    <>
      <PageHeader title="资质荣誉" description="当前证书与名称均为演示占位，不代表任何真实企业资质。" crumbs={[{ label: "首页", href: "/" }, { label: "资质荣誉" }]} />
      <div className="mx-auto grid max-w-[1200px] grid-cols-2 gap-4 px-4 py-10 md:grid-cols-3 lg:grid-cols-4">
        {honors.map((honor) => (
          <figure key={honor.id} className="overflow-hidden rounded-lg border border-border bg-card p-3 shadow-sm">
            <div className="relative aspect-[3/4] overflow-hidden rounded bg-muted/40">
              <Image src={honor.image} alt={`${honor.title}占位图`} fill sizes="(max-width: 768px) 50vw, 25vw" className="object-cover" />
            </div>
            <figcaption className="mt-3 text-center text-sm font-medium text-foreground">{honor.title}</figcaption>
          </figure>
        ))}
      </div>
    </>
  )
}
