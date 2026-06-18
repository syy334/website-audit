import { ShieldCheck, FlaskConical, Truck, Headset } from "lucide-react"

const items = [
  {
    icon: ShieldCheck,
    title: "量值可溯源",
    desc: "（演示）产品定值流程规范，量值溯源清晰，便于实验室比对与质控。",
  },
  {
    icon: FlaskConical,
    title: "全品类覆盖",
    desc: "（演示）覆盖标准物质、微生物菌种与分子生物学产品等多个方向。",
  },
  {
    icon: Truck,
    title: "稳定供应",
    desc: "（演示）常用产品现货供应，冷链与包装规范，保障到货状态。",
  },
  {
    icon: Headset,
    title: "专业服务",
    desc: "（演示）提供选型咨询与技术支持，协助解决实验中的实际问题。",
  },
]

export function Advantages() {
  return (
    <section className="bg-primary py-12 text-primary-foreground">
      <div className="mx-auto max-w-[1200px] px-4">
        <h2 className="text-center text-xl font-bold sm:text-2xl">企业核心优势</h2>
        <p className="mt-2 text-center text-sm text-primary-foreground/80">以专业与稳定为科研和检测提供支撑</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item) => (
            <div key={item.title} className="rounded-lg bg-primary-foreground/10 p-6">
              <span className="inline-flex size-11 items-center justify-center rounded-lg bg-primary-foreground/15">
                <item.icon className="size-6" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-primary-foreground/80">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
