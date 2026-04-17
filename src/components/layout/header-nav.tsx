"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/common/theme-toggle"
import { MARKETING_NAV_LINKS, APP_CONFIG } from "@/lib/constants"
import { cn } from "@/lib/utils"

// 마케팅 헤더 내비게이션
// - 데스크톱: 가로 링크 목록 + 버튼
// - 모바일: Sheet 슬라이드 메뉴
export function HeaderNav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-1 items-center justify-between">
      {/* 데스크톱 내비게이션 */}
      <nav className="hidden md:flex items-center gap-6">
        {MARKETING_NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "text-sm font-medium transition-colors hover:text-foreground",
              pathname === link.href
                ? "text-foreground"
                : "text-muted-foreground"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>

      {/* 우측 액션 영역 */}
      <div className="flex items-center gap-2 ml-auto">
        <ThemeToggle />

        {/* 데스크톱 CTA 버튼 */}
        <Button
          variant="ghost"
          size="sm"
          asChild
          className="hidden md:inline-flex"
        >
          <Link href="/login">로그인</Link>
        </Button>
        <Button size="sm" asChild className="hidden md:inline-flex">
          <Link href="/register">시작하기</Link>
        </Button>

        {/* 모바일 햄버거 메뉴 */}
        <Sheet open={open} onOpenChange={setOpen}>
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
          <SheetContent side="right" className="w-72">
            <SheetHeader>
              <SheetTitle>{APP_CONFIG.name}</SheetTitle>
            </SheetHeader>
            <nav className="mt-6 flex flex-col gap-1">
              {MARKETING_NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-accent hover:text-accent-foreground text-muted-foreground"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-6 flex flex-col gap-2 px-3">
              <Button variant="outline" asChild onClick={() => setOpen(false)}>
                <Link href="/login">로그인</Link>
              </Button>
              <Button asChild onClick={() => setOpen(false)}>
                <Link href="/register">시작하기</Link>
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  )
}
