import { useState } from 'react'
import logo from '../assets/logo/logo.png'

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setIsMobileMenuOpen(false)
  }

  const handleLinkClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-900/75 shadow-[0_18px_60px_rgba(15,23,42,0.6)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div 
          className="flex items-center w-4/12 md:w-2/12 cursor-pointer"
          onClick={scrollToTop}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              scrollToTop()
            }
          }}
        >
          <img src={logo} alt="JT Field Painting Logo" className="h-full w-full object-contain" />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-medium text-slate-200">
          <a href="#services" className="relative transition hover:text-brand-primary">
            <span>Services</span>
            <span className="pointer-events-none absolute inset-x-0 -bottom-1 h-px bg-gradient-to-r from-transparent via-brand-primary/80 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          </a>
          <a href="#about" className="relative transition hover:text-brand-primary">
            <span>About</span>
          </a>
          <a href="#gallery" className="relative transition hover:text-brand-primary">
            <span>Gallery</span>
          </a>
          <a href="#contact" className="group relative inline-flex items-center gap-1.5 rounded-full bg-brand-primary px-4 py-1.5 text-[11px] font-semibold text-slate-950 shadow-[0_14px_45px_rgba(95,214,249,0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_60px_rgba(95,214,249,0.6)] hover:brightness-110">
            <span>Get a quote</span>
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 text-slate-200 hover:text-brand-primary transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileMenuOpen}
        >
          <span
            className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
              isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
              isMobileMenuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-current transition-all duration-300 ${
              isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden inset-0 z-10 bg-slate-950 backdrop-blur-xl transition-all duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <nav
            className="flex flex-col gap-6 px-6 py-8 transition-transform duration-300"
            onClick={(e) => e.stopPropagation()}
          >
          <a
            href="#services"
            onClick={handleLinkClick}
            className="text-base font-medium text-slate-200 transition hover:text-brand-primary py-2"
          >
            Services
          </a>
          <a
            href="#about"
            onClick={handleLinkClick}
            className="text-base font-medium text-slate-200 transition hover:text-brand-primary py-2"
          >
            About
          </a>
          <a
            href="#gallery"
            onClick={handleLinkClick}
            className="text-base font-medium text-slate-200 transition hover:text-brand-primary py-2"
          >
            Gallery
          </a>
          <a
            href="#contact"
            onClick={handleLinkClick}
            className="group relative inline-flex items-center justify-center gap-1.5 rounded-full bg-brand-primary px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_14px_45px_rgba(95,214,249,0.4)] transition hover:-translate-y-0.5 hover:shadow-[0_18px_60px_rgba(95,214,249,0.6)] hover:brightness-110 mt-2"
          >
            <span>Get a Quote</span>
          </a>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar

