import Link from "next/link"
import { APP_CONFIG } from "@/lib/constants"

// 인증 페이지 공통 레이아웃
// - 상단 로고 + 중앙 정렬 카드 구조
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 px-4 py-12">
      {/* 상단 로고 */}
      <Link href="/" className="mb-8 flex items-center gap-2">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground text-sm font-bold">
          S
        </div>
        <span className="text-lg font-bold">{APP_CONFIG.name}</span>
      </Link>

      {/* 폼 카드 영역 */}
      <div className="w-full max-w-md">{children}</div>
    </div>
  )
}
