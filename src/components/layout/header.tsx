import Link from "next/link"
import { HeaderNav } from "./header-nav"
import { APP_CONFIG } from "@/lib/constants"

// 마케팅 헤더 (Server Component)
// - 로고: 정적 렌더링
// - 내비게이션: Client Component(HeaderNav)로 위임
export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-6xl items-center px-4">
        {/* 로고 */}
        <Link
          href="/"
          className="mr-6 flex items-center gap-2 font-semibold"
        >
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary text-primary-foreground text-xs font-bold">
            S
          </div>
          <span className="text-base font-bold">{APP_CONFIG.name}</span>
        </Link>

        {/* 내비게이션 (Client Component) */}
        <HeaderNav />
      </div>
    </header>
  )
}
