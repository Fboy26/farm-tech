import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Wrench, Package, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Accesorii = () => {
  const navigate = useNavigate();
  
  const accessories = [
    {
      category: "Pneuri și Jante",
      items: [
        { name: "Pneuri pentru toate terenurile", description: "Pneuri rezistente pentru orice tip de teren agricol" },
        { name: "Jante întărite", description: "Jante din oțel întărit pentru durabilitate maximă" },
        { name: "Lanțuri antiderapante", description: "Pentru aderență maximă în condiții dificile" }
      ]
    },
    {
      category: "Unelte și Echipamente de Lucru", 
      items: [
        { name: "Cupe pentru excavare", description: "Cupe de diferite dimensiuni pentru toate nevoile" },
        { name: "Furcile pentru baloti", description: "Furci specializate pentru manipularea baloților" },
        { name: "Lame pentru nivelat", description: "Lame de înaltă precizie pentru lucrări de nivelare" },
        { name: "Greble hidraulice", description: "Pentru curățarea și nivelarea terenurilor" }
      ]
    },
    {
      category: "Sisteme Hidraulice",
      items: [
        { name: "Cilindri hidraulici", description: "Cilindri de înaltă performanță pentru toate aplicațiile" },
        { name: "Pompe hidraulice", description: "Pompe eficiente pentru sistemele hidraulice" },
        { name: "Furtunuri și racorduri", description: "Componente de conectare rezistente la presiune" }
      ]
    },
    {
      category: "Cabine și Confort",
      items: [
        { name: "Sisteme de climatizare", description: "Pentru confortul operatorului în orice anotimp" },
        { name: "Scaune ergonomice", description: "Scaune reglabile pentru confort maxim" },
        { name: "Sisteme audio", description: "Pentru o experiență de lucru plăcută" }
      ]
    }
  ];

  const features = [
    {
      icon: Package,
      title: "Stoc Permanent",
      description: "Toate accesoriile în stoc pentru livrare rapidă"
    },
    {
      icon: Star,
      title: "Calitate Certificată", 
      description: "Doar accesorii originale și certificate"
    },
    {
      icon: Wrench,
      title: "Instalare Profesională",
      description: "Montaj realizat de tehnicieni specializați"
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
                Accesorii și Piese de Schimb
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Gama completă de accesorii originale și piese de schimb pentru toate echipamentele agricole. 
                Calitate garantată și compatibilitate perfectă.
              </p>
            </div>
          </div>
        </section>

        {/* Accessories Categories */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {accessories.map((category, index) => (
                <Card key={category.category} className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardHeader>
                    <CardTitle className="text-2xl text-foreground">
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {category.items.map((item, idx) => (
                        <div key={idx} className="border-l-4 border-primary pl-4">
                          <h4 className="font-semibold text-foreground">{item.name}</h4>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                      ))}
                    </div>
                    <Button 
                      variant="outline" 
                      className="w-full mt-6"
                      onClick={() => navigate('/contact')}
                    >
                      Solicită Informații
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                De Ce Să Alegi Accesoriile Noastre?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Oferim doar accesorii originale cu garanție completă și suport tehnic specializat.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={feature.title} className="text-center animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-4 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* YouTube Integration */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Ghiduri Video și Demonstrații
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Urmărește ghidurile noastre video pentru instalarea și utilizarea accesoriilor.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                    <Button 
                      variant="modern"
                      onClick={() => window.open('https://www.youtube.com/watch?v=021TmLvKvco&list=PL2qyOp5-nVgwGp31UVFQIbivT7swKjfFX', '_blank')}
                    >
                      ▶️ Vezi Demonstrația
                    </Button>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    Ghid Complet Accesorii
                  </h3>
                  <p className="text-muted-foreground">
                    Toate accesoriile disponibile și modul de utilizare pentru eficiență maximă.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-card">
                <CardContent className="p-6">
                  <div className="aspect-video bg-muted rounded-lg mb-4 flex items-center justify-center">
                    <Button 
                      variant="modern"
                      onClick={() => window.open('https://www.youtube.com/watch?v=KTe8yeuO93o&t=2s', '_blank')}
                    >
                      ▶️ Test de Performanță
                    </Button>
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-foreground">
                    Test de Performanță
                  </h3>
                  <p className="text-muted-foreground">
                    Urmărește testele de performanță ale echipamentelor în condiții reale.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Ai nevoie de accesorii specifice?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru consultanță gratuită și identificarea accesoriilor potrivite pentru echipamentele tale.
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
                onClick={() => window.open('https://farmtech.ro/Practical_Test_Report_Schaffer_5680T.pdf', '_blank')}
              >
                📄 Raport Test PDF
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Accesorii;