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
  title: "사용자 관리",
  description: "등록된 사용자 목록을 확인하고 관리합니다",
}

interface User {
  id: string
  name: string
  email: string
  role: "관리자" | "에디터" | "사용자"
  joinedAt: string
  status: "활성" | "비활성"
}

// 샘플 사용자 데이터 (실제 서비스에서는 DB/API에서 fetch)
const users: User[] = [
  { id: "1", name: "김철수", email: "kim@example.com", role: "관리자", joinedAt: "2024-01-15", status: "활성" },
  { id: "2", name: "이영희", email: "lee@example.com", role: "사용자", joinedAt: "2024-02-03", status: "활성" },
  { id: "3", name: "박지민", email: "park@example.com", role: "사용자", joinedAt: "2024-03-20", status: "비활성" },
  { id: "4", name: "최민준", email: "choi@example.com", role: "에디터", joinedAt: "2024-04-08", status: "활성" },
  { id: "5", name: "정수아", email: "jung@example.com", role: "사용자", joinedAt: "2024-05-17", status: "활성" },
]

const roleVariant: Record<User["role"], "default" | "secondary" | "outline"> = {
  관리자: "default",
  에디터: "secondary",
  사용자: "outline",
}

// 사용자 관리 페이지 (Server Component)
export default function UsersPage() {
  const activeCount = users.filter((u) => u.status === "활성").length

  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">사용자 관리</h2>
        <p className="text-muted-foreground">
          등록된 사용자 목록을 확인하고 권한을 관리하세요.
        </p>
      </div>

      {/* 요약 카드 */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader>
            <CardDescription>전체 사용자</CardDescription>
            <CardTitle className="text-3xl">{users.length}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>활성 사용자</CardDescription>
            <CardTitle className="text-3xl">{activeCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>비활성 사용자</CardDescription>
            <CardTitle className="text-3xl">{users.length - activeCount}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* 사용자 목록 테이블 */}
      <Card>
        <CardHeader>
          <CardTitle>사용자 목록</CardTitle>
          <CardDescription>가입된 모든 사용자의 정보입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-muted-foreground">
                  <th scope="col" className="text-left py-3 pr-4 font-medium">이름</th>
                  <th scope="col" className="text-left py-3 pr-4 font-medium">이메일</th>
                  <th scope="col" className="text-left py-3 pr-4 font-medium">역할</th>
                  <th scope="col" className="text-left py-3 pr-4 font-medium">가입일</th>
                  <th scope="col" className="text-left py-3 font-medium">상태</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-muted/50 transition-colors">
                    <td className="py-3 pr-4 font-medium">{user.name}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{user.email}</td>
                    <td className="py-3 pr-4">
                      <Badge variant={roleVariant[user.role]}>
                        {user.role}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4 text-muted-foreground">{user.joinedAt}</td>
                    <td className="py-3">
                      <Badge
                        variant={user.status === "활성" ? "default" : "secondary"}
                      >
                        {user.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
