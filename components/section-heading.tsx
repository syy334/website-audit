import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function SectionHeading({
  title,
  subtitle,
  moreHref,
  moreLabel = "查看更多",
}: {
  title: string
  subtitle?: string
  moreHref?: string
  moreLabel?: string
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h2 className="flex items-center gap-2 text-xl font-bold text-foreground sm:text-2xl">
          <span className="h-6 w-1 rounded-full bg-primary" aria-hidden="true" />
          {title}
        </h2>
        {subtitle && <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {moreHref && (
        <Link
          href={moreHref}
          className="flex shrink-0 items-center gap-1 text-sm font-medium text-primary transition-colors hover:text-primary/80"
        >
          {moreLabel}
          <ArrowRight className="size-4" />
        </Link>
      )}
    </div>
  )
}
