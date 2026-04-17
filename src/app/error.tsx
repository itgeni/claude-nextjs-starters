"use client"

import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { AlertCircle } from "lucide-react"

// 전역 에러 바운더리 — 렌더링 중 예외 발생 시 표시
// Next.js App Router에서 error.tsx는 반드시 Client Component
export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    // 에러 로깅 (실제 서비스에서는 Sentry 등 연동)
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-6 px-4 text-center">
      <div className="flex size-20 items-center justify-center rounded-full bg-destructive/10">
        <AlertCircle className="size-10 text-destructive" />
      </div>
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">오류가 발생했습니다</h1>
        <p className="max-w-sm text-muted-foreground">
          예상치 못한 오류가 발생했습니다. 잠시 후 다시 시도해주세요.
        </p>
        {error.digest && (
          <p className="text-xs text-muted-foreground">
            오류 코드: {error.digest}
          </p>
        )}
      </div>
      <Button onClick={reset}>다시 시도</Button>
    </div>
  )
}
