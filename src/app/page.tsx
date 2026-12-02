import Footer from "@/components/footer"
import Navbar from "@/components/navbar"
import RevealObserver from "@/components/reveal-observer"
import CertificationsSection from "@/components/sections/certifications-section"
import ContactSection from "@/components/sections/contact-section"
import ExperienceSection from "@/components/sections/experience-section"
import HeroSection from "@/components/sections/hero-section"
import SignalSection from "@/components/sections/signal-section"
import SkillsSection from "@/components/sections/skills-section"
import TestimonialsSection from "@/components/sections/testimonials-section"
import WorkSection from "@/components/sections/work-section"

export default function HomePage() {
  return (
    <main>
      <RevealObserver />
      <Navbar />
      <HeroSection />
      <WorkSection />
      <SkillsSection />
      <CertificationsSection />
      <ExperienceSection />
      <TestimonialsSection />
      <SignalSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
