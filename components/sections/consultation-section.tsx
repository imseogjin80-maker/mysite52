"use client"

import { Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useIntersection } from "@/components/use-intersection"
import { cn } from "@/lib/utils"

export function ConsultationSection() {
  const { ref, isVisible } = useIntersection()

  return (
    <section ref={ref} className="bg-primary py-16 md:py-24">
      <div
        className={cn(
          "mx-auto max-w-3xl px-4 text-center transition-all duration-600",
          isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        )}
      >
        <h2 className="text-2xl font-bold text-primary-foreground md:text-3xl">
          지금 바로 상담받으세요
        </h2>
        <p className="mx-auto mt-3 max-w-md text-pretty text-primary-foreground/80">
          빠르고 안전한 현금화, 3분 내 입금을 경험하세요.
          24시간 상담 가능합니다.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            size="lg"
            className="h-12 gap-2 bg-primary-foreground px-8 text-base font-semibold text-primary hover:bg-primary-foreground/90"
            asChild
          >
            <a href="tel:+821012345678">
              <Phone className="size-5" />
              전화 상담
            </a>
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-12 gap-2 border-primary-foreground/30 bg-transparent px-8 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            asChild
          >
            <a href="https://pf.kakao.com/" target="_blank" rel="noopener noreferrer">
              <MessageCircle className="size-5" />
              카카오톡 상담
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
