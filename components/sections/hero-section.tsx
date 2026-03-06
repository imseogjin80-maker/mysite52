"use client"

import { Phone, MessageCircle, Zap, Clock, ShieldCheck } from "lucide-react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-secondary/40" />
      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-28 md:pb-28 md:pt-36">
        <div className="flex flex-col items-center gap-12 lg:flex-row lg:items-center lg:gap-16">
          {/* Left: Text content */}
          <div className="flex flex-1 flex-col items-center text-center animate-in fade-in slide-in-from-bottom-6 duration-700 fill-mode-both lg:items-start lg:text-left">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              24시간 상담 접수 가능
            </div>

            <h1 className="max-w-2xl text-balance text-3xl font-bold leading-tight tracking-tight text-foreground md:text-5xl lg:text-[3.5rem]">
              빠르고 안전한
              <br />
              <span className="text-primary">현금화 서비스</span>
            </h1>

            {/* 3분 badge */}
            <div className="mt-5 flex items-center gap-3 md:mt-6">
              <div className="flex items-center gap-2 rounded-xl border border-primary/20 bg-primary/5 px-5 py-3">
                <Clock className="size-5 text-primary" />
                <span className="text-lg font-bold text-primary md:text-xl">3분 내 입금</span>
              </div>
            </div>

            <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground md:mt-6 md:text-lg">
              페이온은 업계 최저 수수료와 투명한 절차로
              빠르고 안전한 현금화 서비스를 제공합니다.
              지금 바로 무료 상담을 받아보세요.
            </p>

            {/* Trust badges row */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground lg:justify-start">
              <div className="flex items-center gap-1.5">
                <Zap className="size-4 text-primary" />
                <span>즉시 처리</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="size-4 text-primary" />
                <span>안전 거래</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="size-4 text-primary" />
                <span>365일 운영</span>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:mt-10">
              <Button size="lg" className="h-12 gap-2 px-8 text-base font-semibold" asChild>
                <a href="tel:+821012345678">
                  <Phone className="size-5" />
                  전화 상담
                </a>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="h-12 gap-2 border-primary/30 px-8 text-base font-semibold text-primary hover:bg-primary/5 hover:text-primary"
                asChild
              >
                <a href="https://pf.kakao.com/" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-5" />
                  카카오톡 상담
                </a>
              </Button>
            </div>
          </div>

          {/* Right: KakaoBank image */}
          <div className="relative flex-shrink-0 animate-in fade-in slide-in-from-right-8 duration-700 delay-300 fill-mode-both">
            <div className="relative mx-auto w-[280px] md:w-[320px]">
              {/* Glow effect behind */}
              <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-xl">
                <Image
                  src="/images/kakaobank-balance.png"
                  alt="입금 확인 화면"
                  width={320}
                  height={400}
                  className="h-auto w-full"
                  priority
                />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-3 -right-3 flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 shadow-lg">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
                </span>
                <span className="text-xs font-semibold text-foreground">입금 완료</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
