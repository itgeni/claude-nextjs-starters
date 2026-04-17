import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { StatCard } from "@/types"

// 통계 카드 컴포넌트 (Server Component)
// - 제목, 수치, 변화율, 트렌드 방향을 표시
export function StatsCard({ title, value, change, trend }: StatCard) {
  const TrendIcon =
    trend === "up"
      ? TrendingUp
      : trend === "down"
        ? TrendingDown
        : Minus

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Badge
          variant="secondary"
          className={cn(
            "gap-1 text-xs",
            trend === "up" &&
              "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
            trend === "down" &&
              "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
          )}
        >
          <TrendIcon className="size-3" />
          {change}
        </Badge>
      </CardHeader>
      <CardContent>
        <p className="text-2xl font-bold tracking-tight">{value}</p>
      </CardContent>
    </Card>
  )
}
