import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Euro, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import catTH407A from "@/assets/cat-th407a.jpg";
import merlotP34 from "@/assets/merlot-p34.jpg";
import johnDeere6420 from "@/assets/john-deere-6420.jpg";
import caseIHMX270 from "@/assets/case-ih-mx270.jpg";

const Tractors = () => {
  const navigate = useNavigate();
  
  const tractors = [
    {
      title: "CAT TH407A",
      year: "2012",
      hours: "6400 h",
      price: "25.000 Euro + TVA",
      status: "Stare perfectă de funcționare",
      image: catTH407A,
      category: "Încărcătoare telescopice",
      description: "Încărcător telescopic profesional cu capacitate mare de ridicare și stabilitate excelentă."
    },
    {
      title: "MERLOT P34",
      year: "2006", 
      hours: "9000 h",
      price: "13.000 Euro + TVA",
      status: "Stare perfectă de funcționare",
      image: merlotP34,
      category: "Utilaje specializate",
      description: "Utilaj specializat pentru lucrări agricole diverse cu performanțe dovedite."
    },
    {
      title: "John Deere 6420",
      year: "2008",
      hours: "5200 h",
      price: "32.000 Euro + TVA",
      status: "Mentenanță completă efectuată",
      image: johnDeere6420,
      category: "Tractoare",
      description: "Tractor robust pentru toate lucrările agricole cu transmisie automată."
    },
    {
      title: "Case IH MX270",
      year: "2010",
      hours: "4800 h",
      price: "45.000 Euro + TVA",
      status: "Garanție 12 luni",
      image: caseIHMX270,
      category: "Tractoare",
      description: "Tractor de putere mare pentru ferme comerciale cu sistem hidraulic avansat."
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
                Tractoare Second Hand
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Descoperă gama noastră completă de tractoare second hand, verificate și recondiționare profesional. 
                Calitate garantată la prețuri competitive pentru fermele moderne.
              </p>
            </div>
          </div>
        </section>

        {/* Tractors Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {tractors.map((tractor, index) => (
                <Card key={tractor.title} className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-0">
                    <div className="relative">
                      <img
                        src={tractor.image}
                        alt={tractor.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                        {tractor.category}
                      </Badge>
                    </div>
                    
                    <div className="p-6">
                      <h3 className="text-2xl font-bold mb-2 text-foreground group-hover:text-primary transition-smooth">
                        {tractor.title}
                      </h3>
                      
                      <p className="text-muted-foreground mb-4">
                        {tractor.description}
                      </p>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-2" />
                          An: {tractor.year}
                        </div>
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-2" />
                          {tractor.hours}
                        </div>
                      </div>
                      
                      <div className="flex items-center mb-4">
                        <Euro className="w-5 h-5 mr-2 text-primary" />
                        <span className="text-lg font-bold text-primary">
                          {tractor.price}
                        </span>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-6">
                        {tractor.status}
                      </p>
                      
                      <Button 
                        variant="modern" 
                        className="w-full"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                      >
                        Solicită Informații
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Interesat de un tractor?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru mai multe informații, programări pentru vizionare sau negocieri de preț.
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
                onClick={() => window.open('tel:+40123456789')}
              >
                Sună acum: +40 123 456 789
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Tractors;