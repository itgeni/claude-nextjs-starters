"use client"

import { useState } from "react"
import { Switch } from "@/components/ui/switch"

interface NotificationItem {
  label: string
  desc: string
  enabled: boolean
}

const DEFAULT_ITEMS: NotificationItem[] = [
  { label: "신규 가입 알림", desc: "새 사용자가 가입하면 이메일로 알립니다", enabled: true },
  { label: "주간 리포트", desc: "매주 월요일 서비스 현황 요약을 발송합니다", enabled: true },
  { label: "보안 경고", desc: "비정상적인 접근 시도를 즉시 알립니다", enabled: true },
  { label: "마케팅 수신", desc: "업데이트 및 프로모션 소식을 발송합니다", enabled: false },
]

export function NotificationSettings() {
  const [items, setItems] = useState<NotificationItem[]>(DEFAULT_ITEMS)

  function toggle(index: number) {
    setItems((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, enabled: !item.enabled } : item
      )
    )
  }

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <div
          key={item.label}
          className="flex items-start justify-between py-3 border-b border-border last:border-0"
        >
          <div className="space-y-0.5">
            <p className="text-sm font-medium">{item.label}</p>
            <p className="text-xs text-muted-foreground">{item.desc}</p>
          </div>
          <Switch
            checked={item.enabled}
            onCheckedChange={() => toggle(index)}
            aria-label={item.label}
            className="mt-0.5 shrink-0"
          />
        </div>
      ))}
    </div>
  )
}
