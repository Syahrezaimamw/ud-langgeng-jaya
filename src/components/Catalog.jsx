import React, { useState, useMemo } from "react";

const Catalog = ({ text, lang }) => {
  const content = text[lang];

  const LIMIT = 6;
  const [showAll, setShowAll] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  // Filter items berdasarkan activeFilter
  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return content.items;
    if (activeFilter === "kitchen")
      return content.items.filter(item => item.tipe === "Kitchen Set");
    if (activeFilter === "furniture")
      return content.items.filter(item => item.tipe !== "Kitchen Set");
    return content.items;
  }, [activeFilter, content.items]);

  const displayedItems = showAll ? filteredItems : filteredItems.slice(0, LIMIT);

  return (
    <section
      id="portfolio"
      aria-labelledby="catalog-title"
      aria-describedby="catalog-desc"
      className="
        bg-thematic-joinery
        bg-[length:600px_600px]
        bg-center
        bg-repeat
        relative py-28
        border-y border-gray-100
        overflow-hidden
      "
    >
      {/* Background Overlay */}
      <div
        className="absolute inset-0 bg-bookmatch-overlay pointer-events-none opacity-40"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        {/* ================= HEADER ================= */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20 gap-6">
          <div>
            <span
              id="catalog-desc"
              className="text-muted-walnut font-bold uppercase tracking-widest text-[10px]"
            >
              {content.badge}
            </span>

            <h2
              id="catalog-title"
              className="text-4xl font-bold mt-4 text-charcoal"
            >
              {content.title}
            </h2>
          </div>

          {/* ================= FILTER ================= */}
          <nav
            aria-label="Filter katalog produk"
            className="flex gap-1 bg-white/80 backdrop-blur-xl p-1.5 rounded-full border border-gray-300/40 shadow-sm"
          >
            {[
              { key: "all", label: content.filters.all },
              { key: "kitchen", label: content.filters.kitchen },
              { key: "furniture", label: content.filters.furniture } // <-- pastikan key ini sama dengan logika useMemo
            ].map((btn) => (
              <button
                key={btn.key}
                type="button"
                aria-pressed={activeFilter === btn.key}
                onClick={() => {
                  setActiveFilter(btn.key);
                  setShowAll(false);
                }}
                className={`
                  text-[10px] font-bold uppercase tracking-widest
                  px-6 py-2 rounded-full
                  transition-all duration-300 ease-out
                  ${activeFilter === btn.key
                    ? "bg-charcoal text-white shadow-md scale-105"
                    : "text-silver-grey hover:text-charcoal hover:bg-white"
                  }
                `}
              >
                {btn.label}
              </button>
            ))}
          </nav>
        </header>

        {/* ================= CATALOG ITEMS ================= */}
        <ol
          className="columns-1 md:columns-2 lg:columns-3 gap-10 space-y-10"
          aria-label="Daftar produk dan portfolio"
        >
          {displayedItems.map((item, index) => (
            <li
              key={index}
              className="
                break-inside-avoid
                relative
                group
                cursor-pointer
                bg-white
                overflow-hidden
                rounded-md
                shadow-portfolio
                hover:shadow-[0_35px_80px_-20px_rgba(0,0,0,0.18)]
                transition-all duration-500
                transform hover:-translate-y-2
              "
            >
              <article itemScope itemType="https://schema.org/Product">
                {/* Image */}
                <div className="relative overflow-hidden">
                  <img
                    src={item.img}
                    alt={`${item.title} - ${item.tipe}`}
                    loading="lazy"
                    itemProp="image"
                    className="
    w-full h-[250px] object-cover
    grayscale-0 md:grayscale
    scale-100 md:scale-105
    group-hover:scale-100
    md:group-hover:grayscale-0
    transition-all duration-700
  "
                  />

                </div>

                {/* Content */}
                <div className="p-8 min-h-[222px] bg-white relative">
                  <span className="text-[10px] text-silver-grey uppercase tracking-widest" itemProp="category">
                    {item.tipe}
                  </span>

                  <h3 className="text-xl font-bold mt-2 text-charcoal" itemProp="name">
                    {item.title}
                  </h3>

                  <p className="text-sm text-silver-grey font-sans mt-3" itemProp="description">
                    {item.description}
                  </p>

                  {/* ===== Structured data minimal ===== */}
                  <div itemProp="offers" itemScope itemType="https://schema.org/Offer">
                    <meta itemProp="price" content={item.price} />
                    <meta itemProp="priceCurrency" content="IDR" />
                    <link itemProp="availability" href="https://schema.org/InStock" />
                  </div>
                </div>
              </article>

            </li>
          ))}
        </ol>

        {/* ================= SHOW MORE ================= */}
        {filteredItems.length > LIMIT && (
          <div className="mt-20 text-center">
            <button
              type="button"
              onClick={() => setShowAll(!showAll)}
              aria-expanded={showAll}
              className="
                text-xs font-bold uppercase tracking-widest
                text-charcoal
                border-b-2 border-charcoal
                pb-1
                hover:text-muted-walnut
                hover:border-muted-walnut
                transition-all
              "
            >
              {showAll ? content.d1 : content.d2}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Catalog;
