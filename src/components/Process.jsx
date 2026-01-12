import React, { useEffect, useRef, useState } from "react";

const Process = ({ text, lang }) => {
  const content = text[lang];

  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    if (window.innerWidth >= 768) return; // hanya mobile

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setActiveIndex(index);
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px", // area tengah layar
        threshold: 0,
      }
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="py-24 md:py-32 bg-background-light relative" id="process">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">

        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <span className="text-silver-grey font-bold uppercase tracking-widest text-[10px]">
            {content.badge}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 text-charcoal">
            {content.title}
          </h2>
        </div>

        {/* ================= DESKTOP ================= */}
        <div className="hidden md:block relative">
          <div className="grid grid-cols-4 gap-0">
            <div className="absolute top-8  left-0 w-full h-[1px] bg-gray-300"></div>

            {content.steps.map((step, index) => (
              <div key={index} className="relative pt-16 px-4 group text-center group">
                <div className="absolute group-hover:bg-charcoal transition-all duration-500 top-6 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-background-light border-2 border-charcoal"></div>

                <h3 className="font-bold text-lg mb-4">
                  {step.title}
                </h3>

                <p className="text-silver-grey font-sans text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================= MOBILE TIMELINE ================= */}
        <div className="md:hidden relative">
          {/* Vertical line */}
          <div className="absolute left-4 top-0 h-full w-[2px] bg-gray-300"></div>

          <div className="space-y-14">
            {content.steps.map((step, index) => (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                data-index={index}
                className="relative pl-12"
              >
                {/* DOT */}
                <div
                  className={`
                    absolute left-[6px] top-1 w-4 h-4 rounded-full border-2 transition-all duration-300
                    ${
                      activeIndex === index
                        ? "bg-charcoal border-charcoal scale-125"
                        : "bg-background-light border-charcoal"
                    }
                  `}
                />

                <h3 className="font-bold text-lg text-charcoal">
                  {step.title}
                </h3>

                <p className="mt-2 text-silver-grey font-sans text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-100/50 to-transparent pointer-events-none"></div>
    </section>
  );
};

export default Process;
