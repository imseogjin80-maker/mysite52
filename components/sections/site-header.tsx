"use client"

import { useState, useEffect } from "react"
import { Phone, MessageCircle, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const navLinks = [
  { label: "서비스", href: "#services" },
  { label: "진행절차", href: "#process" },
  { label: "자주 묻는 질문", href: "#faq" },
  { label: "상담문의", href: "#contact" },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border bg-background/90 backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <a href="#" className="text-lg font-bold text-foreground">
          페이온
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <Button size="sm" className="gap-1.5" asChild>
            <a href="tel:+821012345678">
              <Phone className="size-4" />
              전화상담
            </a>
          </Button>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-9 w-9 items-center justify-center rounded-md text-foreground md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="border-b border-border bg-background px-4 pb-4 md:hidden animate-in fade-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ))}
            <div className="flex gap-2 pt-2">
              <Button size="sm" className="flex-1 gap-1.5" asChild>
                <a href="tel:+821012345678">
                  <Phone className="size-4" />
                  전화상담
                </a>
              </Button>
              <Button size="sm" variant="outline" className="flex-1 gap-1.5 text-primary" asChild>
                <a href="https://pf.kakao.com/" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="size-4" />
                  카카오톡
                </a>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
