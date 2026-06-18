import Link from "next/link"
import Image from "next/image"
import { CalendarDays } from "lucide-react"
import type { Article } from "@/lib/data/news"

export function NewsCard({ article }: { article: Article }) {
  return (
    <Link
      href={`/news/${article.slug}`}
      className="group flex flex-col gap-4 rounded-lg border border-border bg-card p-4 shadow-sm transition-all hover:border-primary/40 hover:shadow-md sm:flex-row"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-md bg-muted/40 sm:aspect-[4/3] sm:w-52">
        <Image
          src={article.coverImage || "/placeholder.svg"}
          alt={`${article.title}封面图`}
          fill
          sizes="(max-width: 640px) 100vw, 208px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col">
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="rounded bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">{article.category}</span>
          <span className="flex items-center gap-1">
            <CalendarDays className="size-3.5" /> {article.publishedAt}
          </span>
        </div>
        <h3 className="mt-2 line-clamp-2 text-base font-semibold text-foreground transition-colors group-hover:text-primary">
          {article.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">{article.summary}</p>
      </div>
    </Link>
  )
}
