import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Wrench, Shield, Award, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Equipment = () => {
  const navigate = useNavigate();
  
  const equipmentCategories = [
    {
      title: "Echipamente pentru Fân",
      description: "Cositori, andainătoare și balotiere de înaltă performanță pentru productivitate maximă",
      icon: "🌾",
      features: [
        "Cositori rotative cu lame de precizie",
        "Andainătoare cu sistem de suspensie",
        "Balotiere pentru baloți rotunzi și pătrati",
        "Sisteme de uscare naturală"
      ],
      products: [
        "Cositor rotativ Schaeffer RMX 2800",
        "Andainător Schaeffer WR 450",
        "Balotieră Schaeffer BP 2100"
      ]
    },
    {
      title: "Utilaje pentru Cereale",
      description: "Tocătoare și echipamente specializate pentru prelucrarea eficientă a cerealelor",
      icon: "🌽",
      features: [
        "Tocătoare cu cuțite autonivelante",
        "Sisteme de distribuție uniformă",
        "Capacitate mare de procesare",
        "Întreținere minimă"
      ],
      products: [
        "Tocător Schaeffer CH 3000",
        "Distribuitor de cereale SD 1500",
        "Combină pentru cereale CX 8000"
      ]
    },
    {
      title: "Echipamente de Construcții",
      description: "Utilaje robuste pentru lucrări de construcții și amenajări terenuri agricole",
      icon: "🏗️",
      features: [
        "Excavatoare compacte și mari",
        "Buldozere pentru nivelări",
        "Încărcătoare frontale",
        "Echipamente de compactare"
      ],
      products: [
        "Excavator Schaeffer EX 200",
        "Buldozer Schaeffer BD 150",
        "Încărcător frontal LF 300"
      ]
    }
  ];

  const services = [
    {
      icon: Award,
      title: "Calitate Certificată",
      description: "Toate echipamentele sunt testate și certificate conform standardelor europene"
    },
    {
      icon: Wrench,
      title: "Service Specializat",
      description: "Echipă de tehnicieni autorizați pentru întreținere și reparații"
    },
    {
      icon: Shield,
      title: "Garanție Extinsă",
      description: "Protecție completă cu garanție extinsă pentru toate echipamentele"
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
                Echipamente Agricole Profesionale
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Gama completă de echipamente agricole moderne pentru toate nevoile fermei tale. 
                Tehnologie avansată și performanțe superioare pentru rezultate excepționale.
              </p>
            </div>
          </div>
        </section>

        {/* Equipment Categories */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {equipmentCategories.map((category, index) => (
                <Card key={category.title} className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                  <CardContent className="p-8">
                    <div className="text-4xl mb-4 text-center">{category.icon}</div>
                    <h3 className="text-2xl font-bold mb-4 text-foreground text-center">
                      {category.title}
                    </h3>
                    <p className="text-muted-foreground mb-6 text-center">
                      {category.description}
                    </p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 text-foreground">Caracteristici:</h4>
                      <ul className="space-y-2">
                        {category.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-sm">
                            <CheckCircle className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold mb-3 text-foreground">Produse disponibile:</h4>
                      <ul className="space-y-1">
                        {category.products.map((product, idx) => (
                          <li key={idx} className="text-sm text-muted-foreground">
                            • {product}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <Button 
                      variant="modern" 
                      className="w-full"
                      onClick={() => navigate('/#contact')}
                    >
                      Solicită Ofertă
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
                Serviciile Noastre
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Oferim servicii complete pentru toate echipamentele agricole, 
                de la consultanță la întreținere și reparații.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={service.title} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-foreground">{service.title}</h3>
                  <p className="text-muted-foreground">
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
              Ai nevoie de echipamente agricole?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru consultanță gratuită și oferte personalizate pentru toate nevoile fermei tale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="modern" 
                size="lg"
                onClick={() => navigate('/#contact')}
              >
                Contactează-ne
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open('mailto:contact@farmtech.ro')}
              >
                Trimite Email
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