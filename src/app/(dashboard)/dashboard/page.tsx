import type { Metadata } from "next"
import { StatsCard } from "@/components/dashboard/stats-card"
import { ActivityList } from "@/components/dashboard/activity-list"
import type { StatCard } from "@/types"

export const metadata: Metadata = {
  title: "대시보드",
  description: "서비스 현황을 한눈에 확인하세요",
}

// 통계 카드 데이터 (실제 서비스에서는 DB/API에서 fetch)
const stats: StatCard[] = [
  {
    title: "총 사용자",
    value: "1,234",
    change: "+12%",
    trend: "up",
  },
  {
    title: "이번 달 매출",
    value: "₩5.2M",
    change: "+8.3%",
    trend: "up",
  },
  {
    title: "활성 세션",
    value: "89",
    change: "-3%",
    trend: "down",
  },
  {
    title: "전환율",
    value: "3.24%",
    change: "0%",
    trend: "neutral",
  },
]

// 대시보드 메인 페이지 (Server Component)
// - 통계 카드 4개 그리드 + 최근 활동 목록
export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">대시보드</h2>
        <p className="text-muted-foreground">
          서비스 현황을 한눈에 확인하세요.
        </p>
      </div>

      {/* 통계 카드 그리드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <StatsCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* 최근 활동 */}
      <ActivityList />
    </div>
  )
}
