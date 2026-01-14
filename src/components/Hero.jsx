import React, { useEffect, useState } from "react";
import hero1 from "../assets/images/hero1.png";
import hero2 from "../assets/images/hero2.jpg";
import hero3 from "../assets/images/hero3.jpg";

const Hero = ({ text, lang }) => {
  const images = [
    {
      src: hero1,
      alt: "Kitchen Set aluminium dan furnitur kayu berkualitas tinggi",
    },
    {
      src: hero2,
      alt: "Produksi kusen, pintu, tralis kayu & aluminium custom profesional",
    },
    {
      src: hero3,
      alt: "Rangka jendela & tralis alumunium untuk rumah dan bangunan",
    },
  ];

  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);

      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
        setFade(true);
      }, 400);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      aria-label="Hero section UD Langgeng Jaya"
      className="relative  mt-11 md:mt-24 flex flex-col justify-center overflow-hidden bg-off-white"
    >
      <div className="container max-w-7xl mx-auto px-6 lg:px-0 flex justify-between gap-16 items-center">
        
        {/* Text Content */}
        <div className="max-w-xl py-20">
          <p className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-6">
            {text[lang].tagline}
          </p>

          {/* H1 — SEO UTAMA */}
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-8 text-charcoal">
            {text[lang].title}
          </h1>

          <p className="text-silver-grey font-sans leading-relaxed mb-10 text-md md:text-lg">
            {text[lang].description}
          </p>

          <div className="flex items-center justify-between gap-8">
            <a
              href="#portfolio"
              aria-label="Lihat portofolio hasil kerja kami"
              className="border-b-2 text-charcoal border-charcoal py-2 text-sm font-bold uppercase tracking-widest hover:text-muted-walnut hover:border-muted-walnut transition-all"
            >
              {text[lang].cta}
            </a>

            <div className="w-24 h-[1px] bg-silver-grey/30"></div>
          </div>
        </div>

        {/* Image Slider */}
        <div className="relative hidden md:block h-[500px] md:w-[600px] rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={images[currentImage].src}
            alt={images[currentImage].alt}
            loading="eager"
            fetchpriority="high"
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
