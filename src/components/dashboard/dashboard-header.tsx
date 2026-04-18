import { ThemeToggle } from "@/components/common/theme-toggle"
import { UserDropdown } from "./user-dropdown"
import { MobileNav } from "./mobile-nav"
import { Separator } from "@/components/ui/separator"

// 대시보드 상단 헤더 (Server Component 래퍼)
// - ThemeToggle / UserDropdown / MobileNav은 Client Component
export function DashboardHeader() {
  return (
    <>
      <header className="flex h-14 items-center justify-between px-6">
        <div className="flex items-center gap-2">
          <MobileNav />
          <h1 className="text-sm font-medium text-muted-foreground">
            관리자 패널
          </h1>
        </div>
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <UserDropdown />
        </div>
      </header>
      <Separator />
    </>
  )
}
