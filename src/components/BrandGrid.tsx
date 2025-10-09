import React from "react";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/contexts/LanguageContext";

interface Brand {
  name: string;
  category: string;
  badgeColor: string;
  link: string;
  image: string;
}

const BrandGrid = () => {
  const { t } = useLanguage();

  const brands: Brand[] = [
    {
      name: "Schaffer",
      category: t('brands.schaffer'),
      badgeColor: "bg-[#c62828] hover:bg-[#b71c1c]",
      link: "https://www.schaeffer.de/",
      image: "https://farmtech.ro/promotion/offerta/Schaeffer.webp"
    },
    {
      name: "Strautmann",
      category: t('brands.strautmann'),
      badgeColor: "bg-[#2e7d32] hover:bg-[#1b5e20]",
      link: "https://strautmann.com/",
      image: "https://farmtech.ro/promotion/offerta/Strautmann.webp"
    },
    {
      name: "Teagle",
      category: t('brands.teagle'),
      badgeColor: "bg-[#c62828] hover:bg-[#b71c1c]",
      link: "https://www.teagle.co.uk/en-us",
      image: "https://farmtech.ro/promotion/offerta/Teagle.webp"
    },
    {
      name: "Kotte Garant",
      category: t('brands.kotte'),
      badgeColor: "bg-[#1565c0] hover:bg-[#0d47a1]",
      link: "https://www.garant-kotte.de/",
      image: "https://farmtech.ro/promotion/offerta/Garant.webp"
    },
    {
      name: "Chiodi",
      category: t('brands.chiodi'),
      badgeColor: "bg-[#212121] hover:bg-[#000000]",
      link: "https://chioda-italy.com/",
      image: "https://farmtech.ro/promotion/offerta/Chioda.webp"
    },
    {
      name: "Goweil",
      category: t('brands.goweil'),
      badgeColor: "bg-[#1565c0] hover:bg-[#0d47a1]",
      link: "https://www.goeweil.com/en/product-world/",
      image: "https://farmtech.ro/promotion/offerta/Goweil.webp"
    },
    {
      name: "STP",
      category: t('brands.stp'),
      badgeColor: "bg-[#c62828] hover:bg-[#b71c1c]",
      link: "https://www.sip.si/",
      image: "https://farmtech.ro/promotion/offerta/SIP.webp"
    },
    {
      name: "Tehnos",
      category: t('brands.tehnos'),
      badgeColor: "bg-[#212121] hover:bg-[#000000]",
      link: "https://www.tehnos.si/en",
      image: "https://farmtech.ro/promotion/offerta/Tehnos.webp"
    },
    {
      name: "Tuchel",
      category: t('brands.tuchel'),
      badgeColor: "bg-[#1565c0] hover:bg-[#0d47a1]",
      link: "https://www.tuchel.com/en/company/philosophie",
      image: "https://farmtech.ro/promotion/offerta/tuchel.webp"
    },
    {
      name: "McConnel",
      category: t('brands.mcconnel'),
      badgeColor: "bg-[#212121] hover:bg-[#000000]",
      link: "https://www.mcconnel.com/",
      image: "https://farmtech.ro/promotion/offerta/McConnel.webp"
    },
    {
      name: "Murska",
      category: t('brands.murska'),
      badgeColor: "bg-[#f9a825] hover:bg-[#f57f17]",
      link: "https://murska.fi/en/",
      image: "https://farmtech.ro/promotion/offerta/Murska.webp"
    }
  ];

  return (
    <section className="py-16 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">{t('brands.title')}</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            {t('brands.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <a
              key={index}
              href={brand.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <Card 
                className="relative p-6 text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 h-full flex flex-col items-center justify-center overflow-hidden bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${brand.image})` }}
              >
                <div className="absolute inset-0 bg-background/90 backdrop-blur-sm"></div>
                <div className="relative z-10 flex flex-col items-center">
                  <button className={`${brand.badgeColor} text-white px-4 py-2 rounded font-semibold text-sm uppercase mb-4 transition-colors`}>
                    {brand.name}
                  </button>
                  <h3 className="text-xl font-bold mb-2">{brand.name}</h3>
                  <p className="text-muted-foreground text-sm">{brand.category}</p>
                </div>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandGrid;
