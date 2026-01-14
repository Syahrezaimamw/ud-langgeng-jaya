import React, { useEffect, useRef, useState } from "react";

const Process = ({ text, lang }) => {
  const content = text[lang];
  const [activeIndex, setActiveIndex] = useState(0);
  const itemRefs = useRef([]);

  useEffect(() => {
    if (window.innerWidth >= 768) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveIndex(Number(entry.target.dataset.index));
          }
        });
      },
      {
        root: null,
        rootMargin: "-40% 0px -40% 0px",
        threshold: 0,
      }
    );

    itemRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="process"
      aria-labelledby="process-title"
      aria-describedby="process-desc"
      className="py-24 md:py-32 bg-background-light relative"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">

        {/* ================= HEADER ================= */}
        <header className="text-center mb-16 md:mb-24">
          <span
            id="process-desc"
            className="text-silver-grey font-bold uppercase tracking-widest text-[10px]"
          >
            {content.badge}
          </span>

          <h2
            id="process-title"
            className="text-3xl md:text-4xl font-bold mt-4 text-charcoal"
          >
            {content.title}
          </h2>
        </header>

        {/* ================= DESKTOP ================= */}
        <div className="hidden md:block relative">
          <ol
            className="grid grid-cols-4 gap-0 relative"
            aria-label="Tahapan proses pengerjaan"
          >
            <div
              className="absolute top-8 left-0 w-full h-[1px] bg-gray-300"
              aria-hidden="true"
            />

            {content.steps.map((step, index) => (
              <li
                key={index}
                className="relative pt-16 px-4 group text-center"
              >
                <article>
                  {/* Bullet */}
                  <div
                    className="absolute top-6 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full
                               bg-background-light border-2 border-charcoal
                               group-hover:bg-charcoal transition-all duration-500"
                    aria-hidden="true"
                  />

                  <h3 className="font-bold text-lg mb-4 text-charcoal">
                    {step.title}
                  </h3>

                  <p className="text-silver-grey font-sans text-sm leading-relaxed">
                    {step.description}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>

        {/* ================= MOBILE ================= */}
        <div className="md:hidden relative">
          <div
            className="absolute left-4 top-0 h-full w-[2px] bg-gray-300"
            aria-hidden="true"
          />

          <ol
            className="space-y-14"
            aria-label="Tahapan proses pengerjaan versi mobile"
          >
            {content.steps.map((step, index) => (
              <li
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                data-index={index}
                className="relative pl-12"
              >
                <article>
                  {/* Bullet */}
                  <div
                    className={`
                      absolute left-[6px] top-1
                      w-4 h-4 rounded-full border-2 transition-all duration-300
                      ${
                        activeIndex === index
                          ? "bg-charcoal border-charcoal scale-125"
                          : "bg-background-light border-charcoal"
                      }
                    `}
                    aria-hidden="true"
                  />

                  <h3 className="font-bold text-lg text-charcoal">
                    {step.title}
                  </h3>

                  <p className="mt-2 text-silver-grey font-sans text-sm leading-relaxed">
                    {step.description}
                  </p>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Decorative gradient */}
      <div
        className="absolute bottom-0 left-0 w-full h-24
                   bg-gradient-to-t from-gray-100/50 to-transparent
                   pointer-events-none"
        aria-hidden="true"
      />
    </section>
  );
};

export default Process;
