# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## 기술 스택

- **Next.js 16.2.4** + **React 19.2.4** — App Router 전용 (Pages Router 사용 금지)
- **Tailwind CSS v4** — `@import "tailwindcss"` 방식 (v3의 `@tailwind` 지시어 사용 금지)
- **TypeScript strict 모드** — `any` 타입 사용 금지
- **Zod v4** — `import { z } from "zod"`
- 경로 alias: `@/` → `src/` (예: `import { cn } from "@/lib/utils"`)

## 명령어

```bash
npm run dev      # 개발 서버 (포트 3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 검사
npx tsc --noEmit # TypeScript 타입 검사 (lint와 별개로 실행)
```

## 아키텍처

### 라우트 그룹 및 레이아웃 계층

```
src/app/
├── layout.tsx              # 루트: Geist 폰트 + Providers 주입
├── loading.tsx             # 전역 로딩 (Skeleton 기반)
├── not-found.tsx           # 전역 404
├── error.tsx               # 전역 에러 바운더리 (반드시 "use client")
├── page.tsx                # 마케팅 홈
├── (auth)/layout.tsx       # 인증 전용 레이아웃 (헤더 없음, 중앙 정렬)
│   ├── login/
│   └── register/
├── (dashboard)/layout.tsx  # Sidebar + DashboardHeader 고정 레이아웃
│   └── dashboard/
│       ├── analytics/
│       ├── users/
│       └── settings/
└── docs/
```

`(auth)`, `(dashboard)`는 URL에 영향을 주지 않는 레이아웃 그룹이다.

**특수 파일 규칙:**
- `error.tsx`는 Next.js App Router 규칙상 반드시 `"use client"` 필요
- `loading.tsx`, `not-found.tsx`는 Server Component로 작성

### 컴포넌트 구조

- `components/ui/` — shadcn/ui 기반 원자 컴포넌트. **직접 수정하지 않는다.**
- `components/layout/` — 마케팅 페이지 Header(HeaderNav 포함), Footer
- `components/dashboard/` — 대시보드 전용 Sidebar, DashboardHeader, 위젯
- `components/auth/` — 로그인·회원가입 폼 (react-hook-form + Zod)
- `components/marketing/` — 홈 페이지 Hero, Features, CTA 섹션
- `components/common/` — 범용 공유 컴포넌트 (ThemeToggle 등)
- `components/providers.tsx` — 클라이언트 전용 Provider 래퍼 (서버 컴포넌트 오염 방지)

### 공유 데이터

- `src/lib/constants.ts` — `APP_CONFIG`, `MARKETING_NAV_LINKS`, `DASHBOARD_NAV_ITEMS` (컴포넌트에서 하드코딩 금지)
- `src/types/index.ts` — 공유 TypeScript 타입 정의 (`NavLink`, `StatCard`, `ActivityItem` 등)
- `src/lib/utils.ts` — `cn()` 유틸리티 (clsx + tailwind-merge)
- `src/hooks/use-mobile.ts` — `useSyncExternalStore` 기반 반응형 감지

### 주요 패턴

- **Server Component 기본**: `"use client"`는 인터랙션·훅이 필요한 최소 범위에만 추가
- **metadata**: 각 페이지에서 `export const metadata: Metadata = { title, description }` 로 선언
- **폼**: react-hook-form + Zod 스키마 조합, `z.infer<typeof schema>`로 타입 추론
- **테마**: `next-themes` — `<html suppressHydrationWarning>` 필수 (hydration 불일치 억제)
- **토스트**: `sonner` — `toast.success()` / `toast.error()` 사용
- **아이콘**: `lucide-react` 단독 사용
- **Providers 순서**: `ThemeProvider` → `TooltipProvider` → `children` + `<Toaster />`
- **폰트**: `next/font/google`의 Geist Sans(`--font-geist-sans`) + Geist Mono(`--font-geist-mono`)
