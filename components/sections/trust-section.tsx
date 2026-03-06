"use client"

import { useIntersection } from "@/components/use-intersection"
import { cn } from "@/lib/utils"
import { Check } from "lucide-react"

const trustPoints = [
  {
    title: "업계 최저 수수료",
    description: "불필요한 중간 과정 없이 최저 수수료율을 보장합니다. 타사 대비 합리적인 요금 체계를 확인해보세요.",
  },
  {
    title: "3분 내 즉시 입금",
    description: "상담 완료 후 평균 3분 이내 고객님 계좌로 입금됩니다. 빠른 처리가 생명입니다.",
  },
  {
    title: "개인정보 철저 보호",
    description: "모든 거래 내역과 개인정보는 암호화 처리되어 안전하게 관리됩니다.",
  },
  {
    title: "365일 24시간 운영",
    description: "평일, 주말, 공휴일 관계없이 언제든지 상담 가능합니다. 새벽에도 문의하세요.",
  },
]

export function TrustSection() {
  const { ref, isVisible } = useIntersection()

  return (
    <section ref={ref} className="bg-muted/60 py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            고객이 페이온을 선택하는 이유
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
            신뢰, 속도, 안전을 바탕으로 최고의 서비스를 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {trustPoints.map((point, i) => (
            <div
              key={point.title}
              className={cn(
                "flex gap-4 rounded-xl bg-card p-6 transition-all duration-500",
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0",
              )}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10">
                <Check className="size-4 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{point.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {point.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
