"use client"

import { useIntersection } from "@/components/use-intersection"
import { cn } from "@/lib/utils"
import { Phone, ClipboardList, CreditCard, Send, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Phone,
    title: "상담 신청",
    description: "전화 또는 카카오톡으로 무료 상담을 신청하세요.",
  },
  {
    icon: ClipboardList,
    title: "금액 확인",
    description: "수수료와 입금 금액을 사전에 명확하게 안내드립니다.",
  },
  {
    icon: CreditCard,
    title: "결제 진행",
    description: "안내에 따라 간단한 결제 절차를 진행합니다.",
  },
  {
    icon: Send,
    title: "즉시 입금",
    description: "결제 확인 후 3분 이내 고객님 계좌로 입금됩니다.",
  },
  {
    icon: CheckCircle,
    title: "거래 완료",
    description: "입금 확인 후 거래가 완료됩니다. 간단하고 빠릅니다.",
  },
]

export function ProcessFlowSection() {
  const { ref, isVisible } = useIntersection()

  return (
    <section ref={ref} className="bg-background py-16 md:py-24">
      <div className="mx-auto max-w-5xl px-4">
        <div className="mb-12 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            진행 절차
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
            상담부터 입금까지, 간단하고 빠른 5단계 프로세스입니다.
          </p>
        </div>

        {/* Desktop: horizontal */}
        <div className="hidden md:flex md:items-start md:gap-2">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div key={step.title} className="flex flex-1 items-start">
                <div
                  className={cn(
                    "flex flex-1 flex-col items-center text-center transition-all duration-500",
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0",
                  )}
                  style={{ transitionDelay: `${i * 150}ms` }}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="size-6" />
                  </div>
                  <div className="mt-2 flex h-6 items-center">
                    {i < steps.length - 1 && (
                      <div className="absolute left-1/2 h-px w-full translate-x-7 bg-border" />
                    )}
                  </div>
                  <span className="mb-1 text-xs font-semibold text-primary">
                    {i + 1}단계
                  </span>
                  <h3 className="text-sm font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>
                {i < steps.length - 1 && (
                  <div className="mt-7 flex w-8 shrink-0 items-center justify-center">
                    <div className="h-px w-full bg-border" />
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Mobile: vertical */}
        <div className="flex flex-col gap-6 md:hidden">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <div
                key={step.title}
                className={cn(
                  "flex gap-4 transition-all duration-500",
                  isVisible
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-4 opacity-0",
                )}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="flex flex-col items-center">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="size-5" />
                  </div>
                  {i < steps.length - 1 && (
                    <div className="mt-2 h-full w-px bg-border" />
                  )}
                </div>
                <div className="pb-6">
                  <span className="text-xs font-semibold text-primary">
                    {i + 1}단계
                  </span>
                  <h3 className="font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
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
