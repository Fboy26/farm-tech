import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Gauge, Wrench, Settings, Shield, Award } from "lucide-react";
import { useNavigate } from "react-router-dom";
import compactLoader from "@/assets/multiuse-loader.jpg";

const CompactLoaders = () => {
  const navigate = useNavigate();

  const models = [
    { name: "Elektro-Lader 16e", power: "16 CP", capacity: "900 kg", description: "Încărcător electric pentru spații reduse" },
    { name: "Hoflader 1622", power: "22 CP", capacity: "1100 kg", description: "Model compact pentru manevrabilitate maximă" },
    { name: "Hoflader 2024", power: "24 CP", capacity: "1200 kg", description: "Model compact pentru spații reduse" },
    { name: "Hoflader 2028-2", power: "28 CP", capacity: "1350 kg", description: "Versiune îmbunătățită cu putere sporită" },
    { name: "Hoflader 2028 SLT", power: "28 CP", capacity: "1350 kg", description: "Versiune SLT cu echipament extins" },
    { name: "Hoflader 2628", power: "28 CP", capacity: "1400 kg", description: "Echilibru ideal între putere și eficiență" },
    { name: "Hoflader 2630", power: "30 CP", capacity: "1450 kg", description: "Model versatil pentru aplicații diverse" },
    { name: "Hoflader 2630-2", power: "30 CP", capacity: "1450 kg", description: "Versiune îmbunătățită a modelului 2630" },
    { name: "Hoflader 2630 SLT", power: "30 CP", capacity: "1450 kg", description: "Performanță optimă în spații mici" },
    { name: "Elektro-Lader 23e", power: "23 CP", capacity: "1250 kg", description: "Încărcător electric de putere medie" },
    { name: "Hoflader 3630", power: "36 CP", capacity: "1800 kg", description: "Model de top pentru cerințe intensive" },
    { name: "Hoflader 3650", power: "50 CP", capacity: "1950 kg", description: "Putere maximă pentru sarcini grele" },
    { name: "Hoflader 3650 SLT", power: "50 CP", capacity: "1950 kg", description: "Versiune SLT cu echipament complet" },
    { name: "Hoflader 4670", power: "70 CP", capacity: "2100 kg", description: "Cel mai puternic încărcător compact" }
  ];

  const features = [
    {
      icon: Gauge,
      title: "Manevrabilitate Superioară",
      description: "Design compact pentru manevrare ușoară în spații restrânse"
    },
    {
      icon: Wrench,
      title: "Multifuncțional",
      description: "Compatibil cu o gamă largă de accesorii și echipamente"
    },
    {
      icon: Settings,
      title: "Întreținere Ușoară",
      description: "Sistem hidraulic simplu cu acces facil la componentele principale"
    },
    {
      icon: Shield,
      title: "Construcție Robustă",
      description: "Fabricat în Germania cu cele mai înalte standarde de calitate"
    },
    {
      icon: Award,
      title: "Eficiență Energetică",
      description: "Consum redus de combustibil pentru costuri operaționale minime"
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
                  16e - 4670
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                  Încărcătoare Compacte SCHÄFFER
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  Încărcătoare compacte pentru spații mici și manevrabilitate excelentă. 
                  Tehnologie germană de înaltă calitate pentru eficiență maximă.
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
                  src={compactLoader} 
                  alt="Încărcătoare Compacte SCHÄFFER" 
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
                Încărcătoarele compacte SCHÄFFER oferă performanță excepțională în format compact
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
                Gama completă de încărcătoare compacte pentru toate nevoile tale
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
              Interesat de Încărcătoarele Compacte?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
              Contactează-ne pentru o consultanță gratuită și o ofertă personalizată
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

export default CompactLoaders;
