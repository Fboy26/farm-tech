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
import constructionImage from "@/assets/construction-loader-hero.jpg";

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
      subtitle: "4670 Z-2 - 6680 Z-3", 
      description: t('loaders.wheel.desc'),
      image: wheelLoader,
      features: [t('loaders.feature4'), t('loaders.feature5'), t('loaders.feature6')],
      models: ["Radlader 4670 Z-2", "Radlader 5680 Z", "Radlader 6680 Z-3"],
      route: "/incarcatoare/roti"
    },
    {
      title: t('loaders.telescopic.title'),
      subtitle: "2630 T SLT - 9660 T-2",
      description: t('loaders.telescopic.desc'),
      image: telescopicLoader, 
      features: [t('loaders.feature7'), t('loaders.feature8'), t('loaders.feature9')],
      models: ["Teleradlader 2630 T SLT", "Elektro-Teleradlader 23e T", "Teleradlader 3650 T", "Teleradlader 3650 T SLT", "+7 altele"],
      route: "/incarcatoare/telescopice"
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
                <TabsTrigger value="agricultural" className="text-base">Încărcătoare Agricole</TabsTrigger>
                <TabsTrigger value="construction" className="text-base">Încărcătoare Construcții</TabsTrigger>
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
                <div className="max-w-2xl mx-auto">
                  <Card className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up">
                    <CardContent className="p-0">
                      <div className="relative">
                        <img
                          src={constructionImage}
                          alt="Sectorul Construcțiilor"
                          className="w-full h-56 object-cover rounded-t-lg"
                        />
                        <Badge className="absolute top-4 left-4 bg-destructive text-destructive-foreground font-semibold">
                          Încărcătoare Construcții
                        </Badge>
                      </div>
                      
                      <div className="p-6">
                        <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-smooth">
                          Sectorul Construcțiilor
                        </h3>
                        
                        <p className="text-muted-foreground mb-4">
                          Încărcătoare articulate telescopice SCHÄFFER pentru aplicații intensive în construcții
                        </p>

                        <div className="mb-4">
                          <h4 className="font-semibold mb-2 text-foreground">Caracteristici:</h4>
                          <ul className="space-y-1">
                            <li className="text-sm text-muted-foreground flex items-center">
                              <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                              Putere și stabilitate superioară
                            </li>
                            <li className="text-sm text-muted-foreground flex items-center">
                              <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                              Ideal pentru terenuri dificile
                            </li>
                            <li className="text-sm text-muted-foreground flex items-center">
                              <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                              Versatilitate maximă
                            </li>
                          </ul>
                        </div>

                        <div className="mb-4">
                          <h4 className="font-semibold mb-2 text-foreground">Modele disponibile:</h4>
                          <div className="flex flex-wrap gap-1.5">
                            <Badge variant="outline" className="text-xs border-border/60">
                              Teleradlader 2630 T SLT
                            </Badge>
                            <Badge variant="outline" className="text-xs border-border/60">
                              Teleradlader 3650 T
                            </Badge>
                            <Badge variant="outline" className="text-xs border-border/60">
                              Teleradlader 4670 T-3
                            </Badge>
                            <Badge variant="outline" className="text-xs border-border/60">
                              +8 altele
                            </Badge>
                          </div>
                        </div>
                        
                        <Button 
                          variant="outline" 
                          className="w-full"
                          onClick={() => navigate('/incarcatoare/constructii')}
                        >
                          Vezi Detalii
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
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
