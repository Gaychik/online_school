"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FormModal } from "@/components/form-modal"
import { HeroSection } from "@/components/sections/hero-section"
import { ForWhoSection } from "@/components/sections/for-who-section"
import { HowItWorksSection } from "@/components/sections/how-it-works-section"
import { AuthorSection } from "@/components/sections/author-section"
import { ProgramSection } from "@/components/sections/program-section"
import { CuratorSection } from "@/components/sections/curator-section"
import { ReviewsSection } from "@/components/sections/reviews-section"
import { PricingSection } from "@/components/sections/pricing-section"
import { ConsultationSection } from "@/components/sections/consultation-section"
import { FAQSection } from "@/components/sections/faq-section"
import { LicenseSection } from "@/components/sections/license-section"
import { FreeLessonSection } from "@/components/sections/free-lesson-section"

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false)
  
  const openForm = () => setIsFormOpen(true)
  const closeForm = () => setIsFormOpen(false)
  
  return (
    <>
      <Header onOpenForm={openForm} />
      
      <main className="min-h-screen pt-16 sm:pt-20">
        <HeroSection onOpenForm={openForm} />
        <ForWhoSection />
        <HowItWorksSection />
        <AuthorSection onOpenForm={openForm} />
        <ProgramSection />
        <CuratorSection />
        <ReviewsSection />
        <PricingSection onOpenForm={openForm} />
        <ConsultationSection onOpenForm={openForm} />
        <FAQSection />
        <LicenseSection />
        <FreeLessonSection />
      </main>
      
      <Footer onOpenForm={openForm} />
      
      <FormModal isOpen={isFormOpen} onClose={closeForm} />
    </>
  )
}
