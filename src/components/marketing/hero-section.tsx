import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

// 랜딩 페이지 Hero 섹션 (Server Component)
// - 뱃지 + 헤드라인 + 서브텍스트 + CTA 버튼 2개
export function HeroSection() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      {/* 배경 그라디언트 */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,hsl(var(--primary)/0.15),transparent)]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 text-center">
        {/* 상단 뱃지 */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur">
          <Sparkles className="size-3.5 text-primary" />
          <span>Next.js 16 · React 19 · Tailwind v4</span>
        </div>

        {/* 메인 헤드라인 */}
        <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground md:text-6xl lg:text-7xl">
          더 빠르게 시작하는
          <br />
          <span className="bg-gradient-to-r from-foreground to-foreground/60 bg-clip-text text-transparent">
            모던 웹 개발
          </span>
        </h1>

        {/* 서브텍스트 */}
        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground">
          설정 시간을 줄이고 실제 제품 개발에 집중하세요.
          <br className="hidden sm:block" />
          shadcn/ui · TypeScript · App Router 기반의 프로덕션 레디 스타터킷입니다.
        </p>

        {/* CTA 버튼 그룹 */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button size="lg" asChild className="gap-2">
            <Link href="/register">
              무료로 시작하기
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/dashboard">데모 보기</Link>
          </Button>
        </div>

        {/* 소셜 증명 */}
        <p className="mt-8 text-sm text-muted-foreground">
          설치 즉시 사용 가능 · MIT 라이선스 · 무료
        </p>
      </div>
    </section>
  )
}
