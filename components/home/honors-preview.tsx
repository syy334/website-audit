import Image from "next/image"
import { SectionHeading } from "@/components/section-heading"
import { honors } from "@/lib/data/honors"

export function HonorsPreview() {
  return (
    <section className="bg-secondary/30 py-12">
      <div className="mx-auto max-w-[1200px] px-4">
        <SectionHeading title="资质荣誉" subtitle="企业相关资质与荣誉（演示占位）" moreHref="/honors" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {honors.slice(0, 4).map((h) => (
            <figure key={h.id} className="overflow-hidden rounded-lg border border-border bg-card p-3 shadow-sm">
              <div className="relative aspect-[3/4] overflow-hidden rounded bg-muted/40">
                <Image
                  src={h.image || "/placeholder.svg"}
                  alt={`${h.title}（演示占位图）`}
                  fill
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 text-center text-sm font-medium text-foreground">{h.title}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
