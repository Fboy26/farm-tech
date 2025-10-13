import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";

const Poze = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const brandLogos = [
    {
      name: "Strautmann",
      image: "https://farmtech.ro/promotion/offerta/Strautmann.webp",
    },
    {
      name: "Teagle",
      image: "https://farmtech.ro/promotion/offerta/Teagle.webp",
    },
    {
      name: "Garant",
      image: "https://farmtech.ro/promotion/offerta/Garant.webp",
    },
    {
      name: "Chioda",
      image: "https://farmtech.ro/promotion/offerta/Chioda.webp",
    },
    {
      name: "Goweil",
      image: "https://farmtech.ro/promotion/offerta/Goweil.webp",
    },
    {
      name: "SIP",
      image: "https://farmtech.ro/promotion/offerta/SIP.webp",
    },
    {
      name: "Tehnos",
      image: "https://farmtech.ro/promotion/offerta/Tehnos.webp",
    },
    {
      name: "Tuchel",
      image: "https://farmtech.ro/promotion/offerta/tuchel.webp",
    },
    {
      name: "McConnel",
      image: "https://farmtech.ro/promotion/offerta/McConnel.webp",
    },
    {
      name: "Murska",
      image: "https://farmtech.ro/promotion/offerta/Murska.webp",
    },
  ];

  const galleries = [
    {
      name: "Schaffer",
      image: "https://farmtech.ro/promotion/offerta/Schaeffer.webp",
    },
    {
      name: "Strautmann",
      image: "https://farmtech.ro/promotion/offerta/Strautmann.webp",
    },
    {
      name: "Teagle",
      image: "https://farmtech.ro/promotion/offerta/Teagle.webp",
    },
    {
      name: "Goweil",
      image: "https://farmtech.ro/promotion/offerta/Goweil.webp",
    },
    {
      name: "SIP",
      image: "https://farmtech.ro/promotion/offerta/SIP.webp",
    },
    {
      name: "Chioda",
      image: "https://farmtech.ro/promotion/offerta/Chioda.webp",
    },
    {
      name: "Garant",
      image: "https://farmtech.ro/promotion/offerta/Garant.webp",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Brand Logos Banner */}
        <div className="w-full bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {brandLogos.map((brand, index) => (
                <div
                  key={index}
                  className="relative aspect-[2/1] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105 group"
                >
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${brand.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 via-transparent to-transparent flex items-end justify-center">
                    <span className="text-base md:text-lg font-bold p-3 text-foreground drop-shadow-lg">
                      {brand.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Photos Section */}
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-12">{t('poze.title')}</h1>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {galleries.map((gallery, index) => (
              <div
                key={index}
                onClick={() => {
                  if (gallery.name === "Schaffer") {
                    navigate("/poze/schaffer");
                  } else if (gallery.name === "Strautmann") {
                    navigate("/poze/strautmann");
                  } else if (gallery.name === "Teagle") {
                    navigate("/poze/teagle");
                  } else if (gallery.name === "Goweil") {
                    navigate("/poze/goweil");
                  } else if (gallery.name === "SIP") {
                    navigate("/poze/sip");
                  } else if (gallery.name === "Chioda") {
                    navigate("/poze/chioda");
                  } else if (gallery.name === "Garant") {
                    navigate("/poze/garant");
                  }
                }}
                className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
              >
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundImage: `url(${gallery.image})` }}
                />
                <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-background/80 to-transparent p-3">
                  <span className="text-sm font-bold text-foreground">
                    {gallery.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Poze;
