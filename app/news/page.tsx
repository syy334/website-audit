import type { Metadata } from "next"
import { NewsList } from "@/components/news/news-list"
import { PageHeader } from "@/components/page-header"
import { getSortedArticles } from "@/lib/data/news"

export const metadata: Metadata = {
  title: "新闻资讯",
  description: "企业动态与产品资讯演示内容。",
}

export default function NewsPage() {
  return (
    <>
      <PageHeader
        title="新闻资讯"
        description="以下内容均为演示占位，上线前需替换为客户提供的真实新闻资料。"
        crumbs={[{ label: "首页", href: "/" }, { label: "新闻资讯" }]}
      />
      <div className="mx-auto max-w-[1200px] px-4 py-8">
        <NewsList articles={getSortedArticles()} />
      </div>
    </>
  )
}
