'use client'

import { useEffect, useState, useRef } from 'react'

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const navbarRef = useRef<HTMLElement>(null)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(() => {
        setIsScrolled(window.scrollY > 50)
        ticking = false
      })
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    // estado inicial
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const smoothScrollTo = (targetId: string) => {
    if (targetId === '#inicio' || targetId === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const target = document.querySelector(targetId)
    if (target && navbarRef.current) {
      const navbarHeight = navbarRef.current.offsetHeight
      const targetPosition = (target as HTMLElement).offsetTop - navbarHeight
      window.scrollTo({
        top: Math.max(0, targetPosition),
        behavior: 'smooth'
      })
    }
  }

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault()
      smoothScrollTo(href)
      setIsMobileMenuOpen(false)
    }
  }

  return (
    <>
      <style jsx>{`
        .main-navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 9999;
          padding: 1rem 1.5rem;
          background-color: transparent;
          transition: background-color 200ms ease, box-shadow 200ms ease, backdrop-filter 200ms ease, border-color 200ms ease;
          width: 100%;
          will-change: background-color, box-shadow, backdrop-filter;
          transform: translateZ(0);
        }

        .main-navbar.scrolled {
          background-color: rgba(19, 39, 63, 0.9) !important;
          backdrop-filter: saturate(120%) blur(8px);
          box-shadow: 0 6px 24px rgba(0, 0, 0, 0.25);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .navbar-brand {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          cursor: pointer;
          transition: opacity 0.3s ease;
        }

        .navbar-brand:hover {
          opacity: 0.9;
        }

        .navbar-logo {
          height: 75px;
          width: auto;
          object-fit: contain;
          display: block;
        }

        @media (max-width: 640px) {
          .navbar-logo {
            height: 55px;
          }
        }

        .desktop-menu {
          display: none;
          align-items: center;
          gap: 1.5rem;
        }

        @media (min-width: 768px) {
          .desktop-menu {
            display: flex;
          }
          .mobile-menu-btn {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            pointer-events: none !important;
          }
        }

        .nav-link {
          color: rgba(209, 213, 219, 1);
          text-decoration: none;
          position: relative;
          padding: 0.5rem 0;
          transition: color 0.3s ease;
          font-weight: 500;
        }

        .nav-link:hover {
          color: #e2cc92;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: #e2cc92;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .mobile-menu-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          background: transparent;
          border: none;
          color: white;
          cursor: pointer;
          padding: 0.5rem;
          transition: transform 0.3s ease;
        }

        .mobile-menu-btn:hover {
          transform: scale(1.1);
        }

        .mobile-menu {
          max-width: 1200px;
          margin: 1rem auto 0;
          background-color: rgba(14, 30, 47, 0.95);
          backdrop-filter: blur(10px);
          border-radius: 0.5rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          overflow: hidden;
          animation: slideDown 0.3s ease;
        }

        .mobile-menu.hidden {
          display: none;
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mobile-menu-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          padding: 1.5rem;
        }

        .mobile-nav-link {
          color: rgba(209, 213, 219, 1);
          text-decoration: none;
          padding: 0.75rem 0;
          transition: color 0.3s ease;
          font-weight: 500;
        }

        .mobile-nav-link:hover {
          color: #e2cc92;
        }

        @media (min-width: 768px) {
          .mobile-menu {
            display: none !important;
          }
        }
      `}</style>

      <nav ref={navbarRef} className={`main-navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <a
            href="#inicio"
            className="navbar-brand"
            onClick={(e) => handleLinkClick(e, '#inicio')}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/Logo ADVTáOn-07.png"
              alt="Adv Tá On"
              className="navbar-logo"
              width={240}
              height={75}
              loading="eager"
              decoding="async"
              style={{ height: '75px', width: 'auto' }}
            />
          </a>
          <div className="navbar-menu desktop-menu">
            <a href="#inicio" className="nav-link" onClick={(e) => handleLinkClick(e, '#inicio')}>
              Início
            </a>
            <a href="#sobre" className="nav-link" onClick={(e) => handleLinkClick(e, '#sobre')}>
              Sobre
            </a>
            <a href="#comunidade" className="nav-link" onClick={(e) => handleLinkClick(e, '#comunidade')}>
              Comunidade
            </a>
          </div>
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Menu mobile"
          >
            {isMobileMenuOpen ? (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
        <div className={`mobile-menu ${isMobileMenuOpen ? '' : 'hidden'}`}>
          <div className="mobile-menu-content">
            <a href="#inicio" className="mobile-nav-link" onClick={(e) => handleLinkClick(e, '#inicio')}>
              Início
            </a>
            <a href="#sobre" className="mobile-nav-link" onClick={(e) => handleLinkClick(e, '#sobre')}>
              Sobre
            </a>
            <a href="#comunidade" className="mobile-nav-link" onClick={(e) => handleLinkClick(e, '#comunidade')}>
              Comunidade
            </a>
          </div>
        </div>
      </nav>
    </>
  )
}

