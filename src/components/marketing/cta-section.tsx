import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

// CTA(Call-to-Action) 섹션 (Server Component)
// — 랜딩 페이지 하단 전환 유도
export function CtaSection() {
  return (
    <section className="border-t border-border/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 text-center">
        {/* 헤드라인 */}
        <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
          지금 바로 시작하세요
        </h2>
        <p className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground">
          설정 시간을 줄이고 실제 제품 개발에 집중하세요.
          <br className="hidden sm:block" />
          단 몇 분 안에 프로덕션 레디 환경을 구성할 수 있습니다.
        </p>

        {/* 버튼 그룹 */}
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button size="lg" asChild className="gap-2">
            <Link href="/register">
              무료로 시작하기
              <ArrowRight className="size-4" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/login">로그인</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
