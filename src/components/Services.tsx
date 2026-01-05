import work15 from '../assets/gallery/work-15.jpeg'

function Services() {
  return (
    <section
      id="services"
      className="border-t border-slate-800/60 bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
            Services
          </h2>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-brand-primary sm:text-3xl">
            Clean, sculpted paintwork with real depth.
          </p>
          <p className="mt-3 text-sm text-slate-300 sm:text-[0.95rem]">
            From small touch-ups to full repaints, we handle preparation, repairs and finishing
            with care so your paintwork lasts longer and looks better.
          </p>
        </div>

        <div className="relative mt-10">
          {/* Scattered work-in-progress image */}
          <div className="pointer-events-none absolute -right-32 top-8 z-0 hidden lg:block">
            <div className="relative rotate-[12deg] transform-gpu">
              <div className="h-36 w-52 overflow-hidden rounded-lg border-2 border-white/20 bg-gradient-to-br from-slate-800 to-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                <img 
                  src={work15} 
                  alt="Interior painting work" 
                  className="h-full w-full object-cover opacity-80"
                />
              </div>
              <div className="absolute -top-2 -left-2 h-4 w-4 rounded-full bg-brand-primary/60 shadow-[0_0_10px_rgba(95,214,249,0.6)]" />
            </div>
          </div>

          <div className="relative z-10 grid gap-6 md:grid-cols-4">
            <div className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-5 shadow-[0_26px_80px_rgba(15,23,42,1)] transition hover:-translate-y-1 hover:shadow-[0_36px_110px_rgba(15,23,42,1)]">
              <div className="pointer-events-none absolute -right-10 -top-12 h-28 w-28 rounded-[2.5rem] bg-gradient-to-br from-brand-yellow via-amber-400 to-orange-500 opacity-90 blur-xl" />
              <h3 className="relative text-base font-semibold text-slate-50">Painting</h3>
              <p className="relative mt-2 text-sm text-slate-300">
                Transform your home inside and out with a fresh coat of paint. We use premium materials for lasting results.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-5 shadow-[0_26px_80px_rgba(15,23,42,1)] transition hover:-translate-y-1 hover:shadow-[0_36px_110px_rgba(15,23,42,1)]">
              <div className="pointer-events-none absolute -left-10 -top-10 h-28 w-28 rounded-[2.5rem] bg-gradient-to-br from-sky-500 via-brand-blue to-indigo-500 opacity-90 blur-xl" />
              <h3 className="relative text-base font-semibold text-slate-50">Deck Restoration</h3>
              <p className="relative mt-2 text-sm text-slate-300">
                Enhance your outdoor living space with our professional deck painting and varnishing services
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-5 shadow-[0_26px_80px_rgba(15,23,42,1)] transition hover:-translate-y-1 hover:shadow-[0_36px_110px_rgba(15,23,42,1)]">
              <div className="pointer-events-none absolute -right-10 bottom-[-18px] h-28 w-28 rounded-[2.5rem] bg-gradient-to-tr from-emerald-400 via-lime-300 to-brand-yellow opacity-90 blur-xl" />
              <h3 className="relative text-base font-semibold text-slate-50">Roof Cleaning & Maintenance</h3>
              <p className="relative mt-2 text-sm text-slate-300">
                Extend the life of your roof with our professional cleaning and maintenance services.
              </p>
            </div>

            <div className="group relative overflow-hidden rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 p-5 shadow-[0_26px_80px_rgba(15,23,42,1)] transition hover:-translate-y-1 hover:shadow-[0_36px_110px_rgba(15,23,42,1)]">
              <div className="pointer-events-none absolute -left-10 bottom-[-10px] h-28 w-28 rounded-[2.5rem] bg-gradient-to-tr from-orange-400 via-orange-300 to-brand-yellow opacity-90 blur-xl" />
              <h3 className="relative text-base font-semibold text-slate-50">Pressure Washing</h3>
              <p className="relative mt-2 text-sm text-slate-300">
                Restore the beauty of your exterior surfaces with our thorough pressure washing service.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Services


