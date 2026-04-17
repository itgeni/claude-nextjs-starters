import type { Metadata } from "next"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { HeroSection } from "@/components/marketing/hero-section"
import { FeaturesSection } from "@/components/marketing/features-section"
import { CtaSection } from "@/components/marketing/cta-section"

export const metadata: Metadata = {
  title: "홈",
  description: "Next.js 16 모던 웹 스타터킷 — 빠른 프로덕션 시작을 위한 기반",
}

// 랜딩(마케팅) 홈 페이지
// Header / Footer는 (auth), (dashboard) 레이아웃과 공유하지 않으므로
// 이 페이지에서 직접 포함
export default function HomePage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <HeroSection />
        <FeaturesSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  )
}
