"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { QualificationMarquee } from "@/components/qualification-marquee"
import { BenefitsSection } from "@/components/benefits-section"
import { EligibilitySection } from "@/components/eligibility-section"
import { ApplicationFormInline } from "@/components/application-form-inline"
import { ProcessSection } from "@/components/process-section"
import { Footer } from "@/components/footer"
import { ApplicationFormModal } from "@/components/application-form-modal"

export default function Home() {
  const [isFormOpen, setIsFormOpen] = useState(false)

  const openForm = () => setIsFormOpen(true)
  const closeForm = () => setIsFormOpen(false)

  // Open the modal every 5 seconds while the user is on the website
  useEffect(() => {
    const interval = setInterval(() => {
      openForm()
    }, 20000)
    return () => clearInterval(interval)
  }, [])

  return (
    <main className="min-h-screen">
      <Header onOpenForm={openForm} />
      <HeroSection onOpenForm={openForm} />
      <QualificationMarquee />
      <BenefitsSection />
      <EligibilitySection />
      <ApplicationFormInline />
      <ProcessSection onOpenForm={openForm} />
      <Footer />
      <ApplicationFormModal isOpen={isFormOpen} onClose={closeForm} />
    </main>
  )
}
