"use client"

import { useMemo, useState } from "react"
import { NewsCard } from "@/components/news-card"
import { newsCategories, type Article } from "@/lib/data/news"
import { cn } from "@/lib/utils"

export function NewsList({ articles }: { articles: Article[] }) {
  const [active, setActive] = useState("全部")

  const filtered = useMemo(() => {
    if (active === "全部") return articles
    return articles.filter((a) => a.category === active)
  }, [active, articles])

  return (
    <div>
      <div className="mb-6 flex flex-wrap gap-2">
        {newsCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActive(cat)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition-colors",
              active === cat
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground",
            )}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <div className="grid gap-4">
          {filtered.map((article) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <p className="py-16 text-center text-muted-foreground">该分类暂无新闻内容。</p>
      )}
    </div>
  )
}
