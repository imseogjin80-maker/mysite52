"use client"

import { useEffect, useRef, useState } from "react"
import { useIntersection } from "@/components/use-intersection"
import { cn } from "@/lib/utils"

const transactions = [
  { name: "신**", card: "KB국민카드", amount: "3,100,000", cardColor: "text-amber-600" },
  { name: "황**", card: "우리카드", amount: "13,000,000", cardColor: "text-blue-600" },
  { name: "손**", card: "신한카드", amount: "10,000,000", cardColor: "text-blue-500" },
  { name: "신**", card: "KB국민카드", amount: "300,000", cardColor: "text-amber-600" },
  { name: "양**", card: "KB국민카드", amount: "4,600,000", cardColor: "text-amber-600" },
  { name: "김**", card: "NH농협카드", amount: "3,900,000", cardColor: "text-green-600" },
  { name: "박**", card: "롯데카드", amount: "4,300,000", cardColor: "text-red-600" },
  { name: "김**", card: "삼성카드", amount: "3,900,000", cardColor: "text-blue-700" },
  { name: "이**", card: "하나카드", amount: "5,200,000", cardColor: "text-teal-600" },
  { name: "정**", card: "신한카드", amount: "7,800,000", cardColor: "text-blue-500" },
  { name: "최**", card: "KB국민카드", amount: "2,100,000", cardColor: "text-amber-600" },
  { name: "조**", card: "우리카드", amount: "6,500,000", cardColor: "text-blue-600" },
]

function getTimeString(minutesAgo: number) {
  const now = new Date()
  now.setMinutes(now.getMinutes() - minutesAgo)
  return now.toLocaleTimeString("ko-KR", { hour: "2-digit", minute: "2-digit" })
}

export function RealtimeTickerSection() {
  const { ref, isVisible } = useIntersection()
  const listRef = useRef<HTMLDivElement>(null)
  const [visibleItems, setVisibleItems] = useState(transactions.slice(0, 6))

  useEffect(() => {
    if (!isVisible) return

    const interval = setInterval(() => {
      setVisibleItems((prev) => {
        const nextIdx = transactions.indexOf(prev[prev.length - 1])
        const newItem = transactions[(nextIdx + 1) % transactions.length]
        return [newItem, ...prev.slice(0, 5)]
      })
    }, 3000)

    return () => clearInterval(interval)
  }, [isVisible])

  return (
    <section ref={ref} className="border-y border-border bg-card py-12 md:py-16">
      <div className="mx-auto max-w-2xl px-4">
        <div className="mb-8 text-center">
          <h2 className="text-xl font-bold text-foreground md:text-2xl">
            실시간 처리내역
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            최근 입금 완료 내역입니다
          </p>
        </div>

        <div
          className={cn(
            "overflow-hidden rounded-xl border border-border bg-background transition-all duration-500",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0",
          )}
        >
          {/* Header */}
          <div className="flex items-center border-b border-border bg-muted/50 px-4 py-3 text-xs font-semibold text-muted-foreground md:px-6">
            <span className="w-16 shrink-0">고객명</span>
            <span className="flex-1 text-center">카드사</span>
            <span className="w-28 shrink-0 text-right md:w-36">금액</span>
            <span className="hidden w-16 shrink-0 text-right sm:block">시간</span>
          </div>

          {/* Transaction rows */}
          <div ref={listRef} className="divide-y divide-border">
            {visibleItems.map((tx, i) => (
              <div
                key={`${tx.name}-${tx.amount}-${i}`}
                className={cn(
                  "flex items-center px-4 py-3.5 transition-all duration-500 md:px-6",
                  i === 0 ? "animate-in fade-in slide-in-from-top-2 duration-500 bg-primary/[0.03]" : "",
                )}
              >
                <span className="w-16 shrink-0 text-sm font-medium text-foreground">
                  {tx.name}
                </span>
                <span className={cn("flex-1 text-center text-sm font-semibold", tx.cardColor)}>
                  {tx.card}
                </span>
                <span className="w-28 shrink-0 text-right text-sm font-bold tabular-nums text-foreground md:w-36 md:text-base">
                  {tx.amount}원
                </span>
                <span className="hidden w-16 shrink-0 text-right text-xs tabular-nums text-muted-foreground sm:block">
                  {getTimeString(i * 2 + 1)}
                </span>
              </div>
            ))}
          </div>

          {/* Fade at bottom */}
          <div className="relative h-8 bg-gradient-to-t from-background to-transparent" />
        </div>
      </div>
    </section>
  )
}
