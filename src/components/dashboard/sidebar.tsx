import Link from "next/link"
import { SidebarNav } from "./sidebar-nav"
import { Separator } from "@/components/ui/separator"
import { APP_CONFIG } from "@/lib/constants"

// 대시보드 사이드바 (Server Component 래퍼)
// - 로고: 정적 렌더링 (Server)
// - 내비게이션: Client Component (SidebarNav)로 위임
export function Sidebar() {
  return (
    <aside className="hidden w-60 flex-col border-r border-border bg-sidebar md:flex">
      {/* 로고 영역 */}
      <div className="flex h-14 items-center px-4">
        <Link
          href="/"
          className="flex items-center gap-2 font-semibold text-sidebar-foreground"
        >
          <div className="flex size-7 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground text-xs font-bold">
            S
          </div>
          <span className="text-base font-bold">{APP_CONFIG.name}</span>
        </Link>
      </div>

      <Separator className="bg-sidebar-border" />

      {/* 내비게이션 */}
      <SidebarNav />

      <Separator className="bg-sidebar-border" />

      {/* 하단 버전 정보 */}
      <div className="p-4">
        <p className="text-xs text-sidebar-foreground/50">v{APP_CONFIG.version}</p>
      </div>
    </aside>
  )
}
