import type { LucideIcon } from "lucide-react"

// 내비게이션 링크 타입
export interface NavLink {
  label: string
  href: string
  icon?: LucideIcon
}

// 대시보드 전용 내비게이션 링크 타입 (icon 필수)
export interface DashboardNavLink {
  label: string
  href: string
  icon: LucideIcon
}

// 통계 카드 데이터 타입
export interface StatCard {
  title: string
  value: string
  change: string
  trend: "up" | "down" | "neutral"
}

// 활동 로그 아이템 타입
export interface ActivityItem {
  id: string
  description: string
  timestamp: string
  type: "create" | "update" | "delete" | "login"
}

// 랜딩 기능 카드 타입
export interface Feature {
  title: string
  description: string
  icon: LucideIcon
}

// 테마 타입
export type Theme = "light" | "dark" | "system"
