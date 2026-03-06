"use client"

import { Phone, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function MobileStickyCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 p-3 backdrop-blur-sm md:hidden">
      <div className="flex gap-2">
        <Button size="lg" className="h-11 flex-1 gap-2 text-sm font-semibold" asChild>
          <a href="tel:+821012345678">
            <Phone className="size-4" />
            전화 상담
          </a>
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="h-11 flex-1 gap-2 border-primary/30 text-sm font-semibold text-primary hover:bg-primary/5 hover:text-primary"
          asChild
        >
          <a href="https://pf.kakao.com/" target="_blank" rel="noopener noreferrer">
            <MessageCircle className="size-4" />
            카카오톡
          </a>
        </Button>
      </div>
    </div>
  )
}
