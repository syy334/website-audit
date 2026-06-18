import type { ProductSpec } from "@/lib/data/products"

// 技术参数表：桌面端为表格，移动端转换为纵向卡片，避免超出屏幕。
export function SpecTable({ specs }: { specs: ProductSpec[] }) {
  return (
    <div>
      {/* 桌面端表格 */}
      <table className="hidden w-full border-collapse overflow-hidden rounded-lg border border-border text-sm sm:table">
        <tbody>
          {specs.map((s, i) => (
            <tr key={i} className={i % 2 === 0 ? "bg-card" : "bg-muted/40"}>
              <th scope="row" className="w-40 border border-border px-4 py-3 text-left font-medium text-muted-foreground">
                {s.label}
              </th>
              <td className="border border-border px-4 py-3 text-foreground">{s.value}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 移动端纵向卡片 */}
      <dl className="grid gap-2 sm:hidden">
        {specs.map((s, i) => (
          <div key={i} className="flex justify-between gap-4 rounded-md border border-border bg-card px-4 py-3 text-sm">
            <dt className="shrink-0 text-muted-foreground">{s.label}</dt>
            <dd className="text-right font-medium text-foreground">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
