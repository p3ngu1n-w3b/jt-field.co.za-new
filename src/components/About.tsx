import koshuis from '../assets/gallery/koshuis.jpeg'
import work14 from '../assets/gallery/work-14.jpeg'

function About() {
  return (
    <section
      id="about"
      className="border-t border-slate-800/60 bg-slate-950"
    >
      <div className="relative mx-auto max-w-6xl px-6 py-16 grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
        {/* Scattered work-in-progress images */}
        <div className="pointer-events-none absolute -left-32 top-24 z-0 hidden lg:block">
          <div className="relative rotate-[-5deg] transform-gpu">
            <div className="h-32 w-44 overflow-hidden rounded-lg border-2 border-white/20 bg-gradient-to-br from-slate-800 to-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <img 
                src={koshuis} 
                alt="Exterior painting project" 
                className="h-full w-full object-cover opacity-80"
              />
            </div>
            <div className="absolute -top-2 -right-2 h-4 w-4 rounded-full bg-brand-yellow/60 shadow-[0_0_10px_rgba(246,196,83,0.6)]" />
          </div>
        </div>

        <div className="pointer-events-none absolute -right-32 bottom-16 z-0 hidden xl:block">
          <div className="relative rotate-[8deg] transform-gpu">
            <div className="h-28 w-40 overflow-hidden rounded-lg border-2 border-white/20 bg-gradient-to-br from-slate-800 to-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <img 
                src={work14} 
                alt="Painting detail work" 
                className="h-full w-full object-cover opacity-80"
              />
            </div>
            <div className="absolute -top-2 -left-2 h-4 w-4 rounded-full bg-brand-primary/60 shadow-[0_0_10px_rgba(95,214,249,0.6)]" />
          </div>
        </div>

        <div className="relative z-10">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
            About
          </h2>
          <p className="mt-3 text-2xl font-semibold tracking-tight text-brand-primary sm:text-3xl">
            A trusted name in painting and renovation services.
          </p>
          <p className="mt-3 text-sm text-slate-300 sm:text-[0.95rem]">
            Established with a passion for quality craftsmanship, JT Field has quickly become a respected name in George, Western Cape. We've already earned the trust of numerous homeowners and businesses throughout the region.
          </p>
          <p className="mt-3 text-sm text-slate-300 sm:text-[0.95rem]">
            Whether you're looking to refresh your home's interior, transform your exterior, or undertake renovation projects, our dedicated team brings expertise and professionalism to every job. We're proud to be contributing to the beauty of properties across the Garden Route.
          </p>
        </div>

        <div className="relative z-10 space-y-4 text-sm text-slate-300">
          <div className="rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 shadow-[0_26px_90px_rgba(15,23,42,1)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              What to expect
            </p>
            <ul className="mt-3 space-y-1 list-disc pl-4">
              <li className="text-slate-200">Respectful, supervised teams on site</li>
              <li className="text-slate-200">Neat masking and protection of your belongings</li>
              <li className="text-slate-200">Progress updates and clear communication</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 shadow-[0_26px_90px_rgba(15,23,42,1)]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              Areas served
            </p>
            <p className="mt-2 text-slate-200">
              George • Wilderness • Mossel Bay • Surrounding areas.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About


