import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
} from "lucide-react"
import type { DashboardNavLink } from "@/types"

// 앱 메타 정보
export const APP_CONFIG = {
  name: "스타터킷",
  description: "Next.js 16 모던 웹 스타터킷 — 빠른 프로덕션 시작을 위한 기반",
  url: "https://example.com",
  version: "1.0.0",
} as const

// 마케팅 헤더 내비게이션 링크
export const MARKETING_NAV_LINKS = [
  { label: "기능", href: "#features" },
  { label: "문서", href: "/docs" },
] as const

// 대시보드 사이드바 내비게이션 링크
export const DASHBOARD_NAV_ITEMS: DashboardNavLink[] = [
  { label: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { label: "사용자", href: "/dashboard/users", icon: Users },
  { label: "분석", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "설정", href: "/dashboard/settings", icon: Settings },
]
