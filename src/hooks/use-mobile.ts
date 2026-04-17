"use client"

import { useState, useEffect } from "react"

// 모바일 뷰포트(768px 이하) 여부를 반환하는 훅
export function useMobile(): boolean {
  // SSR 안전: 서버에서는 false 반환
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 767px)")

    // 초기값 설정
    setIsMobile(mediaQuery.matches)

    // 뷰포트 변경 감지
    const handler = (event: MediaQueryListEvent) => {
      setIsMobile(event.matches)
    }

    mediaQuery.addEventListener("change", handler)
    return () => mediaQuery.removeEventListener("change", handler)
  }, [])

  return isMobile
}
