import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";

const Poze = () => {
  const { t } = useLanguage();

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
    {
      name: "McConnel",
      image: "https://farmtech.ro/promotion/offerta/McConnel.webp",
    },
    {
      name: "Murska",
      image: "https://farmtech.ro/promotion/offerta/Murska.webp",
    },
    {
      name: "Tehnos",
      image: "https://farmtech.ro/promotion/offerta/Tehnos.webp",
    },
    {
      name: "Tuchel",
      image: "https://farmtech.ro/promotion/offerta/tuchel.webp",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Poze
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Galerie foto cu echipamentele și brandurile noastre
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleries.map((gallery, index) => (
              <Card
                key={index}
                className="group overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <CardContent className="p-0 relative aspect-video">
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundImage: `url(${gallery.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end">
                    <h3 className="text-2xl font-bold p-6 text-foreground">
                      {gallery.name}
                    </h3>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Poze;
