import Link from "next/link"
import { ChevronRight } from "lucide-react"
import type { Crumb } from "@/components/breadcrumb"

export function PageHeader({
  title,
  description,
  crumbs,
}: {
  title: string
  description?: string
  crumbs: Crumb[]
}) {
  return (
    <section className="border-b border-border bg-secondary/40">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <nav aria-label="面包屑">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground">
            {crumbs.map((item, i) => {
              const last = i === crumbs.length - 1
              return (
                <li key={i} className="flex items-center gap-1">
                  {item.href && !last ? (
                    <Link href={item.href} className="transition-colors hover:text-primary">
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      className={last ? "font-medium text-foreground" : undefined}
                      aria-current={last ? "page" : undefined}
                    >
                      {item.label}
                    </span>
                  )}
                  {!last && <ChevronRight className="size-4 text-border" />}
                </li>
              )
            })}
          </ol>
        </nav>
        <h1 className="mt-3 text-balance text-2xl font-bold text-foreground sm:text-3xl">{title}</h1>
        {description ? (
          <p className="mt-2 max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground">{description}</p>
        ) : null}
      </div>
    </section>
  )
}
