function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-5 text-[11px] text-slate-400 md:flex-row">
        <p>© {new Date().getFullYear()} JT Field Painting. All rights reserved.</p>
        <p className="text-slate-500">Professional painting contractors • George, Western Cape</p>
      </div>
      <div className="border-t border-gray-700 mb-8 pt-8 text-center space-y-2">
          <p className="text-sm text-gray-400">
            This website was built by 
            <a href="https://www.linkedin.com/in/jaco-roux/" target="_blank">
              <span className="font-medium text-gray-200 ml-1">Jaco Roux</span>
            </a>.
          </p>

          <p className="text-sm text-gray-400">
            For any website requirements:&nbsp;
            <a
              href="tel:0658095070"
              className="hover:text-white transition"
            >
              065&nbsp;809&nbsp;5070
            </a>
            &nbsp;|&nbsp;
            <a
              href="mailto:jaco.roux9@gmail.com"
              className="hover:text-white transition"
            >
              jaco.roux9@gmail.com
            </a>
          </p>
        </div>
    </footer>
  )
}

export default Footer

