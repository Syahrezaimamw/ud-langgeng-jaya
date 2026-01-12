import React from 'react'

const Navbar = ({toggleLanguage,text,lang}) => {
  return (
 <div className="relative max-w-7xl">
      <nav
        id="main-nav"
        className="fixed top-0 left-0 w-full z-[100] px-8 lg:px-12 py-6 flex items-center justify-between bg-white/80 backdrop-blur"
      >
        <div className="flex items-center gap-10">
          <a href="#" className="flex items-center gap-3 group">
            <div className="size-11 flex items-center justify-center rounded-full border border-charcoal/20">
              <span className="font-bold">LJ</span>
            </div>
            <h1 className="text-lg font-bold uppercase">UD Langgeng Jaya</h1>
          </a>

          <div className="hidden md:flex gap-8">
            <a href="#portfolio" className="text-xs font-bold uppercase">
              {text[lang].portfolio}
            </a>
            <a href="#process" className="text-xs font-bold uppercase text-silver-grey">
              {text[lang].process}
            </a>
            <a href="#materials" className="text-xs font-bold uppercase text-silver-grey">
              {text[lang].materials}
            </a>
          </div>
        </div>

        {/* LANGUAGE SWITCH */}
        <button
          onClick={toggleLanguage}
          className="bg-charcoal text-gold text-[11px] font-bold uppercase px-4 md:px-8 py-3 rounded-full flex items-center gap-2 hover:opacity-90 transition"
        >
          {text[lang].button}
          <h6 className='hidden md:inline'>

          <span className="material-symbols-outlined hidden md:inline text-sm">
            swap_horiz
          </span>
          </h6>
        </button>
      </nav>
    </div>
  )
}

export default Navbar
