import Link from "next/link"
import { FlaskConical, Microscope, Dna, ArrowRight } from "lucide-react"
import { SectionHeading } from "@/components/section-heading"
import { categories } from "@/lib/data/products"

const icons = [FlaskConical, Microscope, Dna]

export function CategorySection() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12">
      <SectionHeading title="产品分类" subtitle="按应用领域快速定位所需产品" moreHref="/products" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Link
              key={c.slug}
              href={`/products/category/${c.slug}`}
              className="group flex flex-col rounded-lg border border-border bg-card p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="inline-flex size-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <Icon className="size-6" />
              </span>
              <h3 className="mt-4 text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                {c.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.description}</p>
              <span className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
                查看产品 <ArrowRight className="size-4" />
              </span>
            </Link>
          )
        })}
      </div>
    </section>
  )
}
