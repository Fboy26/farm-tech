import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Percent, Clock, Star, Download, ArrowRight } from "lucide-react";

const PromotionalOffers = () => {
  const offers = [
    {
      id: 1,
      brand: "SCHÄFFER",
      title: "Ofertă Specială Încărcătoare Telescopice",
      description: "Reducere până la 15% pentru modelele din stoc + garanție extinsă 3 ani",
      discount: "15%",
      validUntil: "30 Aprilie 2024",
      image: "/api/placeholder/300/200",
      highlighted: true,
      features: ["Garanție 3 ani", "Service gratuit", "Piese incluse"],
      originalPrice: "€45.000",
      salePrice: "€38.250"
    },
    {
      id: 2,
      brand: "TEAGLE",
      title: "Tocători de Baloți - Preț Promotional",
      description: "Gama completă Teagle cu discount special pentru comenzile până la sfârșit de lună",
      discount: "12%",
      validUntil: "31 Martie 2024", 
      image: "/api/placeholder/300/200",
      highlighted: false,
      features: ["Livrare gratuită", "Instruire operator", "Suport tehnic"],
      originalPrice: "€18.500",
      salePrice: "€16.280"
    },
    {
      id: 3,
      brand: "GARANT",
      title: "Cultivatoare Premium - Ofertă Limitată",
      description: "Setul complet de cultivatoare Garant cu accesorii incluse la preț special",
      discount: "20%",
      validUntil: "15 Mai 2024",
      image: "/api/placeholder/300/200", 
      highlighted: false,
      features: ["Set accesorii", "Configurare gratuită", "Training inclus"],
      originalPrice: "€25.000",
      salePrice: "€20.000"
    },
    {
      id: 4,
      brand: "GOWEIL",
      title: "Balotiere Înaltă Densitate",
      description: "Tehnologia austriacă la prețuri speciale - stoc limitat disponibil",
      discount: "10%", 
      validUntil: "20 Aprilie 2024",
      image: "/api/placeholder/300/200",
      highlighted: true,
      features: ["Tehnologie premium", "Eficiență maximă", "ROI rapid"],
      originalPrice: "€52.000",
      salePrice: "€46.800"
    }
  ];

  const benefits = [
    {
      icon: <Percent className="w-6 h-6" />,
      title: "Prețuri Speciale",
      description: "Reduceri până la 20% pentru produsele selectate"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Garanție Extinsă", 
      description: "Până la 5 ani garanție pentru anumite modele"
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Livrare Rapidă",
      description: "Produsele din stoc se livrează în 48h"
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: "Finanțare Flexibilă",
      description: "Opțiuni de plată adaptate nevoilor dvs."
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-primary/5 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-20 w-48 h-48 bg-primary/15 rounded-full blur-2xl animate-float" style={{animationDelay: '3s'}}></div>
        <div className="pattern-dots absolute inset-0 opacity-20"></div>
      </div>

      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary text-primary-foreground animate-pulse-glow">
            🔥 Oferte Speciale
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Investește în <span className="bg-animate bg-clip-text text-transparent">Excelență</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Profită de ofertele noastre limitate pentru cele mai performante utilaje agricole. 
            Calitate superioară la prețuri excepționale!
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <div 
              key={index} 
              className={`text-center animate-scale-in stagger-${index + 1} group`}
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300 hover-lift">
                {benefit.icon}
              </div>
              <h3 className="font-bold text-foreground mb-2">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {offers.map((offer, index) => (
            <Card 
              key={offer.id} 
              className={`group hover-lift shadow-card hover:shadow-hero transition-all duration-500 overflow-hidden animate-slide-up stagger-${(index % 2) + 1} ${
                offer.highlighted ? 'ring-2 ring-primary/50 shadow-hero' : ''
              }`}
            >
              {offer.highlighted && (
                <div className="bg-animate p-1">
                  <div className="bg-background rounded-t-lg">
                    <Badge className="m-3 bg-primary text-primary-foreground animate-pulse-glow">
                      🏆 Oferta Lunii
                    </Badge>
                  </div>
                </div>
              )}
              
              <div className="relative">
                <img 
                  src={offer.image} 
                  alt={offer.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground text-lg px-3 py-1">
                  -{offer.discount}
                </Badge>
                <Badge className="absolute top-4 right-4 bg-black/50 text-white backdrop-blur-sm">
                  {offer.brand}
                </Badge>
              </div>

              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-smooth">
                  {offer.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  {offer.description}
                </p>

                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-sm text-muted-foreground line-through">
                      {offer.originalPrice}
                    </div>
                    <div className="text-2xl font-bold text-primary">
                      {offer.salePrice}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-muted-foreground">Valid până la:</div>
                    <div className="text-sm font-medium text-foreground flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {offer.validUntil}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  {offer.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center text-sm text-muted-foreground">
                      <Star className="w-3 h-3 mr-2 text-primary" />
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <Button className="flex-1 bg-primary hover:bg-primary-hover text-primary-foreground">
                    Solicită Oferta
                  </Button>
                  <Button variant="outline" size="sm" className="hover-glow">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-primary/10 to-primary/5 rounded-3xl p-12 animate-fade-in-delayed">
          <h3 className="text-3xl font-bold mb-4 text-foreground">
            Nu Rata Aceste Oportunități!
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Contactează echipa noastră pentru consultanță gratuită și configurarea 
            celei mai potrivite soluții pentru ferma ta.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground hover-lift">
              Consultanță Gratuită
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg" className="hover-glow">
              Catalog Complet PDF
              <Download className="w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PromotionalOffers;