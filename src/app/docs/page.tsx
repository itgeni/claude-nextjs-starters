import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "개발자 문서",
  description: "스타터킷 사용 가이드 및 API 레퍼런스",
}

// 섹션별 앵커 ID
const SECTIONS = [
  { id: "getting-started", label: "빠른 시작" },
  { id: "tech-stack", label: "기술 스택" },
  { id: "project-structure", label: "프로젝트 구조" },
  { id: "components", label: "컴포넌트 가이드" },
  { id: "forms", label: "폼 & 유효성 검사" },
  { id: "architecture", label: "아키텍처 패턴" },
]

type BadgeVariant = "default" | "secondary" | "outline"

// 기술 스택 목록
const TECH_STACK: Array<{ name: string; desc: string; color: BadgeVariant }> = [
  { name: "Next.js 16", desc: "App Router 기반 풀스택 프레임워크", color: "default" },
  { name: "React 19", desc: "서버·클라이언트 컴포넌트 분리", color: "secondary" },
  { name: "TypeScript", desc: "strict 모드, any 타입 금지", color: "outline" },
  { name: "Tailwind CSS v4", desc: "유틸리티 우선 CSS 프레임워크", color: "secondary" },
  { name: "shadcn/ui", desc: "접근성 기반 UI 컴포넌트", color: "outline" },
  { name: "Zustand", desc: "경량 전역 상태 관리", color: "default" },
  { name: "React Hook Form", desc: "성능 최적화 폼 라이브러리", color: "secondary" },
  { name: "Zod", desc: "TypeScript 스키마 유효성 검사", color: "outline" },
]

// 코드 블록 컴포넌트
function CodeBlock({ code, lang = "bash" }: { code: string; lang?: string }) {
  return (
    <div className="relative rounded-lg overflow-hidden">
      <div className="flex items-center justify-between bg-muted/80 px-4 py-2 border-b border-border">
        <span className="text-xs text-muted-foreground font-mono">{lang}</span>
      </div>
      <pre className="bg-muted p-4 overflow-x-auto">
        <code className="text-sm font-mono text-foreground whitespace-pre">{code}</code>
      </pre>
    </div>
  )
}

// 섹션 제목 컴포넌트
function SectionTitle({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2
      id={id}
      className="text-2xl font-bold tracking-tight scroll-mt-24 mb-4 pb-2 border-b border-border"
    >
      {children}
    </h2>
  )
}

