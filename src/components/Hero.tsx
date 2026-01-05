import work11 from '../assets/gallery/work-11.jpeg'
import work12 from '../assets/gallery/work-12.jpeg'

function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-slate-950"
    >
      {/* 3D paint-style background blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-16 h-72 w-72 rounded-[3rem] bg-gradient-to-br from-brand-yellow via-amber-400 to-orange-500 blur-2xl opacity-80 shadow-[0_40px_140px_rgba(248,189,88,0.9)]" />
        <div className="absolute -bottom-24 -right-10 h-80 w-80 rounded-[4rem] bg-gradient-to-tr from-sky-500 via-brand-blue to-slate-900 blur-2xl opacity-90 shadow-[0_40px_160px_rgba(56,189,248,0.8)]" />
        <div className="absolute inset-x-10 top-32 h-80 rounded-[3rem] bg-gradient-to-r from-slate-900/0 via-slate-900/80 to-slate-900/0 backdrop-blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 pb-20 pt-16 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1.1fr)] md:items-center lg:gap-16 lg:pb-28 lg:pt-24">
        {/* Scattered work-in-progress images */}
        <div className="pointer-events-none absolute -right-32 top-32 z-0 hidden lg:block">
          <div className="relative rotate-[-8deg] transform-gpu">
            <div className="h-32 w-48 overflow-hidden rounded-lg border-2 border-white/20 bg-gradient-to-br from-slate-800 to-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <img 
                src={work11} 
                alt="Painting work in progress" 
                className="h-full w-full object-cover opacity-80"
              />
            </div>
            <div className="absolute -top-2 -left-2 h-4 w-4 rounded-full bg-brand-primary/60 shadow-[0_0_10px_rgba(95,214,249,0.6)]" />
          </div>
        </div>
        
        <div className="pointer-events-none absolute -left-36 z-0 hidden md:block">
          <div className="relative rotate-[6deg] transform-gpu">
            <div className="h-28 w-40 overflow-hidden rounded-lg border-2 border-white/20 bg-gradient-to-br from-slate-800 to-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <img 
                src={work12} 
                alt="Painting project" 
                className="h-full w-full object-cover opacity-80"
              />
            </div>
            <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-brand-yellow/60 shadow-[0_0_10px_rgba(246,196,83,0.6)]" />
          </div>
        </div>

        <div className="relative z-10">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-200 shadow-[0_18px_60px_rgba(15,23,42,0.9)] backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.9)]" />
            George • Garden Route • Western Cape
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.2rem] lg:leading-tight">
            <span className="block text-slate-300 text-sm font-normal tracking-[0.35em] uppercase mb-3">
              Premium paintwork
            </span>
            <span className="text-brand-primary">
              Flawless finishes,
              <br className="hidden sm:block" /> bold modern colour.
            </span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-[0.94rem]">
            What sets us apart is our meticulous attention to detail, commitment to using premium materials, and our client-centered approach. Our growing reputation is built on consistently exceeding expectations and delivering exceptional results on every project.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-brand-primary px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-950 shadow-[0_20px_60px_rgba(95,214,249,0.5)] transition hover:-translate-y-0.5 hover:shadow-[0_26px_80px_rgba(95,214,249,0.7)] hover:brightness-110"
            >
              Contact us
            </a>
            <span className="text-[11px] text-slate-300">
              Free quotes • Meticulous prep • Ultra-clean finish
            </span>
          </div>

          <dl className="mt-9 grid max-w-xl grid-cols-3 gap-4 text-[11px] text-slate-300 sm:text-xs">
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-[0_20px_60px_rgba(15,23,42,0.9)] backdrop-blur">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-300">
                Interior
              </dt>
              <dd className="mt-2 text-slate-200">
                Feature walls, full interiors, trims & ceilings.
              </dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-[0_20px_60px_rgba(15,23,42,0.9)] backdrop-blur">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-300">
                Exterior
              </dt>
              <dd className="mt-2 text-slate-200">
                Facades, roofs, boundary walls & outbuildings.
              </dd>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-[0_20px_60px_rgba(15,23,42,0.9)] backdrop-blur">
              <dt className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-300">
                Prep & repairs
              </dt>
              <dd className="mt-2 text-slate-200">
                Damp treatment, crack filling, sanding & priming.
              </dd>
            </div>
          </dl>
        </div>

        {/* 3D paint card */}
        <div className="relative z-10">
          <div className="pointer-events-none absolute -inset-8 rounded-[2.75rem] bg-gradient-to-tr from-brand-yellow/35 via-fuchsia-500/10 to-brand-blue/40 blur-3xl opacity-80" />

          <div className="relative origin-bottom-right rotate-[-2.5deg] transform-gpu overflow-hidden rounded-[2.2rem] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 shadow-[0_40px_120px_rgba(15,23,42,1)]">
            <div className="relative h-40 overflow-hidden">
              <div className="absolute -left-8 top-2 h-40 w-40 rounded-[3rem] bg-gradient-to-br from-brand-yellow via-orange-400 to-amber-500 shadow-[0_40px_120px_rgba(248,189,88,0.9)]" />
              <div className="absolute left-24 -bottom-6 h-40 w-40 rounded-[3rem] bg-gradient-to-tr from-sky-500 via-brand-blue to-indigo-500 shadow-[0_40px_140px_rgba(56,189,248,0.9)]" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(248,250,252,0.3),transparent_60%),radial-gradient(circle_at_80%_0%,rgba(248,189,88,0.4),transparent_55%)] mix-blend-screen opacity-80" />
            </div>

            <div className="-mt-12 rounded-t-[2.2rem] bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent px-5 pb-4 pt-6 text-left text-slate-100">
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white relative">
                Residential & commercial painting
              </p>
              <p className="mt-2 text-[1.05rem] font-semibold">
                High-end finishes that make your walls feel newly built.
              </p>
            </div>

            <div className="space-y-4 bg-slate-950/80 px-5 pb-5 pt-3 text-[11px] text-slate-300 backdrop-blur">
              <p className="font-medium text-slate-100">
                Based in George, working throughout the Garden Route:
              </p>
              <p className="text-slate-300">
                Wilderness • Mossel Bay • Surrounding areas
              </p>
              <div className="grid grid-cols-3 gap-3 text-[10px]">
                <div className="rounded-xl border border-white/8 bg-white/5 p-3">
                  <p className="font-semibold text-slate-50">Homes</p>
                  <p className="mt-1 text-slate-300">Full interiors, feature colours & touch-ups.</p>
                </div>
                <div className="rounded-xl border border-white/8 bg-white/5 p-3">
                  <p className="font-semibold text-slate-50">Complexes</p>
                  <p className="mt-1 text-slate-300">
                    Sectional titles, estates & body corporates.
                  </p>
                </div>
                <div className="rounded-xl border border-white/8 bg-white/5 p-3">
                  <p className="font-semibold text-slate-50">Businesses</p>
                  <p className="mt-1 text-slate-300">
                    Offices, retail & light industrial spaces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero

