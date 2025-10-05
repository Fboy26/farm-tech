import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Settings, Zap, Shield } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import compactLoader from "@/assets/multiuse-loader.jpg";
import wheelLoader from "@/assets/wheel-loader.jpg";
import telescopicLoader from "@/assets/telescopic-loader.jpg";

const Incarcatoare = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const loaderCategories = [
    {
      title: "Încărcătoare Compacte",
      subtitle: "2024 - 4250",
      description: "Încărcătoare compacte pentru spații mici și manevrabilitate excelentă",
      image: compactLoader,
      features: ["Manevrabilitate superioară", "Consumul redus de combustibil", "Ușor de operat"],
      models: ["2024", "2024 SLT", "2032", "2034", "+4 altele"],
      route: "/incarcatoare/compacte",
      url: "https://farmtech.ro/compact_loaders.php"
    },
    {
      title: "Încărcătoare cu Roți",
      subtitle: "4350 Z - 6680 Z", 
      description: "Încărcătoare articulate cu roți pentru aplicații agricole intensive",
      image: wheelLoader,
      features: ["Tracțiune pe 4 roți", "Sistem hidraulic avansat", "Cabină ergonomică"],
      models: ["4350 Z", "5650 Z", "5680 Z", "6680 Z"],
      route: "/incarcatoare/roti",
      url: "https://farmtech.ro/wheel_loaders.php"
    },
    {
      title: "Încărcătoare Telescopice",
      subtitle: "2345 T - 9660 T",
      description: "Încărcătoare telescopice pentru înălțimi mari și încărcări grele",
      image: telescopicLoader, 
      features: ["Brațul telescopic extins", "Capacitate mare de ridicare", "Stabilitate maximă"],
      models: ["2345 T", "2345 T SLT", "3550 T", "3550 T SLT", "+5 altele"],
      route: "/incarcatoare/telescopice",
      url: "https://farmtech.ro/telescopic_loaders.php"
    }
  ];

  const services = [
    {
      icon: Settings,
      title: "Service Specializat",
      description: "Mentenanță și reparații efectuate de tehnicieni autorizați"
    },
    {
      icon: Zap,
      title: "Performanță Optimă",
      description: "Echipamente testate pentru performanțe superioare în orice condiții"
    },
    {
      icon: Shield,
      title: "Garanție Extinsă",
      description: "Protecție completă cu garanție extinsă pentru toate modelele"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-8">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="text-foreground hover:text-primary"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Înapoi la pagina principală
              </Button>
            </div>
            
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                Încărcătoare Profesionale
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Descoperă gama completă de încărcătoare SCHÄFFER - tehnologie germană de înaltă calitate 
                pentru toate nevoile agricole și de construcții.
              </p>
            </div>
          </div>
        </section>

        {/* Loader Categories */}
        <section className="py-20">
          <div className="container mx-auto px-4">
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
                        <h4 className="font-semibold mb-2 text-foreground">Caracteristici:</h4>
                        <ul className="space-y-1">
                          {category.features.map((feature, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-center">
                              <div className="w-2 h-2 bg-primary rounded-full mr-2" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mb-6">
                        <h4 className="font-semibold mb-2 text-foreground">Modele disponibile:</h4>
                        <div className="flex flex-wrap gap-1.5">
                          {category.models.map((model, idx) => (
                            model.startsWith('+') ? (
                              <a 
                                key={idx} 
                                href={category.url} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-block"
                              >
                                <Badge 
                                  variant="outline" 
                                  className="text-xs border-border/60 hover:bg-primary/10 hover:border-primary cursor-pointer transition-smooth"
                                >
                                  {model}
                                </Badge>
                              </a>
                            ) : (
                              <Badge key={idx} variant="outline" className="text-xs border-border/60">
                                {model}
                              </Badge>
                            )
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Serviciile Noastre
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Oferim servicii complete pentru toate încărcătoarele, de la consultanță la întreținere și reparații specializate.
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

        {/* Contact CTA */}
        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Ai nevoie de încărcătoare profesionale?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru consultanță gratuită și oferte personalizate pentru toate nevoile tale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="modern" 
                size="lg"
                onClick={() => navigate('/contact')}
              >
                Contactează-ne
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open('tel:+40123456789')}
              >
                Sună Acum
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