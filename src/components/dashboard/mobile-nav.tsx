"use client"

import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { SidebarNav } from "./sidebar-nav"
import { APP_CONFIG } from "@/lib/constants"

// 모바일 전용 햄버거 메뉴 (md 미만 화면에서 표시)
export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label="메뉴 열기"
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-60 p-0 bg-sidebar">
        <SheetHeader className="flex h-14 items-center justify-start px-4 border-b border-sidebar-border">
          <SheetTitle className="text-base font-bold text-sidebar-foreground">
            {APP_CONFIG.name}
          </SheetTitle>
        </SheetHeader>
        <SidebarNav />
      </SheetContent>
    </Sheet>
  )
}
