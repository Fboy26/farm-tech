import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

const ChiodaGallery = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const images = [
    "https://farmtech.ro/promotion/tb/chioda/Chioda.png",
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
              CHIODA Gallery
            </h1>
            <p className="text-lg text-muted-foreground max-w-3xl">
              Descoperiți gama completă de echipamente CHIODA - tehnologie italiană de calitate superioară.
            </p>
          </div>
        </div>

        {/* Documentation Section */}
        <div className="container mx-auto px-4 py-8">
          <div className="bg-muted/30 rounded-lg p-6 border border-border">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <FileText className="h-6 w-6" />
              Documentație
            </h2>
            <a
              href="https://farmtech.ro/promotion/tb/chioda/Chioda%20CD%208.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div className="relative aspect-[4/3] rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group max-w-md">
                <img
                  src="https://farmtech.ro/promotion/tb/chioda/Chioda.png"
                  alt="Chioda CD 8 - Catalog PDF"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent flex items-end justify-center p-4">
                  <span className="text-lg font-bold text-foreground drop-shadow-lg flex items-center gap-2">
                    <FileText className="h-5 w-5" />
                    Chioda CD 8 - Catalog PDF
                  </span>
                </div>
              </div>
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ChiodaGallery;
