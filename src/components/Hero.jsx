import React, { useEffect, useState } from "react";

const Hero = ({ text, lang }) => {
  const images = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDLIzJoO6wVbpEwd2ruswsrdXsgeK1QZRmAVTmiDOAvB2v7uW8rNiufQNCKtDLG4cycgbn9mXKDpFNOdZ5j_QPP4wnPEp1opqp6qvwcwJtQe-cinz2e-hyPV85QQwVvM5Z9I4wV7HpJ4mH0DJMeJLWBqbSXXyX_KnAda0gDRphVzHrU9A3icKGnKrHTwFhiQTKZoDI8eWZro_dkD7kALClWgEUp210NYL794O2gz8clHashB1R1m0tLWmPigMAnQ0iS_rYG_Z0e8C8",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
    "https://images.unsplash.com/photo-1556912167-f556f1f39df3",
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // fade out

      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
        setFade(true); // fade in
      }, 400);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative mt-11 md:mt-24 flex flex-col justify-center overflow-hidden bg-off-white">
      <div className="container mx-auto px-12 lg:px-24 flex justify-between gap-16 items-center">
        
        {/* Text */}
        <div className="max-w-xl py-20">
          <p className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6">
            {text[lang].tagline}
          </p>

          <h2 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-8 text-charcoal">
            {text[lang].title}
          </h2>

          <p className="text-silver-grey font-sans leading-relaxed mb-10 text-md md:text-lg">
            {text[lang].description}
          </p>

          <div className="flex items-center justify-between gap-8">
            <a
              href="#portfolio"
              className="border-b-2  text-charcoal border-charcoal py-2 text-sm font-bold uppercase tracking-widest hover:text-muted-walnut hover:border-muted-walnut transition-all"
            >
              {text[lang].cta}
            </a>

            <div className="w-24 h-[1px] bg-silver-grey/30"></div>
          </div>
        </div>

        {/* Image Slider */}
        <div className="relative hidden md:block h-[500px] md:w-[600px] rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={images[currentImage]}
            alt="Hero"
            className={`
              w-full h-full object-cover
              transition-all duration-700 ease-in-out
              ${fade ? "opacity-100 scale-100" : "opacity-0 scale-105"}
            `}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
