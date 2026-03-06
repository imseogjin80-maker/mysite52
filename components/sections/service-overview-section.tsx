"use client"

import { useIntersection } from "@/components/use-intersection"
import { cn } from "@/lib/utils"
import {
  CreditCard,
  Smartphone,
  Gift,
  Banknote,
} from "lucide-react"

const services = [
  {
    icon: CreditCard,
    title: "신용카드 현금화",
    description:
      "모든 카드사 지원, 최저 수수료로 빠르고 안전하게 현금화해 드립니다.",
  },
  {
    icon: Smartphone,
    title: "휴대폰 소액결제",
    description:
      "통신사 소액결제를 활용한 간편 현금화, 별도 서류 없이 즉시 처리됩니다.",
  },
  {
    icon: Gift,
    title: "상품권 현금화",
    description:
      "각종 상품권을 최고 시세로 매입하여 빠르게 현금으로 교환해 드립니다.",
  },
  {
    icon: Banknote,
    title: "정보이용료 현금화",
    description:
      "정보이용료(콘텐츠이용료)를 간편하게 현금화, 당일 입금 보장합니다.",
  },
]

export function ServiceOverviewSection() {
  const { ref, isVisible } = useIntersection()

  return (
    <section ref={ref} className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            서비스 안내
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
            다양한 방법으로 빠르고 안전한 현금화 서비스를 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className={cn(
                  "group flex gap-4 rounded-xl border border-border bg-card p-6 transition-all duration-500 hover:border-primary/30 hover:shadow-sm",
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0",
                )}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/15">
                  <Icon className="size-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
