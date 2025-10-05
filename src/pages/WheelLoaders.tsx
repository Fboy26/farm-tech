import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Zap, Cog, Gauge, Shield, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import wheelLoader from "@/assets/wheel-loader.jpg";

const WheelLoaders = () => {
  const navigate = useNavigate();

  const models = [
    { name: "4350 Z", power: "50 CP", capacity: "3500 kg", description: "Încărcător versatil pentru aplicații medii" },
    { name: "5650 Z", power: "65 CP", capacity: "5000 kg", description: "Putere și eficiență pentru sarcini mari" },
    { name: "5680 Z", power: "80 CP", capacity: "5500 kg", description: "Model de top pentru operațiuni intensive" },
    { name: "6680 Z", power: "100 CP", capacity: "6500 kg", description: "Cel mai puternic încărcător cu roți" }
  ];

  const features = [
    {
      icon: Zap,
      title: "Tracțiune pe 4 Roți",
      description: "Sistem de tracțiune integrală pentru aderență maximă pe orice teren"
    },
    {
      icon: Cog,
      title: "Sistem Hidraulic Avansat",
      description: "Hidraulică de înaltă performanță pentru control precis și forță ridicată"
    },
    {
      icon: Gauge,
      title: "Cabină Ergonomică",
      description: "Comfort maxim pentru operator cu vizibilitate excelentă și comenzi intuitive"
    },
    {
      icon: Shield,
      title: "Construcție Durabilă",
      description: "Structură robustă proiectată pentru utilizare intensivă în condiții grele"
    },
    {
      icon: Award,
      title: "Eficiență Ridicată",
      description: "Raport optim între putere și consum de combustibil"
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
                onClick={() => navigate('/incarcatoare')}
                className="text-foreground hover:text-primary"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Înapoi la Încărcătoare
              </Button>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="animate-fade-in">
                <Badge className="mb-4 bg-destructive text-destructive-foreground">
                  4350 Z - 6680 Z
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                  Încărcătoare cu Roți SCHÄFFER
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  Încărcătoare articulate cu roți pentru aplicații agricole intensive. 
                  Putere, versatilitate și fiabilitate pentru orice provocare.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    variant="modern" 
                    size="lg"
                    onClick={() => navigate('/contact')}
                  >
                    Solicită Ofertă
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg"
                    onClick={() => window.open('tel:+40123456789')}
                  >
                    Contactează-ne
                  </Button>
                </div>
              </div>
              <div className="animate-slide-up">
                <img 
                  src={wheelLoader} 
                  alt="Încărcătoare cu Roți SCHÄFFER" 
                  className="rounded-lg shadow-elegant w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Caracteristici Principale
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Încărcătoarele cu roți SCHÄFFER combină puterea cu precizia pentru rezultate excepționale
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <Card key={feature.title} className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full mb-4">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Models Section */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Modele Disponibile
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Alege modelul potrivit pentru nevoile tale specifice
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {models.map((model, index) => (
                <Card key={model.name} className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up" style={{ animationDelay: `${index * 0.05}s` }}>
                  <CardContent className="p-6">
                    <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-smooth">
                      {model.name}
                    </h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Putere:</span>
                        <span className="font-semibold text-foreground">{model.power}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Capacitate:</span>
                        <span className="font-semibold text-foreground">{model.capacity}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{model.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Interesat de Încărcătoarele cu Roți?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
              Contactează-ne pentru o demonstrație și ofertă personalizată
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="modern" 
                size="lg"
                onClick={() => navigate('/contact')}
              >
                Solicită Ofertă
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate('/dealers')}
              >
                Găsește Dealer
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default WheelLoaders;
