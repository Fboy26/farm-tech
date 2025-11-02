import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MoveVertical, Package, Gauge, Shield, Award, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";
import telescopicLoader from "@/assets/telescopic-loader.jpg";

const TelescopicLoaders = () => {
  const navigate = useNavigate();

  const models = [
    { name: "Teleradlader 2630 T SLT", power: "30 CP", reach: "4.2 m", capacity: "2600 kg", description: "Model compact cu echipament extins" },
    { name: "Elektro-Teleradlader 23e T", power: "23 CP", reach: "3.8 m", capacity: "2000 kg", description: "Încărcător telescopic electric ecologic" },
    { name: "Teleradlader 3650 T", power: "50 CP", reach: "5.5 m", capacity: "3600 kg", description: "Înălțime mare pentru aplicații versatile" },
    { name: "Teleradlader 3650 T SLT", power: "50 CP", reach: "5.5 m", capacity: "3600 kg", description: "Model SLT cu funcții avansate" },
    { name: "Teleradlader 4670 T-3", power: "70 CP", reach: "6.5 m", capacity: "4600 kg", description: "Putere sporită pentru sarcini grele" },
    { name: "Teleradlader 5680 T-3", power: "80 CP", reach: "7.2 m", capacity: "5600 kg", description: "Model avansat pentru aplicații profesionale" },
    { name: "Teleradlader 6680 T-3", power: "100 CP", reach: "7.8 m", capacity: "6600 kg", description: "Capacitate maximă pentru lucrări intensive" },
    { name: "Teleradlader 8620 T-2", power: "120 CP", reach: "8.5 m", capacity: "8600 kg", description: "Înălțime excepțională pentru aplicații industriale" },
    { name: "Teleradlader 8620 T-3", power: "120 CP", reach: "8.5 m", capacity: "8600 kg", description: "Versiune îmbunătățită pentru performanță maximă" },
    { name: "Teleradlader 9640 T-3", power: "140 CP", reach: "9.2 m", capacity: "9600 kg", description: "Putere și înălțime pentru proiecte complexe" },
    { name: "Teleradlader 9660 T-2", power: "160 CP", reach: "9.5 m", capacity: "9600 kg", description: "Cel mai puternic încărcător telescopic" }
  ];

  const features = [
    {
      icon: MoveVertical,
      title: "Brațul Telescopic Extins",
      description: "Înălțime maximă de ridicare pentru acces la locuri înalte și greu accesibile"
    },
    {
      icon: Package,
      title: "Capacitate Mare de Ridicare",
      description: "Putere de ridicare impresionantă pentru manevrarea sarcinilor grele"
    },
    {
      icon: Gauge,
      title: "Stabilitate Maximă",
      description: "Sistem de stabilizare avansat pentru siguranță și precizie"
    },
    {
      icon: Shield,
      title: "Siguranță Sporită",
      description: "Sisteme de siguranță multiple pentru protecția operatorului"
    },
    {
      icon: Award,
      title: "Versatilitate",
      description: "Compatibil cu o gamă largă de accesorii și atașamente"
    },
    {
      icon: Layers,
      title: "Control Precis",
      description: "Sistem hidraulic avansat pentru manevrare precisă și eficientă"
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
                  2630 T SLT - 9660 T-2
                </Badge>
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                  Încărcătoare Telescopice SCHÄFFER
                </h1>
                <p className="text-xl text-muted-foreground mb-8">
                  Încărcătoare telescopice pentru înălțimi mari și încărcări grele. 
                  Soluția perfectă pentru construcții și agricultură avansată.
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
                  src={telescopicLoader} 
                  alt="Încărcătoare Telescopice SCHÄFFER" 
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
                Încărcătoarele telescopice SCHÄFFER oferă performanță maximă pentru aplicații în înălțime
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
                De la modele compacte la cele mai puternice încărcătoare telescopice
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                        <span className="text-muted-foreground">Înălțime:</span>
                        <span className="font-semibold text-foreground">{model.reach}</span>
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
              Interesat de Încărcătoarele Telescopice?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto text-lg">
              Contactează-ne pentru consultanță specializată și ofertă personalizată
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

export default TelescopicLoaders;
