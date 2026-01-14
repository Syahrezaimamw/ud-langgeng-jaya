import React, { useEffect, useState } from "react";

const Navbar = ({ toggleLanguage, text, lang }) => {
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = ["home", "process", "portfolio", "materials"];

    const onScroll = () => {
      const scrollPos = window.scrollY + 120;

      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (!section) return;

        const top = section.offsetTop;
        const height = section.offsetHeight;

        if (scrollPos >= top && scrollPos < top + height) {
          setActive(id);
        }
      });

      if (window.scrollY < 50) {
        setActive("home");
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const linkClass = (id) =>
    `text-xs font-bold uppercase relative transition-all duration-300
     ${
       active === id
         ? "text-charcoal"
         : "text-silver-grey hover:text-charcoal"
     }`;

  const indicatorClass = (id) =>
    `absolute -bottom-2 left-0 h-[2px] bg-charcoal transition-all duration-300
     ${active === id ? "w-full" : "w-0"}`;

  return (
    <div className="relative max-w-7xl">
      <nav
        id="main-nav"
        aria-label="Main navigation UD Langgeng Jaya"
        className="fixed top-0 left-0 w-full z-[100] px-4 lg:px-12 py-6 flex items-center justify-between bg-white/80 backdrop-blur"
      >
        <div className="flex items-center gap-10">
          
          {/* BRAND / LOGO */}
          <a
            href="#home"
            aria-label="UD Langgeng Jaya - Kembali ke beranda"
            className="flex items-center gap-3 group"
          >
            <div className="size-11 flex items-center justify-center rounded-full border border-charcoal/20">
              <span className="font-bold">LJ</span>
            </div>

            {/* BUKAN h1 */}
            <span className="text-lg font-bold uppercase">
              UD Langgeng Jaya
            </span>
          </a>

          {/* MENU */}
          <div className="hidden md:flex gap-8">
            <a
              href="#home"
              aria-label="Menu beranda"
              aria-current={active === "home" ? "page" : undefined}
              className={linkClass("home")}
            >
              {text[lang].home}
              <span className={indicatorClass("home")} />
            </a>

            <a
              href="#process"
              aria-label="Proses pembuatan produk"
              aria-current={active === "process" ? "page" : undefined}
              className={linkClass("process")}
            >
              {text[lang].process}
              <span className={indicatorClass("process")} />
            </a>

            <a
              href="#portfolio"
              aria-label="Portofolio hasil pekerjaan"
              aria-current={active === "portfolio" ? "page" : undefined}
              className={linkClass("portfolio")}
            >
              {text[lang].portfolio}
              <span className={indicatorClass("portfolio")} />
            </a>

            <a
              href="#materials"
              aria-label="Material dan bahan yang digunakan"
              aria-current={active === "materials" ? "page" : undefined}
              className={linkClass("materials")}
            >
              {text[lang].materials}
              <span className={indicatorClass("materials")} />
            </a>
          </div>
        </div>

        {/* LANGUAGE SWITCH */}
        <button
          onClick={toggleLanguage}
          aria-label="Ganti bahasa website"
          className="bg-charcoal text-gold text-[11px] font-bold uppercase px-4 md:px-8 py-3 rounded-full flex items-center gap-2 hover:opacity-90 transition"
        >
          {text[lang].button}
          <span className="material-symbols-outlined hidden md:inline text-sm">
            swap_horiz
          </span>
        </button>
      </nav>
    </div>
  );
};

export default Navbar;
