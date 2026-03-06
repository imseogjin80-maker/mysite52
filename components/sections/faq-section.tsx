"use client"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { useIntersection } from "@/components/use-intersection"
import { cn } from "@/lib/utils"

const faqs = [
  {
    question: "현금화 서비스는 어떻게 이용하나요?",
    answer:
      "전화 또는 카카오톡으로 상담 신청 후, 안내에 따라 간단한 결제 절차를 진행하시면 됩니다. 결제 확인 후 3분 이내 입금됩니다.",
  },
  {
    question: "수수료는 얼마인가요?",
    answer:
      "수수료는 현금화 방법과 금액에 따라 달라지며, 상담 시 정확한 수수료와 입금 금액을 사전에 안내드립니다. 숨겨진 비용은 절대 없습니다.",
  },
  {
    question: "입금까지 얼마나 걸리나요?",
    answer:
      "결제 확인 후 평균 3분 이내 입금됩니다. 업계 최고 수준의 처리 속도를 자랑합니다.",
  },
  {
    question: "어떤 카드사를 지원하나요?",
    answer:
      "KB국민, 신한, 삼성, 현대, 우리, 롯데, 하나, NH농협 등 모든 주요 카드사를 지원합니다.",
  },
  {
    question: "개인정보는 안전한가요?",
    answer:
      "모든 개인정보와 거래 내역은 암호화 처리되어 안전하게 관리됩니다. 거래 완료 후 관련 정보는 즉시 파기합니다.",
  },
  {
    question: "주말이나 공휴일에도 이용 가능한가요?",
    answer:
      "네, 365일 24시간 운영하고 있습니다. 새벽 시간대에도 상담 및 처리가 가능합니다.",
  },
]

export function FaqSection() {
  const { ref, isVisible } = useIntersection()

  return (
    <section ref={ref} className="bg-muted/40 py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <div className="mb-10 text-center">
          <h2 className="text-2xl font-bold text-foreground md:text-3xl">
            자주 묻는 질문
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-pretty text-muted-foreground">
            현금화 서비스에 대해 궁금한 점을 빠르게 확인하세요.
          </p>
        </div>

        <div
          className={cn(
            "transition-all duration-600",
            isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
          )}
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border-border bg-card px-5 first:rounded-t-xl last:rounded-b-xl"
              >
                <AccordionTrigger className="text-left text-sm font-semibold text-foreground hover:no-underline md:text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
