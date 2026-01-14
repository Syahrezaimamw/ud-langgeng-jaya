import React from "react";

const Bahan = ({ text, lang }) => {
  const content = text[lang];

  return (
    <section
      id="materials"
      aria-labelledby="materials-title"
      aria-describedby="materials-desc"
      className="py-10 md:py-32 bg-background-light"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row gap-20 items-center">

          {/* ================= TEXT ================= */}
          <div className="w-full md:w-1/2 space-y-12">

            <header>
              <span className="text-gold font-bold uppercase tracking-widest text-[10px]">
                {content.badge}
              </span>

              <h2
                id="materials-title"
                className="text-5xl font-bold mt-4 text-charcoal leading-tight"
              >
                {content.title}
              </h2>

              <p
                id="materials-desc"
                className="text-silver-grey font-sans mt-6 leading-relaxed"
              >
                {content.description}
              </p>
            </header>

            {/* ================= MATERIAL LIST ================= */}
            <ul
              className="space-y-8"
              aria-label="Daftar bahan yang digunakan"
            >
              {content.items.map((item, index) => (
                <li key={index} className="flex gap-6">
                  <span
                    className="material-symbols-outlined text-gold"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>

                  <div>
                    <h3 className="font-bold text-lg text-charcoal">
                      {item.title}
                    </h3>
                    <p className="text-sm text-silver-grey font-sans mt-1">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* ================= IMAGES ================= */}
          <div
            className="w-full md:w-1/2 grid grid-cols-2 gap-4"
            aria-label="Contoh material kayu dan aluminium"
          >
            <figure className="h-80 rounded-sm overflow-hidden shadow-lg">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-ymI3fZXyqRpSn0j3UJEglJ4X6h8bZhWkI6engzNGe2oMdKBCaSZz_7PdrVUYIZ9HeBdErII_LWCQtQUHO4JMgSpNpe4QqTVE_scwxx5P6AEhz8ckCLeQJlznVtqbebbkeEFATREZSb5DC0vms-3JRnaKsW4CihRRgzLjY63a7kw1ROsMLci-VLBsUUJZRELRWeLcBVZHUsFqlPAg6bw7aHdL4iI8fufBhV8h85rY7Ky-4LKYzQG19gb6r0G4FCkUyTLf_7nkR7M"
                alt="Tekstur kayu berkualitas untuk furniture dan kitchen set"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <figcaption className="sr-only">
                Material kayu solid berkualitas tinggi
              </figcaption>
            </figure>

            <figure className="h-80 rounded-sm overflow-hidden shadow-lg mt-12">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDegd_-CYCS9auJ9j6WqgFPMudfAyDSgeqIfyLog8u9NfmFcKYTRpGhUv5b1p5ELZPO7_spPhyjNHgxssef-WgIbJKsCSN6OPQnGP2fYR7zJKQxp1zNkNcM2m99ukcLRG_RtHY00ScMsSquzg5pnKKpdZ6VoAmDqwg8GjONEu2x-ttBE5BxFa_rgs7XNP36GLyITamfP6HNMdCAzcq0NQFY6coOF6eAPG_wZO3JvG0Crzmk-dtAxaFBhtfLtFJzaWt58d2jqPFhuCc"
                alt="Detail aluminium presisi untuk rangka dan finishing"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <figcaption className="sr-only">
                Material aluminium tahan lama dan presisi
              </figcaption>
            </figure>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Bahan;
