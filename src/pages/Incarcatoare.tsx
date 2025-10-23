import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowLeft, Settings, Zap, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import compactLoader from "@/assets/compact-loader-nav.jpg";
import wheelLoader from "@/assets/wheel-loader-nav.jpg";
import telescopicLoader from "@/assets/telescopic-loader-nav.jpg";

const Incarcatoare = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const loaderCategories = [
    {
      title: t('loaders.compact.title'),
      subtitle: "2024 - 4250",
      description: t('loaders.compact.desc'),
      image: compactLoader,
      features: [t('loaders.feature1'), t('loaders.feature2'), t('loaders.feature3')],
      models: ["2024", "2024 SLT", "2032", "2034", "+4 altele"],
      route: "/incarcatoare/compacte"
    },
    {
      title: t('loaders.wheel.title'),
      subtitle: "4350 Z - 6680 Z", 
      description: t('loaders.wheel.desc'),
      image: wheelLoader,
      features: [t('loaders.feature4'), t('loaders.feature5'), t('loaders.feature6')],
      models: ["4350 Z", "5650 Z", "5680 Z", "6680 Z"],
      route: "/incarcatoare/roti"
    },
    {
      title: t('loaders.telescopic.title'),
      subtitle: "2345 T - 9660 T",
      description: t('loaders.telescopic.desc'),
      image: telescopicLoader, 
      features: [t('loaders.feature7'), t('loaders.feature8'), t('loaders.feature9')],
      models: ["2345 T", "2345 T SLT", "3550 T", "3550 T SLT", "+5 altele"],
      route: "/incarcatoare/telescopice"
    }
  ];

  const constructionLoaders = [
    {
      model: "2345 T",
      power: "33 kW (45 CP)",
      weight: "3300kg / cab 3600kg",
      height: "2.880 mm"
    },
    {
      model: "2345 T SLT",
      power: "33 KW (45 CP)",
      weight: "3300 KG",
      height: "3750 mm"
    },
    {
      model: "3550 T",
      power: "37 KW (50 CP)",
      weight: "4200 kg / cab 4400 kg",
      height: "3850 mm"
    },
    {
      model: "3550 T SLT",
      power: "37 kW (50 CP)",
      weight: "4200 kg",
      height: "3850 mm"
    },
    {
      model: "5680 T",
      power: "55 kW (75 CP)",
      weight: "4900kg / cab 5100kg",
      height: "4250 MM"
    },
    {
      model: "6680 T",
      power: "55 kW (75 CP)",
      weight: "6000 kg",
      height: "4900 mm"
    },
    {
      model: "8620 T",
      power: "75 kW (102 CP)",
      weight: "7050 kg / 7950 kg",
      height: "5200 mm"
    },
    {
      model: "9640 T",
      power: "100 kW (136 CP)",
      weight: "9700 kg",
      height: "5400 MM"
    },
    {
      model: "9660 T",
      power: "115 kW (157 CP)",
      weight: "13000 kg",
      height: "6100 MM"
    }
  ];

  const services = [
    {
      icon: Settings,
      title: t('loaders.service.title'),
      description: t('loaders.service.desc')
    },
    {
      icon: Zap,
      title: t('loaders.performance.title'),
      description: t('loaders.performance.desc')
    },
    {
      icon: Shield,
      title: t('loaders.warranty.title'),
      description: t('loaders.warranty.desc')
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
                onClick={() => navigate('/')}
                className="text-foreground hover:text-primary"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t('common.back')}
              </Button>
            </div>
            
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                {t('loaders.title')}
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {t('loaders.subtitle')}
              </p>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="agricultural" className="w-full">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-12">
                <TabsTrigger value="agricultural" className="text-base">Echipamente Agricole</TabsTrigger>
                <TabsTrigger value="construction" className="text-base">Echipamente Construcții</TabsTrigger>
              </TabsList>

              <TabsContent value="agricultural" className="mt-0">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {loaderCategories.map((category, index) => (
                    <Card key={category.title} className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                      <CardContent className="p-0">
                        <div className="relative">
                          <img
                            src={category.image}
                            alt={category.title}
                            className="w-full h-56 object-cover rounded-t-lg"
                          />
                          <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground font-semibold">
                            {category.subtitle}
                          </Badge>
                        </div>
                        
                        <div className="p-6">
                          <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-smooth">
                            {category.title}
                          </h3>
                          
                          <p className="text-muted-foreground mb-4">
                            {category.description}
                          </p>

                          <div className="mb-4">
                            <h4 className="font-semibold mb-2 text-foreground">{t('common.features')}</h4>
                            <ul className="space-y-1">
                              {category.features.map((feature, idx) => (
                                <li key={idx} className="text-sm text-muted-foreground flex items-center">
                                  <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mb-4">
                            <h4 className="font-semibold mb-2 text-foreground">{t('common.available_models')}</h4>
                            <div className="flex flex-wrap gap-1.5">
                              {category.models.map((model, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs border-border/60">
                                  {model}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          
                          <Button 
                            variant="outline" 
                            className="w-full"
                            onClick={() => navigate(category.route)}
                          >
                            {t('common.view_details')}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="construction" className="mt-0">
                <div className="mb-12 text-center">
                  <h2 className="text-3xl font-bold mb-4 text-foreground">Încărcătoare Telescopice pentru Construcții</h2>
                  <p className="text-muted-foreground max-w-2xl mx-auto">
                    Încărcătoare articulate telescopice SCHÄFFER pentru aplicații intensive în construcții
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {constructionLoaders.map((loader, index) => (
                    <Card key={loader.model} className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                      <CardContent className="p-6">
                        <Badge className="mb-4 bg-destructive text-destructive-foreground font-semibold">
                          {loader.model}
                        </Badge>
                        
                        <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                          Încărcător Telescopic {loader.model}
                        </h3>
                        
                        <div className="space-y-3">
                          <div className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full mt-1.5" />
                            <div>
                              <span className="font-semibold text-foreground">Motor:</span>
                              <span className="text-muted-foreground ml-2">{loader.power}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full mt-1.5" />
                            <div>
                              <span className="font-semibold text-foreground">Masă utilaj:</span>
                              <span className="text-muted-foreground ml-2">{loader.weight}</span>
                            </div>
                          </div>
                          
                          <div className="flex items-start gap-2">
                            <div className="w-2 h-2 bg-primary rounded-full mt-1.5" />
                            <div>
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
              </TabsContent>
            </Tabs>
          </div>
        </section>

        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                {t('loaders.services_title')}
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                {t('loaders.services_subtitle')}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">  
              {services.map((service, index) => (
                <div key={service.title} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              {t('loaders.cta.title')}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t('loaders.cta.subtitle')}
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

export default Incarcatoare;
