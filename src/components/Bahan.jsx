import React from "react";

const Bahan = ({ text, lang }) => {
  const content = text[lang];

  return (
    <section className="py-10 md:py-32 bg-background-light" id="materials">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex flex-col md:flex-row gap-20 items-center">

          {/* Text */}
          <div className="w-full md:w-1/2 space-y-12">
            <div>
              <span className="text-gold font-bold uppercase tracking-widest text-[10px]">
                {content.badge}
              </span>
              <h2 className="text-5xl font-bold mt-4 text-charcoal leading-tight">
                {content.title}
              </h2>
              <p className="text-silver-grey font-sans mt-6 leading-relaxed">
                {content.description}
              </p>
            </div>

            <div className="space-y-8">
              {content.items.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <span className="material-symbols-outlined text-gold">
                    {item.icon}
                  </span>
                  <div>
                    <h4 className="font-bold text-lg text-charcoal">{item.title}</h4>
                    <p className="text-sm text-silver-grey font-sans mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Images */}
          <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
            <div className="h-80 rounded-sm overflow-hidden shadow-lg">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-ymI3fZXyqRpSn0j3UJEglJ4X6h8bZhWkI6engzNGe2oMdKBCaSZz_7PdrVUYIZ9HeBdErII_LWCQtQUHO4JMgSpNpe4QqTVE_scwxx5P6AEhz8ckCLeQJlznVtqbebbkeEFATREZSb5DC0vms-3JRnaKsW4CihRRgzLjY63a7kw1ROsMLci-VLBsUUJZRELRWeLcBVZHUsFqlPAg6bw7aHdL4iI8fufBhV8h85rY7Ky-4LKYzQG19gb6r0G4FCkUyTLf_7nkR7M"
                alt="Wood Texture"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="h-80 rounded-sm overflow-hidden shadow-lg mt-12">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDegd_-CYCS9auJ9j6WqgFPMudfAyDSgeqIfyLog8u9NfmFcKYTRpGhUv5b1p5ELZPO7_spPhyjNHgxssef-WgIbJKsCSN6OPQnGP2fYR7zJKQxp1zNkNcM2m99ukcLRG_RtHY00ScMsSquzg5pnKKpdZ6VoAmDqwg8GjONEu2x-ttBE5BxFa_rgs7XNP36GLyITamfP6HNMdCAzcq0NQFY6coOF6eAPG_wZO3JvG0Crzmk-dtAxaFBhtfLtFJzaWt58d2jqPFhuCc"
                alt="Aluminum Detail"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Bahan;
