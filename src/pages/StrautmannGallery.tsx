import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const StrautmannGallery = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const images = [
    "https://farmtech.ro/img/strautmann/HQ-1750.jpg",
    "https://farmtech.ro/img/strautmann/HQ-1750_1.jpg",
    "https://farmtech.ro/img/strautmann/mega_vitesse_3401.jpg",
    "https://farmtech.ro/img/strautmann/sherpa140.jpg",
    "https://farmtech.ro/img/strautmann/smk2002.jpg",
    "https://farmtech.ro/img/strautmann/szk1802.jpg",
    "https://farmtech.ro/img/strautmann/vm-sf1702.jpg",
    "https://farmtech.ro/img/strautmann/vm3101.jpg",
    "https://farmtech.ro/img/strautmann/vs.jpg",
    "https://farmtech.ro/img/strautmann/vs1805.jpg",
    "https://farmtech.ro/img/strautmann/zelon%202901.jpg",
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
              STRAUTMANN Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Descoperiți gama completă de echipamente STRAUTMANN - soluții profesionale pentru agricultură modernă.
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
                  alt={`Strautmann ${index + 1}`}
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

export default StrautmannGallery;
