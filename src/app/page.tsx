'use client'

import { useEffect } from 'react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import HeroSection from '@/components/sections/HeroSection'
import AboutSection from '@/components/sections/AboutSection'
import PillarsSection from '@/components/sections/PillarsSection'
import CommunitySection from '@/components/sections/CommunitySection'
import ContentSection from '@/components/sections/ContentSection'
import WhySection from '@/components/sections/WhySection'
import CTASection from '@/components/sections/CTASection'

export default function Home() {
  useEffect(() => {
    // Forçar título correto em runtime
    document.title = 'ADVTÁON – Ecossistema de crescimento real para advogados'

    // Smooth scroll for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const anchor = target.closest('a[href^="#"]')
      if (anchor && anchor.getAttribute('href')?.startsWith('#')) {
        const href = anchor.getAttribute('href')
        if (href && href !== '#') {
          const targetElement = document.querySelector(href)
          if (targetElement) {
            e.preventDefault()
            const targetPosition = (targetElement as HTMLElement).offsetTop - 100
            window.scrollTo({
              top: Math.max(0, targetPosition),
              behavior: 'smooth'
            })
          }
        }
      }
    }

    document.addEventListener('click', handleAnchorClick)

    // Intersection Observer for animations
    const observerOptions = {
      threshold: 0.1
    }

    const animationObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fadeIn')
        }
      })
    }, observerOptions)

    const sections = document.querySelectorAll('section')
    sections.forEach(section => {
      animationObserver.observe(section)
    })

    return () => {
      document.removeEventListener('click', handleAnchorClick)
      animationObserver.disconnect()
    }
  }, [])

  return (
    <main>
      <Navbar />
      <HeroSection />
      <AboutSection />
      <PillarsSection />
      <CommunitySection />
      <ContentSection />
      <WhySection />
      <CTASection />
      <Footer />
    </main>
  )
}

