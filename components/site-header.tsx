"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Menu, X, Phone, Search } from "lucide-react"
import { BrandLogo } from "@/components/brand-logo"
import { siteConfig, mainNav } from "@/lib/site-config"
import { cn } from "@/lib/utils"

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [keyword, setKeyword] = useState("")
  const router = useRouter()
  const pathname = usePathname()

  function submitSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = keyword.trim()
    router.push(q ? `/products?q=${encodeURIComponent(q)}` : "/products")
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur">
      {/* 顶部信息栏 */}
      <div className="hidden border-b border-border bg-muted/60 md:block">
        <div className="mx-auto flex h-9 max-w-[1200px] items-center justify-between px-4 text-xs text-muted-foreground">
          <span>{siteConfig.slogan}</span>
          <span className="flex items-center gap-4">
            <span>工作时间：{siteConfig.workingHours}</span>
            <span className="flex items-center gap-1 font-medium text-foreground">
              <Phone className="size-3.5" /> {siteConfig.phone}
            </span>
          </span>
        </div>
      </div>

      {/* Logo + 名称 + 搜索 */}
      <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <BrandLogo />
          <span className="flex flex-col leading-tight">
            <span className="text-base font-bold text-foreground sm:text-lg">{siteConfig.companyName}</span>
            <span className="text-[11px] tracking-wider text-muted-foreground">{siteConfig.companyNameEn}</span>
          </span>
        </Link>

        <form onSubmit={submitSearch} className="ml-auto hidden flex-1 items-center md:flex md:max-w-sm">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              type="search"
              placeholder="搜索产品名称、编号、CAS 号"
              aria-label="搜索产品"
              className="h-10 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
            />
          </div>
          <button
            type="submit"
            className="ml-2 h-10 shrink-0 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            搜索
          </button>
        </form>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="ml-auto inline-flex size-10 items-center justify-center rounded-md border border-border text-foreground md:hidden"
          aria-label={open ? "关闭菜单" : "打开菜单"}
          aria-expanded={open}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* 主导航（桌面） */}
      <nav className="hidden border-t border-border bg-primary md:block">
        <div className="mx-auto flex max-w-[1200px] items-center px-4">
          {mainNav.map((item) => {
            const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-5 py-3 text-sm font-medium text-primary-foreground/90 transition-colors hover:bg-primary-foreground/10",
                  active && "bg-primary-foreground/15 text-primary-foreground",
                )}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* 移动菜单 */}
      {open && (
        <div className="border-t border-border bg-background md:hidden">
          <form onSubmit={submitSearch} className="flex items-center gap-2 p-4">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
                type="search"
                placeholder="搜索产品名称、编号、CAS 号"
                aria-label="搜索产品"
                className="h-11 w-full rounded-md border border-input bg-background pl-9 pr-3 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/30"
              />
            </div>
            <button type="submit" className="h-11 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground">
              搜索
            </button>
          </form>
          <nav className="flex flex-col pb-2">
            {mainNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-base font-medium text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
