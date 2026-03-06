"use client"

import { CountUp } from "@/components/count-up"
import { useIntersection } from "@/components/use-intersection"
import { cn } from "@/lib/utils"

const stats = [
  { label: "오늘 처리 건수", end: 127, suffix: "+" },
  { label: "누적 입금액", end: 582, suffix: "억+" },
  { label: "현재 처리 중", end: 24, suffix: "건" },
  { label: "평균 입금 시간", end: 3, suffix: "분" },
]

export function LiveStatusSection() {
  const { ref, isVisible } = useIntersection()

  return (
    <section ref={ref} className="bg-foreground py-12 md:py-16">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-8 flex items-center justify-center gap-2 text-sm font-medium text-primary-foreground/70">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-400" />
          </span>
          실시간 현황
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "flex flex-col items-center gap-1 rounded-xl border border-primary-foreground/10 bg-primary-foreground/5 px-4 py-6 text-center transition-all duration-500 md:px-6 md:py-8",
                isVisible
                  ? "translate-y-0 opacity-100"
                  : "translate-y-4 opacity-0",
              )}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <span className="text-2xl font-bold text-primary-foreground md:text-3xl">
                <CountUp end={stat.end} suffix={stat.suffix} />
              </span>
              <span className="text-xs font-medium text-primary-foreground/60 md:text-sm">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
