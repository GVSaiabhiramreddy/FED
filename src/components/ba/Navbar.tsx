'use client'

import { useState, useEffect, useCallback } from 'react'
import { Menu, X } from 'lucide-react'

interface NavLink {
  label: string
  href: string
}

const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Hotel', href: '#hotel' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Founders', href: '#founders' },
  { label: 'Contact', href: '#contact' },
]

const SCROLL_THRESHOLD = 50

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState<string>('')

  // ── Scroll listener ──────────────────────────────────────────────
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // ── Active section detection ─────────────────────────────────────
  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.replace('#', ''))

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        }
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [])

  // ── Lock body scroll when mobile menu is open ────────────────────
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  // ── Smooth scroll + close mobile menu ────────────────────────────
  const handleNavClick = useCallback(
    (href: string) => {
      const target = document.querySelector(href)
      target?.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    },
    []
  )

  const handleBookingClick = useCallback(() => {
    window.dispatchEvent(new Event('open-booking-modal'))
  }, [])

  // ── Shared link renderer ─────────────────────────────────────────
  const renderLink = (link: NavLink) => {
    const isActive = activeSection === link.href
    return (
      <button
        key={link.href}
        onClick={() => handleNavClick(link.href)}
        className={`
          relative px-1 py-2 text-sm font-medium tracking-wide uppercase
          transition-colors duration-300
          ${
            isActive
              ? 'text-[#D4AF37]'
              : 'text-white/80 hover:text-white'
          }
        `}
      >
        {link.label}
        {/* Active indicator bar */}
        <span
          className={`
            absolute bottom-0 left-1/2 h-[2px] w-4 -translate-x-1/2
            rounded-full bg-[#D4AF37] transition-all duration-300
            ${isActive ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'}
          `}
        />
      </button>
    )
  }

  return (
    <>
      {/* ── Main Navbar ─────────────────────────────────────────── */}
      <header
        className={`
          fixed top-0 left-0 z-50 w-full
          transition-all duration-500 ease-out
          ${
            isScrolled
              ? 'glass-effect border-b border-white/[0.06]'
              : 'bg-transparent'
          }
        `}
      >
        <nav
          className="
            mx-auto flex h-18 max-w-7xl items-center justify-between
            px-5 sm:px-8 lg:px-12
          "
          aria-label="Main navigation"
        >
          {/* ── Logo ──────────────────────────────────────────────── */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('#home')
            }}
            className="flex shrink-0 items-center gap-2.5 group"
          >
            <img
              src="/images/ba-logo.svg"
              alt="BA Hospitality logo"
              width={44}
              height={44}
              className="h-11 w-11 object-contain transition-transform duration-500 group-hover:scale-110 group-hover:drop-shadow-[0_0_12px_rgba(212,175,55,0.5)]"
            />
            <div className="flex flex-col leading-none">
              <span className="font-serif-display text-lg tracking-tight sm:text-xl">
                <span className="text-[#D4AF37]">BA</span>
                <span className="text-white"> Hospitality</span>
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-white/40 mt-0.5 hidden sm:block">
                Elevating Experiences
              </span>
            </div>
          </a>

          {/* ── Desktop Links ─────────────────────────────────────── */}
          <div className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map(renderLink)}
          </div>

          {/* ── Desktop CTA + Mobile Toggle ───────────────────────── */}
          <div className="flex items-center gap-3">
            {/* Book a Table – Desktop */}
            <button
              onClick={handleBookingClick}
              className="
                hidden rounded-full bg-gold-gradient px-6 py-2.5
                text-xs font-semibold uppercase tracking-widest
                text-[#0F0F0F] transition-all duration-300
                hover:shadow-[0_0_24px_rgba(212,175,55,0.45)]
                active:scale-[0.97]
                lg:inline-flex
              "
            >
              Book a Table
            </button>

            {/* Hamburger – Mobile */}
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="
                flex h-10 w-10 items-center justify-center rounded-lg
                text-white/90 transition-colors hover:bg-white/10
                lg:hidden
              "
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      {/* ── Mobile Menu Overlay ──────────────────────────────────── */}
      <div
        className={`
          fixed inset-0 z-[60] bg-[#0F0F0F]/[0.98] backdrop-blur-xl
          transition-all duration-500
          ${
            isMobileMenuOpen
              ? 'pointer-events-auto opacity-100'
              : 'pointer-events-none opacity-0'
          }
        `}
        aria-hidden={!isMobileMenuOpen}
      >
        {/* Logo + Close */}
        <div className="flex items-center justify-between px-5 pt-5">
          <img
            src="/images/ba-logo.svg"
            alt="BA Hospitality"
            className="h-9 w-9 object-contain drop-shadow-[0_0_8px_rgba(212,175,55,0.3)]"
          />
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            className="
              flex h-11 w-11 items-center justify-center rounded-full
              text-white/80 transition-colors hover:bg-white/10 hover:text-white
            "
            aria-label="Close menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Centered Navigation Links */}
        <div className="flex h-[calc(100%-88px)] flex-col items-center justify-center gap-2">
          {NAV_LINKS.map((link, i) => {
            const isActive = activeSection === link.href
            return (
              <button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                className="
                  font-serif-display text-3xl font-light tracking-wide
                  transition-all duration-300
                  sm:text-4xl
                "
                style={{
                  color: isActive ? '#D4AF37' : 'rgba(255,255,255,0.75)',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(16px)',
                  transitionDelay: isMobileMenuOpen ? `${i * 60 + 100}ms` : '0ms',
                }}
              >
                {link.label}
              </button>
            )
          })}

          {/* Mobile CTA */}
          <button
            onClick={handleBookingClick}
            className="
              mt-6 rounded-full bg-gold-gradient px-8 py-3
              text-sm font-semibold uppercase tracking-widest
              text-[#0F0F0F] transition-all duration-300
              hover:shadow-[0_0_24px_rgba(212,175,55,0.45)]
              active:scale-[0.97]
            "
            style={{
              opacity: isMobileMenuOpen ? 1 : 0,
              transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(16px)',
              transitionDelay: isMobileMenuOpen ? `${NAV_LINKS.length * 60 + 100}ms` : '0ms',
            }}
          >
            Book a Table
          </button>
        </div>
      </div>
    </>
  )
}