"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  Users,
  BarChart3,
  Settings,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { NavLink } from "@/types"

// 사이드바 내비게이션 링크 목록
// 아이콘은 lucide-react 컴포넌트이므로 컴포넌트에서 직접 정의
const navLinks: NavLink[] = [
  { label: "대시보드", href: "/dashboard", icon: LayoutDashboard },
  { label: "사용자", href: "/dashboard/users", icon: Users },
  { label: "분석", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "설정", href: "/dashboard/settings", icon: Settings },
]

// 사이드바 내비게이션 (Client Component)
// - usePathname으로 현재 경로 기반 활성 상태 표시
export function SidebarNav() {
  const pathname = usePathname()

  return (
    <nav className="flex-1 space-y-0.5 p-2">
      {navLinks.map((link) => {
        const Icon = link.icon!
        // 정확한 경로 일치 또는 하위 경로 활성화
        const isActive =
          pathname === link.href ||
          (link.href !== "/dashboard" && pathname.startsWith(link.href))

        return (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              isActive
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
            )}
          >
            <Icon className="size-4 shrink-0" />
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}
