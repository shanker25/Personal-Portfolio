import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { portfolioData } from '../data/portfolioData'

/**
 * Sticky top navigation bar with active-section tracking and mobile drawer.
 */
export default function Navbar() {
  const { personal, navigation } = portfolioData
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.href.replace('#', ''))
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      {
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [navigation])

  const handleLinkClick = (href) => {
    setActiveSection(href)
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/85 backdrop-blur-md">
      <nav
        className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6 lg:px-8"
        aria-label="Primary Navigation"
      >
        {/* Monogram & Brand */}
        <a
          href="#home"
          onClick={() => handleLinkClick('#home')}
          className="group flex items-center gap-3 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-400/30 bg-zinc-900 font-mono text-sm font-semibold text-sky-400 transition-colors group-hover:border-sky-400/60 group-hover:bg-zinc-800">
            {personal.initials}
          </span>
          <span className="text-sm font-semibold tracking-tight text-zinc-100 transition-colors group-hover:text-white sm:text-base">
            {personal.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {navigation.map((item) => {
            const isActive = activeSection === item.href
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => handleLinkClick(item.href)}
                  className={`rounded-md px-3 py-1.5 text-sm transition-colors ${
                    isActive
                      ? 'bg-zinc-900 font-medium text-sky-400'
                      : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 bg-zinc-900 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white md:hidden"
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-zinc-800/80 bg-zinc-950/95 px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navigation.map((item) => {
              const isActive = activeSection === item.href
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => handleLinkClick(item.href)}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                      isActive
                        ? 'bg-zinc-900 font-medium text-sky-400'
                        : 'text-zinc-400 hover:bg-zinc-900/60 hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </header>
  )
}
