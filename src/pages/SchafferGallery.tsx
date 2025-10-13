import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const SchafferGallery = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const images = [
    "https://farmtech.ro/img/2028.jpg",
    "https://farmtech.ro/img/2030_a.jpg",
    "https://farmtech.ro/img/2030.jpg",
    "https://farmtech.ro/img/2032.jpg",
    "https://farmtech.ro/img/2034.jpg",
    "https://farmtech.ro/img/2345T.jpg",
    "https://farmtech.ro/img/3550T.jpg",
    "https://farmtech.ro/img/4620.jpg",
    "https://farmtech.ro/img/5680T.jpg",
    "https://farmtech.ro/img/5680Z.jpg",
    "https://farmtech.ro/img/6680Z.jpg",
    "https://farmtech.ro/img/8620T.jpg",
    "https://farmtech.ro/img/9660T.jpg",
    "https://farmtech.ro/img/8600Z.jpg",
    "https://farmtech.ro/img/9640T.jpg",
    "https://farmtech.ro/img/4670Z.jpg",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Header Section */}
        <div className="w-full bg-gradient-to-b from-muted/50 to-background border-b border-border">
          <div className="container mx-auto px-4 py-12">
            <Button
              variant="ghost"
              onClick={() => navigate("/poze")}
              className="mb-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('poze.back')}
            </Button>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              SCHAFFER Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Descoperiți gama completă de încărcătoare SCHAFFER - mașini
              versatile și performante pentru toate nevoile dumneavoastră.
            </p>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="container mx-auto px-4 py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {images.map((image, index) => (
              <div
                key={index}
                className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
              >
                <img
                  src={image}
                  alt={`Schaffer ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default SchafferGallery;
