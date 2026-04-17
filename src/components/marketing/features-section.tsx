import {
  Zap,
  Shield,
  Layout,
  Palette,
  Code2,
  Moon,
  Layers,
  Smartphone,
} from "lucide-react"
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Feature } from "@/types"

// 기능 목록 데이터 (Server Component에서 직접 정의)
const features: Feature[] = [
  {
    title: "초고속 빌드",
    description: "Turbopack 기반 Next.js 16으로 빌드 및 HMR 속도 극대화",
    icon: Zap,
  },
  {
    title: "타입 안전성",
    description: "TypeScript strict mode와 완전한 타입 커버리지로 런타임 오류 방지",
    icon: Shield,
  },
  {
    title: "App Router",
    description: "Server Components 우선 설계로 최적의 성능과 스트리밍 지원",
    icon: Layout,
  },
  {
    title: "디자인 시스템",
    description: "shadcn/ui + Tailwind CSS v4로 일관된 UI를 빠르게 구성",
    icon: Palette,
  },
  {
    title: "폼 검증",
    description: "React Hook Form + Zod 통합으로 타입 안전한 폼 처리",
    icon: Code2,
  },
  {
    title: "다크 모드",
    description: "next-themes 기반 플래시 없는 다크/라이트 모드 전환",
    icon: Moon,
  },
  {
    title: "컴포넌트 계층",
    description: "Atomic Design 원칙으로 분리된 재사용 가능한 컴포넌트 구조",
    icon: Layers,
  },
  {
    title: "반응형 디자인",
    description: "모바일 우선 반응형 레이아웃으로 모든 화면 크기에 최적화",
    icon: Smartphone,
  },
]

// Features 섹션 (Server Component) — 기능 카드 그리드
export function FeaturesSection() {
  return (
    <section id="features" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4">
        {/* 섹션 헤더 */}
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
            모든 것이 준비되어 있습니다
          </h2>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            프로덕션 수준의 웹 애플리케이션을 빠르게 구축하기 위한 모든 기반
          </p>
        </div>

        {/* 기능 카드 그리드 */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.title}
                className="group border-border/60 bg-card/50 transition-colors hover:bg-card"
              >
                <CardHeader>
                  <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-primary/10 transition-colors group-hover:bg-primary/15">
                    <Icon className="size-5 text-primary" />
                  </div>
                  <CardTitle className="text-base">{feature.title}</CardTitle>
                  <CardDescription className="text-sm leading-relaxed">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
