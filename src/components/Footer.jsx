import React from "react";

const Footer = ({ text, lang }) => {
  const t = text[lang];

  return (
    <footer className="bg-charcoal text-white pt-24 pb-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 md:gap-20">

        {/* ================= LEFT ================= */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center text-gold gap-4 mb-10">
              <div className="flex items-center justify-center size-14 rounded-full border border-silver-grey/30">
                <svg
                  className="size-8 text-gold"
                  fill="none"
                  viewBox="0 0 40 40"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle
                    cx="20"
                    cy="20"
                    r="19"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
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

              <h2 className="text-2xl font-bold tracking-tight uppercase">
                UD Langgeng Jaya
              </h2>
            </div>

            <p className="text-slate-300 text-justify font-sans text-lg max-w-md leading-relaxed mb-12">
              {t.description}
            </p>

            <div className="md:flex items-center gap-8 hidden text-gold">
              <a href="https://instagram.com/ud.langgengjaya
" target="_blank" rel="noreferrer"
                className=" hover:text-silver-grey transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M7.75 2h8.5C19.55 2 22 4.45 22 7.75v8.5C22 19.55 19.55 22 16.25 22h-8.5C4.45 22 2 19.55 2 16.25v-8.5C2 4.45 4.45 2 7.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5z" />
                  <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 1.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7z" />
                  <circle cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>


              <a href="https://wa.me/6281225810176" target="_blank" rel="noreferrer"
                className=" hover:text-silver-grey transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.04 2a9.94 9.94 0 00-8.55 14.96L2 22l5.22-1.37A9.94 9.94 0 1012.04 2zm0 1.5a8.44 8.44 0 11-4.35 15.6l-.31-.18-3.1.81.83-3.02-.2-.31A8.44 8.44 0 0112.04 3.5z" />
                  <path d="M16.53 14.88c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.6-1.5-1.87-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.54-.44-.47-.61-.48h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29s.98 2.66 1.12 2.84c.14.18 1.93 2.95 4.68 4.14.65.28 1.16.45 1.56.57.65.21 1.25.18 1.72.11.53-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z" />
                </svg>
              </a>

            </div>
          </div>

          <div className=" hidden md:block text-[10px] text-gold font-bold uppercase tracking-widest pt-12">
            {t.copyright}
          </div>
        </div>

        {/* ================= RIGHT ================= */}
        <div>
         
         <div className="bg-greeny-charcoal/50 p-1 rounded-sm overflow-hidden mb-8 h-[300px] border border-goldy/20">
          <iframe
            allowFullScreen=""
            height="100%"
            loading="lazy"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.872106026055!2d106.67670631081636!3d-6.280539561451891!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69fae1aa76936b%3A0xd36a9e0df2cd315f!2sUD.%20Langgeng%20Jaya!5e0!3m2!1sid!2sid!4v1768169416242!5m2!1sid!2sid"
            style={{
              border: 0,
              filter:
                "grayscale(1) brightness(0.7) sepia(0.2) hue-rotate(120deg)"
            }}
            width="100%"
          ></iframe>
        </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4">
                {t.location.title}
              </h4>

              <p className="text-slate-300 font-sans text-sm leading-relaxed">
                {t.location.address.map((line, i) => (
                  <span key={i}>
                    {line}
                    <br />
                  </span>
                ))}
              </p>
            </div>

            <div>
              <h4 className="text-gold font-bold uppercase tracking-widest text-[10px] mb-4">
                {t.contact.title}
              </h4>

              <p className="text-slate-300 font-sans text-sm leading-relaxed">
                {t.contact.email}
                <br />
                {t.contact.phone}
                <br />
                {t.contact.hours}
              </p>
            </div>
          </div>
          <div className="w-full border-2 border-gold p-2 mt-8 md:hidden ">

            <div className="flex items-center gap-3 w-full justify-center text-gold">
              <a href="https://instagram.com/ud.langgengjaya
" target="_blank" rel="noreferrer"
                className=" hover:text-silver-grey transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M7.75 2h8.5C19.55 2 22 4.45 22 7.75v8.5C22 19.55 19.55 22 16.25 22h-8.5C4.45 22 2 19.55 2 16.25v-8.5C2 4.45 4.45 2 7.75 2zm0 1.5A4.25 4.25 0 003.5 7.75v8.5A4.25 4.25 0 007.75 20.5h8.5a4.25 4.25 0 004.25-4.25v-8.5A4.25 4.25 0 0016.25 3.5h-8.5z" />
                  <path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 1.5a3.5 3.5 0 110 7 3.5 3.5 0 010-7z" />
                  <circle cx="17.5" cy="6.5" r="1" />
                </svg>
              </a>


              <a href="https://wa.me/6281225810176" target="_blank" rel="noreferrer"
                className=" hover:text-silver-grey transition-colors">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-6 fill-current"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.04 2a9.94 9.94 0 00-8.55 14.96L2 22l5.22-1.37A9.94 9.94 0 1012.04 2zm0 1.5a8.44 8.44 0 11-4.35 15.6l-.31-.18-3.1.81.83-3.02-.2-.31A8.44 8.44 0 0112.04 3.5z" />
                  <path d="M16.53 14.88c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.34-.8-.71-1.34-1.6-1.5-1.87-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.02-.22-.54-.44-.47-.61-.48h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29s.98 2.66 1.12 2.84c.14.18 1.93 2.95 4.68 4.14.65.28 1.16.45 1.56.57.65.21 1.25.18 1.72.11.53-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z" />
                </svg>
              </a>
            </div>
              <div className="block text-center text-[10px] text-gold font-bold uppercase tracking-widest pt-3">
                {t.copyright}
              </div>

          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
