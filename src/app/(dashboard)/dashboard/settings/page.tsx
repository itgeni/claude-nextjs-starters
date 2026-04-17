import type { Metadata } from "next"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export const metadata: Metadata = {
  title: "설정",
  description: "프로필 및 계정 설정을 관리합니다",
}

// 설정 페이지 (Server Component)
// 실제 서비스에서는 세션에서 사용자 정보를 가져옵니다
export default function SettingsPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 제목 */}
      <div>
        <h2 className="text-2xl font-bold tracking-tight">설정</h2>
        <p className="text-muted-foreground">
          계정 정보와 서비스 환경설정을 관리하세요.
        </p>
      </div>

      {/* 프로필 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>프로필 정보</CardTitle>
          <CardDescription>공개 프로필에 표시되는 정보입니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 max-w-md">
            <div className="space-y-1">
              <label className="text-sm font-medium">이름</label>
              <div className="flex h-9 w-full rounded-md border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                홍길동
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">이메일</label>
              <div className="flex h-9 w-full rounded-md border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                hong@example.com
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium">역할</label>
              <div className="flex h-9 w-full rounded-md border border-border bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                관리자
              </div>
            </div>
            <p className="text-xs text-muted-foreground">
              * 정보 수정은 관리자에게 문의하세요.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* 알림 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>알림 설정</CardTitle>
          <CardDescription>이메일 및 서비스 알림 수신 여부를 설정합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { label: "신규 가입 알림", desc: "새 사용자가 가입하면 이메일로 알립니다", enabled: true },
              { label: "주간 리포트", desc: "매주 월요일 서비스 현황 요약을 발송합니다", enabled: true },
              { label: "보안 경고", desc: "비정상적인 접근 시도를 즉시 알립니다", enabled: true },
              { label: "마케팅 수신", desc: "업데이트 및 프로모션 소식을 발송합니다", enabled: false },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-start justify-between py-3 border-b border-border last:border-0"
              >
                <div className="space-y-0.5">
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <div
                  className={`mt-0.5 w-9 h-5 rounded-full flex items-center shrink-0 ${
                    item.enabled ? "bg-primary justify-end" : "bg-muted justify-start"
                  }`}
                >
                  <div className="w-4 h-4 rounded-full bg-white mx-0.5 shadow-sm" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* 보안 설정 */}
      <Card>
        <CardHeader>
          <CardTitle>보안</CardTitle>
          <CardDescription>계정 보안 설정을 확인합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="text-sm font-medium">비밀번호</p>
                <p className="text-xs text-muted-foreground">마지막 변경: 30일 전</p>
              </div>
              <span className="text-xs text-muted-foreground">••••••••</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <div>
                <p className="text-sm font-medium">2단계 인증</p>
                <p className="text-xs text-muted-foreground">계정 보안을 강화합니다</p>
              </div>
              <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                미설정
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium">활성 세션</p>
                <p className="text-xs text-muted-foreground">현재 로그인된 기기 수</p>
              </div>
              <span className="text-sm font-medium">1개</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
