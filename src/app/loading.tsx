import { Skeleton } from "@/components/ui/skeleton"

// 전역 로딩 상태 — 페이지 전환 시 자동 표시
export default function Loading() {
  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      {/* 헤더 영역 스켈레톤 */}
      <div className="flex items-center gap-4">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-8 w-24" />
      </div>
      {/* 콘텐츠 영역 스켈레톤 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-28 rounded-xl" />
        ))}
      </div>
      <Skeleton className="h-64 rounded-xl" />
    </div>
  )
}
