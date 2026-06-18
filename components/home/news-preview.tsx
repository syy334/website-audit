import { SectionHeading } from "@/components/section-heading"
import { NewsCard } from "@/components/news-card"
import { getSortedArticles } from "@/lib/data/news"

export function NewsPreview() {
  const articles = getSortedArticles().slice(0, 4)
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12">
      <SectionHeading title="新闻资讯" subtitle="了解企业动态与产品资讯" moreHref="/news" />
      <div className="grid gap-4 lg:grid-cols-2">
        {articles.map((a) => (
          <NewsCard key={a.id} article={a} />
        ))}
      </div>
    </section>
  )
}
