import Link from "next/link"
import { APP_CONFIG } from "@/lib/constants"

// 마케팅 푸터 (Server Component) — 정적 콘텐츠만 포함
export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border/40">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          {/* 저작권 */}
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear}{" "}
            <span className="font-medium text-foreground">
              {APP_CONFIG.name}
            </span>
            . All rights reserved.
          </p>

          {/* 링크 */}
          <nav className="flex items-center gap-4">
            <Link
              href="/privacy"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              개인정보처리방침
            </Link>
            <Link
              href="/terms"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              이용약관
            </Link>
            <Link
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              GitHub
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  )
}
