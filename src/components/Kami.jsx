import React from "react";

const Kami = ({ text, lang }) => {
  const data = text[lang];

  return (
    <section
      id="about"
      aria-label="Tentang UD Langgeng Jaya"
      className="relative w-full h-[420px] md:h-[400px]"
    >
      {/* Parallax Background */}
      <div
        className="absolute inset-0 bg-fixed bg-center bg-cover bgg"
        aria-hidden="true"
      />

      {/* Overlay */}
      <div className="absolute  inset-0 flex items-center justify-center bg-black/50 font-merriweather">
        <div className="max-w-8xl w-full lg:px-24">

          {/* SECTION HEADING (SEO, boleh hidden secara visual) */}
          <h2 className="sr-only">
            Tentang UD Langgeng Jaya
          </h2>

          {/* Cards */}
          <div
            className="
              flex gap-6
              overflow-x-auto  max-w-7xl mx-auto md:overflow-visible
              flex-nowrap md:flex-wrap
              scroll-smooth
              snap-x snap-mandatory
              pb-4
              
            "
          >
            {data.map((e, i) => (
              <article
                key={i}
                className={`
                  ${i === 2 ? "mr-6 md:mr-0" : i === 0 ? "ml-6 md:ml-0" : ""}
                  snap-center
                  min-w-[85%] sm:min-w-[70%] md:min-w-0
                  md:flex-1
                  flex items-start gap-6
                  py-8 px-6
                  rounded-2xl
                  bg-white/10
                  backdrop-blur-md
                  border border-white/20
                  shadow-lg
                  hover:bg-white/15
                  transition-all duration-500
                `}
              >
                {/* Number */}
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-white/20 text-white font-bold text-lg shrink-0">
                  {i + 1}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {e.title}
                  </h3>
                  <p className="mt-3 text-white/80 text-base md:text-lg leading-relaxed">
                    {e.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Swipe hint */}
          <p className="mt-4 text-center text-white/60 text-xs md:hidden">
            {lang === "id" ? "Geser ke samping →" : "Swipe to the right →"}
          </p>

        </div>
      </div>
    </section>
  );
};

export default Kami;
