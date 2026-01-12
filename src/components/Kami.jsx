import React from "react";

const Kami = ({ text, lang }) => {
  const data = text[lang];

  return (
    <div className="relative w-full h-[420px] md:h-[400px]">
      {/* Parallax Background */}
      <div className="absolute inset-0 bg-fixed bg-center bg-cover bgg" />

      {/* Overlay */}
      <div className="absolute inset-0 flex items-center justify-center bg-black/50 font-merriweather">
        <div className="max-w-8xl w-full  lg:px-24">

          {/* Cards */}
          <div
            className="
              flex gap-6
              overflow-x-auto md:overflow-visible
              flex-nowrap md:flex-wrap
              scroll-smooth 
              snap-x snap-mandatory
              pb-4
              first:ps-6
           
            "
          >
            {data.map((e, i) => (
              <div
                key={i}
                className={`
                  ${i === 2 ? "mr-6" : ""}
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
                  <h1 className="text-xl md:text-2xl font-bold text-white">
                    {e.title}
                  </h1>
                  <p className="mt-3 text-white/80 text-base md:text-lg leading-relaxed">
                    {e.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Swipe hint */}
          <p className="mt-4 text-center text-white/60 text-xs md:hidden">
            {lang === "id" ? "Geser ke samping →" : "Swipe to the right →"}
          </p>

        </div>
      </div>
    </div>
  );
};

export default Kami;
