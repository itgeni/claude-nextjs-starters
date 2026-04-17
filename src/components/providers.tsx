"use client"

import { ThemeProvider } from "next-themes"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"

// 앱 전역 Provider 래퍼
// - ThemeProvider: next-themes 기반 다크/라이트 모드
// - TooltipProvider: shadcn Tooltip 전역 설정
// - Toaster: sonner 기반 토스트 알림
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <TooltipProvider>
        {children}
        <Toaster richColors />
      </TooltipProvider>
    </ThemeProvider>
  )
}
