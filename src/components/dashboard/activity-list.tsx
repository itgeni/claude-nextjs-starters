import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { ActivityItem } from "@/types"

// 활동 목록 데이터 (실제 서비스에서는 DB/API에서 fetch)
const activities: ActivityItem[] = [
  {
    id: "1",
    description: "새 사용자 김철수가 가입했습니다",
    timestamp: "방금 전",
    type: "create",
  },
  {
    id: "2",
    description: "프로젝트 설정이 업데이트되었습니다",
    timestamp: "5분 전",
    type: "update",
  },
  {
    id: "3",
    description: "관리자 이영희가 로그인했습니다",
    timestamp: "12분 전",
    type: "login",
  },
  {
    id: "4",
    description: "보고서 데이터가 삭제되었습니다",
    timestamp: "1시간 전",
    type: "delete",
  },
  {
    id: "5",
    description: "새 API 키가 생성되었습니다",
    timestamp: "2시간 전",
    type: "create",
  },
]

// 활동 타입별 뱃지 스타일
const activityBadgeConfig: Record<
  ActivityItem["type"],
  { label: string; className: string }
> = {
  create: {
    label: "생성",
    className: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  },
  update: {
    label: "수정",
    className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  },
  delete: {
    label: "삭제",
    className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400",
  },
  login: {
    label: "로그인",
    className: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  },
}

// 최근 활동 목록 (Server Component)
export function ActivityList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">최근 활동</CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-4">
          {activities.map((item) => {
            const config = activityBadgeConfig[item.type]
            return (
              <li
                key={item.id}
                className="flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Badge
                    variant="secondary"
                    className={cn("shrink-0 text-xs", config.className)}
                  >
                    {config.label}
                  </Badge>
                  <p className="truncate text-sm text-foreground">
                    {item.description}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-muted-foreground">
                  {item.timestamp}
                </span>
              </li>
            )
          })}
        </ul>
      </CardContent>
    </Card>
  )
}