// 개발자 문서 페이지 (Server Component)
export default function DocsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* 사이드 네비게이션 */}
            <aside className="hidden lg:block w-56 shrink-0">
              <div className="sticky top-24 space-y-1">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  목차
                </p>
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-sm text-muted-foreground hover:text-foreground transition-colors py-1 px-2 rounded-md hover:bg-muted"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </aside>

            {/* 메인 콘텐츠 */}
            <div className="flex-1 min-w-0 space-y-16">

              {/* Hero */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="secondary">v1.0.0</Badge>
                  <Badge variant="outline">Next.js 16</Badge>
                </div>
                <h1 className="text-4xl font-bold tracking-tight mb-4">개발자 문서</h1>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  스타터킷을 빠르게 이해하고 프로덕션 수준의 애플리케이션을 구축하기 위한
                  완전한 가이드입니다.
                </p>
              </div>

              {/* 빠른 시작 */}
              <section>
                <SectionTitle id="getting-started">빠른 시작</SectionTitle>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>1. 저장소 클론</CardTitle>
                      <CardDescription>프로젝트를 로컬 환경에 복사합니다.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <CodeBlock
                        lang="bash"
                        code={`git clone https://github.com/your-org/starter-kit.git
cd starter-kit`}
                      />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>2. 의존성 설치</CardTitle>
                      <CardDescription>npm 또는 pnpm을 사용하여 패키지를 설치합니다.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <CodeBlock lang="bash" code={`npm install\n# 또는\npnpm install`} />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>3. 환경변수 설정</CardTitle>
                      <CardDescription>
                        <code className="text-xs bg-muted px-1.5 py-0.5 rounded">.env.example</code>을
                        복사하여 <code className="text-xs bg-muted px-1.5 py-0.5 rounded">.env.local</code>을 생성합니다.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <CodeBlock
                        lang="bash"
                        code={`cp .env.example .env.local`}
                      />
                      <CodeBlock
                        lang=".env.local"
                        code={`# 앱 설정
NEXT_PUBLIC_APP_URL=http://localhost:3000

# 데이터베이스 (예시)
DATABASE_URL=postgresql://user:password@localhost:5432/mydb

# 인증 (예시)
NEXTAUTH_SECRET=your-secret-key
NEXTAUTH_URL=http://localhost:3000`}
                      />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>4. 개발 서버 실행</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CodeBlock lang="bash" code={`npm run dev`} />
                      <p className="mt-3 text-sm text-muted-foreground">
                        브라우저에서{" "}
                        <code className="text-xs bg-muted px-1.5 py-0.5 rounded">http://localhost:3000</code>
                        을 열어 확인합니다.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* 기술 스택 */}
              <section>
                <SectionTitle id="tech-stack">기술 스택</SectionTitle>
                <div className="grid sm:grid-cols-2 gap-4">
                  {TECH_STACK.map((tech) => (
                    <Card key={tech.name}>
                      <CardHeader>
                        <div className="flex items-center gap-2">
                          <Badge variant={tech.color}>
                            {tech.name}
                          </Badge>
                        </div>
                        <CardDescription className="mt-1">{tech.desc}</CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>
              </section>

              {/* 프로젝트 구조 */}
              <section>
                <SectionTitle id="project-structure">프로젝트 구조</SectionTitle>
                <Card>
                  <CardContent className="pt-4">
                    <CodeBlock
                      lang="디렉토리 트리"
                      code={`src/
├── app/                   # Next.js App Router
│   ├── (auth)/            # 인증 경로 그룹
│   │   ├── login/
│   │   └── register/
│   ├── (dashboard)/       # 대시보드 경로 그룹
│   │   ├── dashboard/
│   │   ├── users/
│   │   ├── analytics/
│   │   └── settings/
│   ├── docs/              # 개발자 문서
│   ├── layout.tsx         # 루트 레이아웃
│   └── page.tsx           # 마케팅 홈
├── components/
│   ├── auth/              # 인증 폼 컴포넌트
│   ├── common/            # 공통 컴포넌트 (ThemeToggle 등)
│   ├── dashboard/         # 대시보드 전용 컴포넌트
│   ├── layout/            # 레이아웃 컴포넌트 (Header, Footer, Sidebar)
│   ├── marketing/         # 마케팅 섹션 컴포넌트
│   └── ui/                # shadcn/ui 기본 컴포넌트
├── hooks/                 # 커스텀 훅
├── lib/
│   ├── constants.ts       # 앱 상수 (메뉴, 설정값)
│   └── utils.ts           # 유틸리티 함수
└── types/
    └── index.ts           # 공통 타입 정의`}
                    />
                  </CardContent>
                </Card>
              </section>

              {/* 컴포넌트 가이드 */}
              <section>
                <SectionTitle id="components">컴포넌트 가이드</SectionTitle>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Server Component vs Client Component</CardTitle>
                      <CardDescription>
                        기본적으로 모든 컴포넌트는 Server Component입니다.
                        상태 관리, 이벤트 핸들러가 필요한 경우에만 Client Component로 선언합니다.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <CodeBlock
                        lang="tsx"
                        code={`// Server Component (기본값) — 데이터 fetch 및 정적 렌더링
// src/components/dashboard/stats-card.tsx
export function StatsCard({ title, value, change, trend }: StatCard) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold">{value}</p>
      </CardContent>
    </Card>
  )
}

// Client Component — 상태, 이벤트 필요 시
// src/components/dashboard/sidebar-nav.tsx
"use client"

import { usePathname } from "next/navigation"

export function SidebarNav() {
  const pathname = usePathname()
  // ...
}`}
                      />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>shadcn/ui 컴포넌트 추가</CardTitle>
                      <CardDescription>
                        필요한 UI 컴포넌트를 CLI로 추가합니다.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <CodeBlock
                        lang="bash"
                        code={`# 단일 컴포넌트 추가
npx shadcn@latest add button

# 여러 컴포넌트 추가
npx shadcn@latest add card dialog table`}
                      />
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* 폼 & 유효성 검사 */}
              <section>
                <SectionTitle id="forms">폼 & 유효성 검사</SectionTitle>
                <Card>
                  <CardHeader>
                    <CardTitle>React Hook Form + Zod 패턴</CardTitle>
                    <CardDescription>
                      모든 폼은 Zod 스키마로 타입을 정의하고, React Hook Form으로 상태를 관리합니다.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <CodeBlock
                      lang="tsx"
                      code={`"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

// 1. Zod 스키마 정의
const loginSchema = z.object({
  email: z.string().email("올바른 이메일을 입력해주세요"),
  password: z.string().min(8, "비밀번호는 8자 이상이어야 합니다"),
})

type LoginFormValues = z.infer<typeof loginSchema>

// 2. 폼 컴포넌트
export function LoginForm() {
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  function onSubmit(values: LoginFormValues) {
    // TODO: API 호출
    console.log(values)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>이메일</FormLabel>
              <FormControl>
                <Input placeholder="hello@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit">로그인</Button>
      </form>
    </Form>
  )
}`}
                    />
                  </CardContent>
                </Card>
              </section>

              {/* 아키텍처 패턴 */}
              <section>
                <SectionTitle id="architecture">아키텍처 패턴</SectionTitle>
                <div className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>레이어드 아키텍처</CardTitle>
                      <CardDescription>
                        백엔드 로직은 Controller → Service → Repository 계층으로 분리합니다.
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <CodeBlock
                        lang="tsx"
                        code={`// Controller (Route Handler) — HTTP 요청 처리
// src/app/api/users/route.ts
export async function GET(request: Request) {
  const users = await UserService.findAll()
  return Response.json({ data: users })
}

// Service — 비즈니스 로직
// src/lib/services/user.service.ts
export const UserService = {
  async findAll() {
    return UserRepository.findAll()
  },
}

// Repository — 데이터 접근
// src/lib/repositories/user.repository.ts
export const UserRepository = {
  async findAll() {
    // DB 쿼리 (예: Prisma)
    return db.user.findMany()
  },
}`}
                      />
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>API 응답 형식</CardTitle>
                      <CardDescription>모든 API 응답은 일관된 형식을 유지합니다.</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <CodeBlock
                        lang="json"
                        code={`// 성공 응답
{
  "data": { ... },
  "meta": { "total": 100, "page": 1 }
}

// 에러 응답
{
  "error": {
    "code": "UNAUTHORIZED",
    "message": "인증이 필요합니다"
  }
}`}
                      />
                    </CardContent>
                  </Card>
                </div>
              </section>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
