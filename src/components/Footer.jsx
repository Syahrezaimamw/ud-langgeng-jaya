import React from "react";

const Footer = ({ text, lang }) => {
  const t = text[lang];

  return (
    <footer
      className="bg-charcoal text-white pt-24 pb-12 px-6 md:px-12 lg:px-24"
      role="contentinfo"
      aria-labelledby="footer-brand"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 md:gap-20">

        {/* ================= LEFT ================= */}
        <section className="flex flex-col justify-between">
          <div>
            {/* BRAND */}
            <div className="flex items-center text-gold gap-4 mb-10">
              <div
                className="flex items-center justify-center size-14 rounded-full border border-silver-grey/30"
                aria-hidden="true"
              >
                <svg
                  className="size-8 text-gold"
                  fill="none"
                  viewBox="0 0 40 40"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="20" cy="20" r="19" stroke="currentColor" strokeWidth="1" />
                  <text
                    x="50%"
                    y="50%"
                    dy=".35em"
                    textAnchor="middle"
                    fill="currentColor"
                    fontFamily="Space Grotesk"
                    fontSize="13"
                    fontWeight="300"
                    letterSpacing="0.05em"
                  >
                    LJ
                  </text>
                </svg>
              </div>

              <h2
                id="footer-brand"
                className="text-2xl font-bold tracking-tight uppercase"
              >
                UD Langgeng Jaya
              </h2>
            </div>

            {/* DESCRIPTION */}
            <p className="text-slate-300 font-sans text-lg max-w-md leading-relaxed mb-10">
              {t.description}
            </p>

            {/* SOCIAL DESKTOP */}
            <nav
              className="md:flex items-center gap-8 hidden bg-charcoal text-gold"
              aria-label="Media sosial UD Langgeng Jaya"
            >
              {/* Instagram */}
              <a
                href="https://instagram.com/ud.langgengjaya"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram UD Langgeng Jaya"
                className="hover:text-silver-grey transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>



              {/* WhatsApp */}
              <a
                href="https://wa.me/6281225810176"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp UD Langgeng Jaya"
                className="hover:text-silver-grey transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M12 2a9.5 9.5 0 00-8.3 14.1L2 22l5.9-1.6A9.5 9.5 0 1012 2z" />
                  <path d="M16.5 14.6c-.3-.2-1.6-.8-1.9-.9-.3-.1-.5-.2-.7.1-.2.3-.8.9-1 1.1-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.4.2-.6.1-.1.3-.3.5-.5.2-.2.2-.3.3-.5.1-.2.1-.4 0-.6-.1-.2-.6-1.5-.9-2-.3-.6-.5-.5-.7-.5H7c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2.1 3.2 5 4.5.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4z" />
                </svg>
              </a>

            </nav>

          </div>

          {/* COPYRIGHT DESKTOP */}
          <div>

            <div className="text-start hidden md:block text-[10px] text-gold font-bold uppercase tracking-widest pt-3">
              {t.since}
            </div>
            <div className="hidden md:block text-[10px] text-gold font-bold uppercase tracking-widest pt-3">
              {t.copyright}
            </div>
          </div>
        </section>

        {/* ================= RIGHT ================= */}
        <section aria-label="Informasi lokasi dan kontak">
          {/* MAP */}
          <div className="relative z-10 bg-greeny-charcoal/50 p-1 rounded-sm mb-8 h-[300px] border border-goldy/20">
            <iframe
              title="Lokasi UD Langgeng Jaya"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.872106026055!2d106.67670631081636!3d-6.280539561451891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fae1aa76936b%3A0xd36a9e0df2cd315f!2sUD.%20Langgeng%20Jaya!5e0!3m2!1sid!2sid!4v1768169416242!5m2!1sid!2sid"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0 pointer-events-auto"
              style={{
                filter: "grayscale(1) brightness(0.7) sepia(0.2) hue-rotate(120deg)"
              }}
            />
          </div>

          {/* INFO GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <address className="not-italic">
              <h3 className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4">
                {t.location.title}
              </h3>
              <p className="text-slate-300 font-sans text-sm leading-relaxed">
                {t.location.address.map((line, i) => (
                  <span key={i}>{line}<br /></span>
                ))}
              </p>
            </address>

            <div>
              <h3 className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4">
                {t.contact.title}
              </h3>
              <p className="text-slate-300 font-sans text-sm leading-relaxed">
                {t.contact.email}<br />
                {t.contact.phone}<br />
                {t.contact.hours}
              </p>
            </div>
          </div>

          {/* MOBILE SOCIAL + COPYRIGHT */}
          <div className="md:hidden w-full border-2 border-gold p-2 mt-8">
            <nav
              className="flex items-center gap-3 justify-center text-gold"
              aria-label="Media sosial UD Langgeng Jaya"
            >
              {/* Instagram */}
              <a
                href="https://instagram.com/ud.langgengjaya"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram UD Langgeng Jaya"
                className="hover:text-silver-grey transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                </svg>
              </a>


              {/* WhatsApp */}
              <a
                href="https://wa.me/6281225810176"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp UD Langgeng Jaya"
                className="hover:text-silver-grey transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <path d="M12 2a9.5 9.5 0 00-8.3 14.1L2 22l5.9-1.6A9.5 9.5 0 1012 2z" />
                  <path d="M16.5 14.6c-.3-.2-1.6-.8-1.9-.9-.3-.1-.5-.2-.7.1-.2.3-.8.9-1 1.1-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.6-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.4.2-.6.1-.1.3-.3.5-.5.2-.2.2-.3.3-.5.1-.2.1-.4 0-.6-.1-.2-.6-1.5-.9-2-.3-.6-.5-.5-.7-.5H7c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2.1 3.2 5 4.5.7.3 1.3.5 1.8.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.4z" />
                </svg>
              </a>

            </nav>


            <div className="text-center md:hidden text-[10px] text-gold font-bold uppercase tracking-widest pt-3">
              {t.since}
            </div>
            <div className="text-center text-[10px] text-gold font-bold uppercase tracking-widest pt-2">
              {t.copyright}
            </div>
          </div>
        </section>
      </div>
    </footer>
  );
};

export default Footer;
