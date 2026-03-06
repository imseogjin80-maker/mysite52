export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-5xl px-4 py-10 md:py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Company Info */}
          <div className="md:col-span-2">
            <h3 className="text-base font-bold text-foreground">
              페이온
            </h3>
            <div className="mt-3 space-y-1 text-sm leading-relaxed text-muted-foreground">
              <p>사업자등록번호: 123-45-67890</p>
              <p>대표: 김민준</p>
              <p>주소: 서울특별시 강남구 테헤란로 123, 15층</p>
              <p>전화: 010-1234-5678 | 이메일: contact@payon.co.kr</p>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-sm font-semibold text-foreground">법적 고지</h4>
            <nav className="mt-3 flex flex-col gap-2">
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                개인정보처리방침
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                이용약관
              </a>
              <a
                href="#"
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                면책조항
              </a>
            </nav>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          <p>
            &copy; {new Date().getFullYear()} 페이온. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
