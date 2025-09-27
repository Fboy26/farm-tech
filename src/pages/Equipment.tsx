import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Wrench, Shield, Award, CheckCircle, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import hayEquipment from "@/assets/hay-equipment.jpg";
import cerealEquipment from "@/assets/cereal-equipment.jpg";
import constructionEquipment from "@/assets/construction-equipment.jpg";
import telescopicLoader from "@/assets/telescopic-loader.jpg";
import multiuseLoader from "@/assets/multiuse-loader.jpg";
import wheelLoader from "@/assets/wheel-loader.jpg";

const Equipment = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  // Generate high-quality equipment images
  const equipmentImages = {
    hay: hayEquipment,
    cereals: cerealEquipment,
    construction: constructionEquipment,
    telescopic: telescopicLoader,
    multiuse: multiuseLoader,
    wheel: wheelLoader
  };
  
  const mainCategories = [
    {
      title: t('equipment.hay.title'),
      description: t('equipment.hay.description'),
      image: equipmentImages.hay,
      category: "hay",
      features: [
        "Cositori rotative cu lame de precizie",
        "Andainătoare cu sistem de suspensie", 
        "Balotiere pentru baloți rotunzi și pătrati",
        "Sisteme de uscare naturală"
      ]
    },
    {
      title: t('equipment.cereals.title'),
      description: t('equipment.cereals.description'),
      image: equipmentImages.cereals,
      category: "cereals",
      features: [
        "Tocătoare cu cuțite autonivelante",
        "Sisteme de distribuție uniformă",
        "Capacitate mare de procesare", 
        "Întreținere minimă"
      ]
    },
    {
      title: t('equipment.construction.title'),
      description: t('equipment.construction.description'),
      image: equipmentImages.construction,
      category: "construction",
      features: [
        "Excavatoare compacte și mari",
        "Buldozere pentru nivelări",
        "Încărcătoare frontale",
        "Echipamente de compactare"
      ]
    }
  ];

  const loaderTypes = [
    {
      title: "Tele wheel loaders",
      subtitle: "Încărcătoare telescopice",
      description: "Mașini compacte cu putere ridicată, proiectate special pentru nevoile construcțiilor, amenajării peisajelor și industriei.",
      image: equipmentImages.telescopic,
      features: ["Capacitate mare de ridicare", "Stabilitate excelentă", "Manevră facilă", "Design robust Schäffer"]
    },
    {
      title: "Multi-use loader", 
      subtitle: "Încărcătoare multifuncționale",
      description: "Versatilitate maximă pentru toate tipurile de lucrări agricole și de construcții cu accesorii interschimbabile.",
      image: equipmentImages.multiuse,
      features: ["Sistem de schimbare rapidă", "Putere hidraulică optimizată", "Cabină ergonomică", "Accesorii multiple"]
    },
    {
      title: "Wheel loaders",
      subtitle: "Încărcătoare pe roți", 
      description: "Performanțe superioare pentru transport și manevrare în condiții dificile, cu stabilitate și putere de neegalat.",
      image: equipmentImages.wheel,
      features: ["Transmisie automată", "Sistem de suspensie avansat", "Cabină insonorizată", "Consum redus de combustibil"]
    }
  ];

  const services = [
    {
      icon: Award,
      title: t('equipment.quality.title'),
      description: t('equipment.quality.description')
    },
    {
      icon: Wrench,
      title: t('equipment.service.title'),
      description: t('equipment.service.description')
    },
    {
      icon: Shield,
      title: t('equipment.warranty.title'),
      description: t('equipment.warranty.description')
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section - Inspired by Schaeffer */}
        <section className="relative py-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10" />
          <div className="container mx-auto px-4 relative">
            <div className="flex items-center gap-4 mb-8">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="text-foreground hover:text-primary"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('equipment.back')}
              </Button>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                  {t('equipment.title')}
                </h1>
                <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                  {t('equipment.subtitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="modern" size="lg">
                    {t('equipment.quote')}
                  </Button>
                  <Button variant="outline" size="lg">
                    Vezi Catalog Complet
                  </Button>
                </div>
              </div>
              <div className="relative animate-slide-up">
                <img
                  src={equipmentImages.telescopic}
                  alt="Professional Agricultural Equipment"
                  className="w-full h-96 object-cover rounded-lg shadow-elegant"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent rounded-lg" />
              </div>
            </div>
          </div>
        </section>

        {/* Loader Categories - Schaeffer Style */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Schäffer loaders pentru agricultura profesională
              </h2>
              <p className="text-muted-foreground max-w-3xl mx-auto text-lg">
                Mașinile noastre au fost proiectate special pentru nevoile agriculturii, 
                construcțiilor și industriei. În ciuda dimensiunilor compacte, 
                aceste centrale de putere dinamice pot transporta sarcini enorme.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
              {loaderTypes.map((loader, index) => (
                <Card key={loader.title} className="group shadow-card hover:shadow-elegant transition-smooth overflow-hidden animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="relative">
                    <img
                      src={loader.image}
                      alt={loader.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
                    <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                      Premium
                    </Badge>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-smooth">
                      {loader.title}
                    </h3>
                    <p className="text-primary font-semibold mb-3">{loader.subtitle}</p>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {loader.description}
                    </p>
                    
                    <div className="space-y-2 mb-6">
                      {loader.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex gap-2">
                      <Button variant="modern" className="flex-1 group">
                        Vezi Detalii
                        <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </Button>
                      <Button variant="outline" size="sm">
                        Catalog
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button variant="outline" size="lg" className="bg-background/50">
                Vezi Toate Încărcătoarele
              </Button>
            </div>
          </div>
        </section>

        {/* Equipment Categories */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Gama Completă de Echipamente
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                De la echipamente pentru fân la utilaje de construcții, 
                oferim soluții complete pentru toate nevoile fermei moderne.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {mainCategories.map((category, index) => (
                <Card key={category.title} className="group shadow-card hover:shadow-elegant transition-smooth animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="relative">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                      {category.description}
                    </p>
                    
                    <div className="space-y-2 mb-6">
                      {category.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-xs">
                          <CheckCircle className="w-3 h-3 text-primary mr-2 flex-shrink-0" />
                          {feature}
                        </div>
                      ))}
                    </div>
                    
                    <Button variant="modern" className="w-full">
                      {t('equipment.quote')}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                {t('equipment.services.title')}
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                {t('equipment.services.subtitle')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={service.title} className="text-center group animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-primary/20 transition-smooth">
                    <service.icon className="w-10 h-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              {t('equipment.cta.title')}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t('equipment.cta.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="modern" 
                size="lg"
                onClick={() => navigate('/#contact')}
              >
                {t('equipment.contact')}
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open('mailto:contact@farmtech.ro')}
              >
                {t('equipment.email')}
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Equipment;