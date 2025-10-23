import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import constructionImage from "@/assets/construction-equipment.jpg";

const ConstructionLoaders = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const constructionLoaders = [
    {
      model: "2345 T",
      power: "33 kW (45 CP)",
      weight: "3300kg / cab 3600kg",
      height: "2.880 mm",
      description: "Încărcător telescopic compact, ideal pentru spații restrânse"
    },
    {
      model: "2345 T SLT",
      power: "33 KW (45 CP)",
      weight: "3300 KG",
      height: "3750 mm",
      description: "Versiune Super Light Telescopic pentru înălțimi mari"
    },
    {
      model: "3550 T",
      power: "37 KW (50 CP)",
      weight: "4200 kg / cab 4400 kg",
      height: "3850 mm",
      description: "Echilibru perfect între putere și manevrabilitate"
    },
    {
      model: "3550 T SLT",
      power: "37 kW (50 CP)",
      weight: "4200 kg",
      height: "3850 mm",
      description: "Performanță superioară la înălțimi mari"
    },
    {
      model: "5680 T",
      power: "55 kW (75 CP)",
      weight: "4900kg / cab 5100kg",
      height: "4250 MM",
      description: "Putere mare pentru aplicații intensive"
    },
    {
      model: "6680 T",
      power: "55 kW (75 CP)",
      weight: "6000 kg",
      height: "4900 mm",
      description: "Capacitate de ridicare excepțională"
    },
    {
      model: "8620 T",
      power: "75 kW (102 CP)",
      weight: "7050 kg / 7950 kg",
      height: "5200 mm",
      description: "Performanță profesională pentru lucrări dificile"
    },
    {
      model: "9640 T",
      power: "100 kW (136 CP)",
      weight: "9700 kg",
      height: "5400 MM",
      description: "Putere maximă pentru aplicații de construcții heavy-duty"
    },
    {
      model: "9660 T",
      power: "115 kW (157 CP)",
      weight: "13000 kg",
      height: "6100 MM",
      description: "Top de gamă - capacitate și performanță extreme"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-8">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/incarcatoare')}
                className="text-foreground hover:text-primary"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.back')}
              </Button>
            </div>
            
            <div className="text-center animate-fade-in mb-12">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                Sectorul Construcțiilor
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Încărcătoare articulate telescopice SCHÄFFER pentru aplicații intensive în construcții
              </p>
            </div>

            <div className="mb-16 animate-scale-in">
              <div className="relative rounded-2xl overflow-hidden shadow-hero">
                <img
                  src={constructionImage}
                  alt="SCHÄFFER Construction Loaders"
                  className="w-full h-64 md:h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
                  <div className="p-8 text-white">
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">
                      Încărcătoare Telescopice
                    </h3>
                    <p className="text-white/90">
                      Soluții profesionale pentru sectorul construcțiilor
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {constructionLoaders.map((loader, index) => (
                <Card key={loader.model} className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <Badge className="mb-4 bg-destructive text-destructive-foreground font-semibold">
                      {loader.model}
                    </Badge>
                    
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth">
                      Încărcător Telescopic {loader.model}
                    </h3>
                    
                    <p className="text-sm text-muted-foreground mb-4">
                      {loader.description}
                    </p>
                    
                    <div className="space-y-3">
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                        <div className="flex-1">
                          <span className="font-semibold text-foreground">Motor:</span>
                          <span className="text-muted-foreground ml-2">{loader.power}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                        <div className="flex-1">
                          <span className="font-semibold text-foreground">Masă utilaj:</span>
                          <span className="text-muted-foreground ml-2">{loader.weight}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-2">
                        <div className="w-2 h-2 bg-primary rounded-full mt-1.5 flex-shrink-0" />
                        <div className="flex-1">
                          <span className="font-semibold text-foreground">Înălțime de ridicare:</span>
                          <span className="text-muted-foreground ml-2">{loader.height}</span>
                        </div>
                      </div>
                    </div>
                    
                    <Button 
                      variant="outline" 
                      className="w-full mt-6"
                      onClick={() => navigate('/contact')}
                    >
                      Solicită Ofertă
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Solicită o Ofertă Personalizată
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Echipa noastră vă stă la dispoziție pentru consultanță și oferte personalizate
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="modern" 
                size="lg"
                onClick={() => navigate('/contact')}
              >
                {t('common.contact')}
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open('tel:+40123456789')}
              >
                {t('common.call_now')}
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ConstructionLoaders;
