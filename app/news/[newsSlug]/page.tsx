import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react"
import { notFound } from "next/navigation"
import { Breadcrumb } from "@/components/breadcrumb"
import { NewsCard } from "@/components/news-card"
import {
  articles,
  getAdjacentArticles,
  getArticleBySlug,
  getRelatedArticles,
  type NewsBlock,
} from "@/lib/data/news"

export function generateStaticParams() {
  return articles.map((article) => ({ newsSlug: article.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ newsSlug: string }>
}): Promise<Metadata> {
  const { newsSlug } = await params
  const article = getArticleBySlug(newsSlug)
  return article ? { title: article.title, description: article.summary } : { title: "新闻详情" }
}

function ArticleBlock({ block }: { block: NewsBlock }) {
  if (block.type === "heading") {
    return <h2 className="mt-8 text-xl font-bold text-foreground">{block.text}</h2>
  }
  if (block.type === "list") {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-5 text-muted-foreground">
        {block.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    )
  }
  if (block.type === "image") {
    return (
      <figure className="relative mt-6 aspect-[16/9] overflow-hidden rounded-lg border border-border bg-muted/40">
        <Image src={block.src} alt={block.alt} fill sizes="(max-width: 900px) 100vw, 900px" className="object-cover" />
      </figure>
    )
  }
  if (block.type === "table") {
    return (
      <div className="mt-6 overflow-x-auto">
        <table className="min-w-[560px] w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/60">
              {block.headers.map((header) => <th key={header} className="border border-border px-4 py-3 text-left">{header}</th>)}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={rowIndex}>
                {row.map((cell, cellIndex) => <td key={cellIndex} className="border border-border px-4 py-3 text-muted-foreground">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }
  return <p className="mt-4 leading-7 text-muted-foreground">{block.text}</p>
}

export default async function NewsDetailPage({ params }: { params: Promise<{ newsSlug: string }> }) {
  const { newsSlug } = await params
  const article = getArticleBySlug(newsSlug)
  if (!article) notFound()

  const adjacent = getAdjacentArticles(newsSlug)
  const related = getRelatedArticles(newsSlug)

  return (
    <>
      <Breadcrumb items={[{ label: "首页", href: "/" }, { label: "新闻资讯", href: "/news" }, { label: article.title }]} />
      <article className="mx-auto max-w-[900px] px-4 py-8">
        <span className="text-sm font-medium text-primary">{article.category}</span>
        <h1 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">{article.title}</h1>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
          <CalendarDays className="size-4" /> {article.publishedAt}
        </p>
        <div className="relative mt-6 aspect-[16/9] overflow-hidden rounded-xl border border-border bg-muted/40">
          <Image src={article.coverImage} alt={`${article.title}封面图`} fill priority sizes="(max-width: 900px) 100vw, 900px" className="object-cover" />
        </div>
        <div className="mt-8">{article.content.map((block, index) => <ArticleBlock key={index} block={block} />)}</div>

        <nav aria-label="相邻新闻" className="mt-10 grid gap-3 border-t border-border pt-6 sm:grid-cols-2">
          {adjacent.prev ? (
            <Link href={`/news/${adjacent.prev.slug}`} className="flex items-center gap-2 rounded-md border border-border p-4 text-sm hover:border-primary/40">
              <ChevronLeft className="size-4 shrink-0" /> <span className="line-clamp-1">{adjacent.prev.title}</span>
            </Link>
          ) : <span />}
          {adjacent.next ? (
            <Link href={`/news/${adjacent.next.slug}`} className="flex items-center justify-end gap-2 rounded-md border border-border p-4 text-right text-sm hover:border-primary/40">
              <span className="line-clamp-1">{adjacent.next.title}</span> <ChevronRight className="size-4 shrink-0" />
            </Link>
          ) : null}
        </nav>
      </article>

      <section className="mx-auto max-w-[1200px] px-4 pb-8 pt-4">
        <h2 className="text-xl font-bold text-foreground">相关新闻</h2>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          {related.map((item) => <NewsCard key={item.id} article={item} />)}
        </div>
      </section>
    </>
  )
}
