import logo from '../assets/logo/logo.png'

function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-900/75 shadow-[0_18px_60px_rgba(15,23,42,0.6)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center w-2/12">
          <img src={logo} alt="JT Field Painting Logo" className="h-full w-full object-contain" />
        </div>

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
      </div>
    </header>
  )
}

export default Navbar

