import work16 from '../assets/gallery/work-16.jpeg'
import { FaFacebook, FaInstagram } from 'react-icons/fa'

function Contact() {
  return (
    <section
      id="contact"
      className="border-t border-slate-800/60 bg-slate-950"
    >
      <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center">
        {/* Scattered work-in-progress image */}
        <div className="pointer-events-none absolute -right-32 top-12 z-0 hidden lg:block">
          <div className="relative rotate-[7deg] transform-gpu">
            <div className="h-32 w-48 overflow-hidden rounded-lg border-2 border-white/20 bg-gradient-to-br from-slate-800 to-slate-900 shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
              <img 
                src={work16} 
                alt="Contact project photo" 
                className="h-full w-full object-cover opacity-80"
              />
            </div>
            <div className="absolute -top-2 -left-2 h-4 w-4 rounded-full bg-brand-yellow/60 shadow-[0_0_10px_rgba(246,196,83,0.6)]" />
          </div>
        </div>

        <div className="relative z-10 max-w-xl">
          <h2 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
            Contact
          </h2>
          <p className="mt-3 text-xl font-semibold tracking-tight text-brand-primary sm:text-2xl">
            Ready to transform your home or business? Get in touch with us for a free quote or to discuss your project.
          </p>
          <p className="mt-3 text-sm text-slate-300 sm:text-[0.95rem]">
            Call, WhatsApp or email your details and we'll arrange a site visit and written
            quotation.
          </p>
        </div>

        <div className="relative z-10 flex w-full max-w-sm flex-col gap-3 rounded-3xl border border-slate-800/80 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 p-5 text-sm shadow-[0_26px_90px_rgba(15,23,42,1)]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              Phone / WhatsApp
            </p>
            <a
              href="tel:0768471710"
              className="mt-1 block text-base font-semibold text-brand-primary hover:underline"
            >
              076 847 1710
            </a>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              Email
            </p>
            <a
              href="mailto:jtfieldies@gmail.com"
              className="mt-1 block text-base text-brand-primary hover:underline"
            >
              jtfieldies@gmail.com
            </a>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-300">
              Social Media
            </p>
            <div className="mt-1 flex gap-4">
              <a
                href="https://www.facebook.com/jtfieldies"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl text-brand-primary hover:text-brand-yellow transition-colors"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a
                href="https://www.instagram.com/jtfield"
                target="_blank"
                rel="noopener noreferrer"
                className="text-2xl text-brand-primary hover:text-brand-yellow transition-colors"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
          <p className="mt-1 text-xs text-slate-400">
            Typical response time: within one business day.
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact


