"use client"

import { useSyncExternalStore } from "react"

const MOBILE_QUERY = "(max-width: 767px)"

// 모바일 뷰포트(768px 이하) 여부를 반환하는 훅
export function useMobile(): boolean {
  return useSyncExternalStore(
    (callback) => {
      const mq = window.matchMedia(MOBILE_QUERY)
      mq.addEventListener("change", callback)
      return () => mq.removeEventListener("change", callback)
    },
    () => window.matchMedia(MOBILE_QUERY).matches,
    // SSR 안전: 서버에서는 false 반환
    () => false
  )
}
