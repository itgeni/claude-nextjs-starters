import type { Metadata } from "next"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export const metadata: Metadata = {
  title: "분석",
  description: "서비스 이용 현황 및 주요 지표를 확인합니다",
}

interface Metric {
  label: string
  value: string
  change: string
  trend: "up" | "down"
}

// 샘플 트래픽 데이터 (실제 서비스에서는 DB/API에서 fetch)
const trafficData = [
  { page: "/", views: 4_823, uniqueVisitors: 3_102, bounceRate: "38%" },
  { page: "/dashboard", views: 1_945, uniqueVisitors: 1_230, bounceRate: "12%" },
  { page: "/login", views: 1_541, uniqueVisitors: 1_480, bounceRate: "55%" },
  { page: "/register", views: 892, uniqueVisitors: 870, bounceRate: "42%" },
  { page: "/docs", views: 763, uniqueVisitors: 621, bounceRate: "29%" },
]

// 주요 지표
const metrics: Metric[] = [
  { label: "이번 주 방문자", value: "8,241", change: "+14.2%", trend: "up" },
  { label: "평균 세션 시간", value: "4m 32s", change: "+0.8%", trend: "up" },
  { label: "이탈률", value: "37.4%", change: "-2.1%", trend: "down" },
  { label: "신규 가입 (이번 달)", value: "128명", change: "+22%", trend: "up" },
]

// 분석 페이지 (Server Component)
export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">분석</h2>
        <p className="text-muted-foreground">
          서비스 이용 현황 및 주요 지표를 확인하세요.
        </p>
      </div>

      {/* 주요 지표 카드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <CardHeader>
              <CardDescription>{metric.label}</CardDescription>
              <CardTitle className="text-3xl">{metric.value}</CardTitle>
            </CardHeader>
            <CardContent>
              <Badge
                variant={metric.trend === "up" ? "default" : "secondary"}
              >
                {metric.change}
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 페이지별 트래픽 */}
      <Card>
        <CardHeader>
          <CardTitle>페이지별 트래픽</CardTitle>
          <CardDescription>최근 30일 기준 각 페이지의 방문 현황입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th scope="col" className="text-left py-3 pr-4 font-medium">페이지</th>
                  <th scope="col" className="text-right py-3 pr-4 font-medium">페이지뷰</th>
                  <th scope="col" className="text-right py-3 pr-4 font-medium">순 방문자</th>
                  <th scope="col" className="text-right py-3 font-medium">이탈률</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {trafficData.map((row) => (
                  <tr key={row.page} className="hover:bg-muted/50 transition-colors">
                    <td className="py-3 pr-4 font-mono text-xs text-muted-foreground">
                      {row.page}
                    </td>
                    <td className="py-3 pr-4 text-right font-medium">
                      {row.views.toLocaleString()}
                    </td>
                    <td className="py-3 pr-4 text-right text-muted-foreground">
                      {row.uniqueVisitors.toLocaleString()}
                    </td>
                    <td className="py-3 text-right text-muted-foreground">
                      {row.bounceRate}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* 유입 채널 */}
      <Card>
        <CardHeader>
          <CardTitle>유입 채널</CardTitle>
          <CardDescription>방문자가 어디서 유입되었는지 확인합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { channel: "직접 접속", percent: 42, count: "3,461" },
              { channel: "검색 엔진", percent: 31, count: "2,555" },
              { channel: "소셜 미디어", percent: 18, count: "1,483" },
              { channel: "외부 링크", percent: 9, count: "742" },
            ].map((item) => (
              <div key={item.channel} className="flex items-center gap-3">
                <span className="w-24 text-sm text-muted-foreground shrink-0">
                  {item.channel}
                </span>
                <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full [width:var(--bar-w)]"
                    style={{ "--bar-w": `${item.percent}%` } as React.CSSProperties}
                  />
                </div>
                <span className="w-12 text-right text-sm font-medium shrink-0">
                  {item.percent}%
                </span>
                <span className="w-16 text-right text-sm text-muted-foreground shrink-0">
                  {item.count}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
