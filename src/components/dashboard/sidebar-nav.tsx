"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { DASHBOARD_NAV_ITEMS } from "@/lib/constants"

// 사이드바 내비게이션 (Client Component)
// - usePathname으로 현재 경로 기반 활성 상태 표시
export function SidebarNav() {
  const pathname = usePathname()

  return (
    <nav className="flex-1 space-y-0.5 p-2">
      {DASHBOARD_NAV_ITEMS.map((link) => {
        const Icon = link.icon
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
