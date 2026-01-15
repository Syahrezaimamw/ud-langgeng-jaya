import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Process from "./components/Process";
import Catalog from "./components/Catalog";
import Bahan from "./components/Bahan";
import Footer from "./components/Footer";
import Kami from "./components/Kami";
// ========Gamabr catalog========
import kitchen1 from "./assets/images/kitchenset1.jpg";
import kitchen2 from "./assets/images/kitchen2.png";
import kitchen3 from "./assets/images/kitchen3.png";
import base from "./assets/images/base.png";
import display1 from "./assets/images/display1.png";
import display from "./assets/images/display.jpg";
import kabinet from "./assets/images/kabinet.png";
import kabniet2 from "./assets/images/kabniet2.png";
import pintu from "./assets/images/pintu.png";
import meja from "./assets/images/meja.png";
import tralis from "./assets/images/tralis.png";

const App = () => {
  useEffect(() => {
    // Tailwind config (CDN style)


    // Navbar scroll logic
    const handleScroll = () => {
      const nav = document.getElementById("main-nav");
      if (!nav) return;

      if (window.pageYOffset > 50) {
        nav.classList.add("nav-scrolled");
        nav.classList.remove("py-6");
        nav.classList.add("py-4");
      } else {
        nav.classList.remove("nav-scrolled");
        nav.classList.add("py-6");
        nav.classList.remove("py-4");
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const [lang, setLang] = useState("id");

  const toggleLanguage = () => {
    setLang((prev) => (prev === "id" ? "en" : "id"));
  };

 const textnav = {
  id: {
    home: "Beranda",
    process: "Proses",
    portfolio: "Hasil Pengerjaan",
    materials: "Bahan-bahan",
    button: "ENG",
  },
  en: {
    home: "Home",
    process: "Process",
    portfolio: "Portfolio",
    materials: "Materials",
    button: "ID",
  },
};

  const texthero = {
    id: {
      tagline: "Bengkel Kusen & Furnitur",
      title: "Membangun Ruang Hidup Minimalis dan Modern",
      description:
        "Solusi interior kayu dan aluminium arsitektural yang dibuat dengan presisi. Kami memadukan keahlian pertukangan kayu tradisional dengan desain industri modern.",
      cta: "Jelajahi Hasil",
    },
    en: {
      tagline: "Frame & Furniture Workshop",
      title: "Building Minimalist and Modern Living Space",
      description:
        "Precision-crafted architectural wood and aluminum interior solutions. We combine traditional carpentry skills with modern industrial design.",
      cta: "Explore Projects",
    },
  };
  const textprocess = {
    id: {
      badge: "Mulai Memesan",
      title: "Proses Pemesanan",
      steps: [
        {
          title: "Diskusi",
          description:
            "Memahami visi, kebutuhan ruang, dan preferensi material Anda melalui dialog yang mendalam dan terarah."
        },
        {
          title: "Desain",
          description:
            "Pembuatan ilustrasi teknis serta visualisasi desain untuk memastikan setiap detail selaras dengan konsep interior Anda."
        },
        {
          title: "Pembuatan",
          description:
            "Proses produksi dilakukan di bengkel kami menggunakan material berkualitas dan standar pengerjaan yang presisi."
        },
        {
          title: "Pemasangan",
          description:
            "Perakitan di lokasi oleh tim profesional untuk memastikan kekuatan struktur dan hasil akhir yang sempurna."
        }
      ]
    },
    en: {
      badge: "Start Ordering",
      title: "Ordering Process",
      steps: [
        {
          title: "Consultation",
          description:
            "Understanding your vision, spatial requirements, and material preferences through in-depth discussions."
        },
        {
          title: "Design",
          description:
            "Creating technical drawings and visual concepts to ensure every detail aligns with your interior design."
        },
        {
          title: "Production",
          description:
            "Crafting the approved design in our workshop using high-quality materials and precise workmanship."
        },
        {
          title: "Installation",
          description:
            "Professional on-site installation to ensure structural integrity and a flawless final result."
        }
      ]
    }
  };
 const textcatalog = {
  id: {
    badge: "Portfolio",
    title: "Hasil Pengerjaan",
    d1: "Lihat Sedikit",
    d2: "Lihat Semua",
    filters: {
      all: "Semua",
      kitchen: "Dapur",
      furniture: "Furnitur",
    },
    items: [
      {
        img: kitchen1,
        tipe: "Kitchen Set",
        title: "Kitchen Set Industrial Kayu & Mint",
        description:
          "Kitchen Set dbergaya industrial yang menggabungkan material tahan lama.",
                           price:"12000000"

      },
      {
        img: base,
        tipe: "Display Stand",
        title: "Booth Modern ",
        description:
          "Konter booth komersial dengan desain terbuka dan pencahayaan neon merah doff",
            price : "8000000"
      },
      {
        img: kitchen2,
        tipe: "Kitchen Set",
        title: "Kitchen Set Sudut Putih Bersih",
        description:
          "Desain letter L yang optimal, backsplash mozaik, menciptakan dapur modern dan rapi.",
                         price:"12000000"

      },
      {
        img: kitchen3,
        tipe: "Kitchen Set",
        title: "Kitchen Set Minimalis Modern",
        description:
          "Satu set dapur minimalis dengan finishing mengkilap yang bersih dan elegan.",
         price:"12000000"
      },
      {
        img: display,
        tipe: "Display Stand",
        title: "Meja Kasir / Barista Retro",
        description:
          "Meja layanan unik dengan aksen lengkung (arch) dan pencahayaan hangat.",
          price:"8000000"
      },
      {
        img: display1,
        tipe: "Kios",
        title: "Kios Simetris Minimalis",
        description:
          "Rak dinding dan ornamen kayu minimalis dengan susunan simetris yang menarik.",
          price:"6000000"
      },
      {
        img: kabinet,
        tipe: "Kabinet",
        title: "Kabinet Bawah Tangga Modern",
        description:
          "Solusi penyimpanan cerdas di bawah tangga, desain kayu modern minimalis.",
         price:"6000000",
      },
      {
        img: kabniet2,
        tipe: "Kabinet",
        title: "Kabinet Bawah Tangga Klasik",
        description:
          "Solusi penyimpanan cerdas di bawah tangga, desain kayu serat.",
         price:"7000000",
      },
      {
        img: pintu,
        tipe: "Furniture",
        title: "Kusen Pintu Jendela Kayu Solid",
        description:
          "Bahan kayu mentah berkualitas tinggi, siap finishing, untuk konstruksi rumah/bangunan.",
        price:"800000"
      },
      {
        img: meja,
        tipe: "Furniture",
        title: "Meja Bundar Kayu Klasik",
        description:
          "Meja kayu finishing glossy cokelat elegan, cocok untuk ruang makan mewah.",
         price:"500000",
      },
      {
        img: tralis,
        tipe: "Teralis",
        title: "Sekat Ruangan Industrial",
        description:
          "Pembatas ruangan besi hitam minimalis, cocok untuk kafe dan kantor.",
           price:"5000000",
      },
    ]
  },

 en: {
  badge: "Portfolio",
  title: "Selected Works",
  d1: "Show Less",
  d2: "View More",
  filters: {
    all: "All",
    kitchen: "Kitchen",
    furniture: "Furniture",
  },
  items: [
    {
      img: kitchen1,
      tipe: "Kitchen Set",
      title: "Industrial Wood & Mint Kitchen Set",
      description:
        "An industrial-style kitchen set combining durable materials with a distinctive modern color accent.",
                     price:"12000000"

    },
    {
      img: base,
      tipe: "Display Stand",
      title: "Modern Commercial Booth",
      description:
        "An open-concept commercial booth counter featuring a minimalist layout and matte red neon lighting.",
                  price : "8000000"

    },
    {
      img: kitchen2,
      tipe: "Kitchen Set",
      title: "Clean White L-Shaped Kitchen Set",
      description:
        "An efficient L-shaped kitchen design with mosaic backsplash, creating a clean and modern cooking space.",
                        price:"12000000"

    },
    {
      img: kitchen3,
      tipe: "Kitchen Set",
      title: "Modern Minimalist Kitchen Set",
      description:
        "A complete minimalist kitchen set with glossy finishing for a clean and elegant appearance.",
                   price:"12000000"

    },
    {
      img: display,
      tipe: "Display Stand",
      title: "Retro Cashier / Barista Counter",
      description:
        "A unique service counter with curved arch details and warm ambient lighting.",
          price:"8000000"

    },
    {
      img: display1,
      tipe: "Kios",
      title: "Symmetrical Minimalist Kiosk",
      description:
        "Minimalist wooden wall shelving and ornaments arranged symmetrically for a visually balanced look.",
          price:"6000000"

    },
    {
      img: kabinet,
      tipe: "Kabinet",
      title: "Modern Under-Stair Storage Cabinet",
      description:
        "A smart under-stair storage solution featuring modern wooden design and clean lines.",
         price:"6000000",

    },
    {
      img: kabniet2,
      tipe: "Kabinet",
      title: "Clasic Under-Stair Wooden Cabinet",
      description:
        "A practical under-stair storage cabinet with visible wood grain for a natural interior touch.",
         price:"7000000",
    },
    {
      img: pintu,
      tipe: "Furniture",
      title: "Solid Wood Door & Window Frames",
      description:
        "High-quality raw solid wood materials prepared for finishing, ideal for residential and commercial construction.",
        price:"800000"
    },
    {
      img: meja,
      tipe: "Furniture",
      title: "Classic Round Wooden Table",
      description:
        "A classic round wooden table with elegant brown glossy finishing, perfect for luxury dining spaces.",
         price:"500000",
    },
    {
      img: tralis,
      tipe: "Teralis",
      title: "Industrial Room Divider",
      description:
        "Minimalist black metal room partition, ideal for cafés, offices, and modern interiors.",
          price:"5000000",
    },
  ]
}

};

  const textmaterials = {
    id: {
      badge: "Esensi",
      title: "Kurasi Material Unggul",
      description:
        "Kualitas adalah fondasi pekerjaan kami. Kami menggunakan kayu terbaik dan paduan aluminium presisi tinggi untuk memastikan daya tahan jangka panjang.",
      items: [
        {
          icon: "architecture",
          title: "Aluminium Industri",
          description:
            "Rangka ringan, tahan korosi, dan fleksibel untuk berbagai kebutuhan arsitektur modern."
        },
        {
          icon: "forest",
          title: "Kayu Pilihan",
          description:
            "Kayu diseleksi secara ketat untuk memastikan kekuatan struktur dan keindahan serat alami."
        }
      ]
    },

    en: {
      badge: "Essence",
      title: "Superior Material Curation",
      description:
        "Quality is the foundation of our work. We source premium timber and high-precision aluminum alloys to ensure long-lasting durability.",
      items: [
        {
          icon: "architecture",
          title: "Industrial Aluminum",
          description:
            "Lightweight, corrosion-resistant, and highly adaptable framing for modern architecture."
        },
        {
          icon: "forest",
          title: "Hand-Selected Wood",
          description:
            "Carefully selected timber to deliver structural strength and rich natural aesthetics."
        }
      ]
    }
  };

  const textfooter = {
    id: {
      description:
        "Bengkel kusen yang mengkhususkan diri dalam pembuatan pintu, jendela, furnitur custom, dan kitchen set. Berbasis di Indonesia, melayani pelanggan dengan kualitas terbaik sejak tahun 2005.",

      copyright:
        "© 2024 UD Langgeng Jaya. Kusen Furniture Kayu & Aluminium.",
      since:
        "UD Langgeng Jaya — Berdiri sejak 2012",

      location: {
        title: "Tempat Kami",
        address: [
          "Jl. Lengkong Wetan",
          "Parigi, Kec. Serpong",
          "Tangerang Selatan, Banten 15310",
        ],
      },

      contact: {
        title: "Info Kontak",
        email: "langgengjayakusen@gmail.com",
        phone: "+62 812-2581-0176",
        hours: "Sen – Sab: 08:00 – 17:00",
      },
    },

    en: {
      description:
        "A joinery workshop specializing in doors, windows, custom furniture, and kitchen sets. Based in Indonesia, delivering premium craftsmanship since 2005.",

      copyright:
        "© 2024 UD Langgeng Jaya. Wooden & Aluminum Furniture Frames.",
         since:
        "UD Langgeng Jaya — Established since 2012",

      location: {
        title: "Our Location",
        address: [
          "Jl. Lengkong Wetan",
          "Parigi, Serpong District",
          "South Tangerang, Banten 15310",
        ],
      },

      contact: {
        title: "Contact Information",
        email: "langgengjayakusen@gmail.com",
        phone: "+62 812-2581-0176",
        hours: "Mon – Sat: 08:00 – 17:00",
      },
    },
  };
 const textkami = {
  id: [
    {
      title: "Pengalaman Bertahun-tahun",
      description:
        "Kami telah menangani berbagai proyek joinery dan aluminium dengan standar tinggi.",
    },
    {
      title: "Material Berkualitas",
      description:
        "Menggunakan kayu dan aluminium pilihan dengan proses finishing profesional.",
    },
    {
      title: "Desain Custom",
      description:
        "Setiap produk dirancang sesuai kebutuhan dan karakter ruang Anda.",
    },
  ],
  en: [
    {
      title: "Years of Experience",
      description:
        "We have handled various joinery and aluminum projects with high standards.",
    },
    {
      title: "Premium Materials",
      description:
        "Using selected wood and aluminum with professional finishing processes.",
    },
    {
      title: "Custom Design",
      description:
        "Every product is tailored to your needs and the character of your space.",
    },
  ],
};
 const productJsonLD = textcatalog[lang].items.map((item) => ({
    "@context": "https://schema.org",
    "@type": "Product",
    "name": item.title,
    "image": item.img,
    "description": item.description,
    "category": item.tipe,
    "offers": {
      "@type": "Offer",
      "price": Number(item.price),
      "priceCurrency": "IDR",
      "availability": "https://schema.org/InStock"
    }
  }));
 return (
 <>
      {/* ===== SEO HEAD ===== */}
      <Helmet>
        <title>
          {lang === "id"
            ? "UD Langgeng Jaya | Jasa Pembuatan Kusen, Pintu, Jendela, Furniture Kayu & Aluminium"
            : "UD Langgeng Jaya | Services for Making Frames, Doors, Windows, Wood & Aluminum Furniture"}
        </title>

        <meta
          name="description"
          content={
            lang === "id"
              ? "UD Langgeng Jaya melayani pembuatan kusen, pintu, jendela, kitchen set, dan furniture kayu & aluminium."
              : "UD Langgeng Jaya provides custom doors, windows, kitchen sets, and wood & aluminum furniture."
          }
        />

        <link rel="canonical" href="https://www.udlanggengjaya.my.id/" />

        {/* JSON-LD Produk */}
        {productJsonLD.map((product, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(product) }}
          />
        ))}
      </Helmet>

      {/* ===== UI ===== */}
      <div className="bg-background-light font-display text-charcoal antialiased">
        <Navbar toggleLanguage={toggleLanguage} text={textnav} lang={lang} />
        <Hero text={texthero} lang={lang} />
        <Kami text={textkami} lang={lang} />
        <Process text={textprocess} lang={lang} />
        <Catalog text={textcatalog} lang={lang} />
        <Bahan text={textmaterials} lang={lang} />
        <Footer text={textfooter} lang={lang} />
      </div>
    </>
);

};

export default App;
