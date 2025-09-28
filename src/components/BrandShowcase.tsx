import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const BrandShowcase = () => {
  const brands = [
    {
      name: "SCHÄFFER",
      logo: "https://www.schaeffer.de/wp-content/uploads/schaffer-logo.svg",
      category: "Încărcătoare Premium",
      description: "Încărcătoare telescopice și compacte de înaltă calitate",
      specialties: ["Telescopice", "Compacte", "Multi-funcționale"],
      established: "1969",
      country: "Germania"
    },
    {
      name: "STRAUTMANN",
      logo: "/api/placeholder/120/60",
      category: "Utilaje Furajere", 
      description: "Specialiști în utilaje pentru furajarea animalelor",
      specialties: ["Remorci mixere", "Distribuitori", "Tocătoare"],
      established: "1946",
      country: "Germania"
    },
    {
      name: "TEAGLE",
      logo: "/api/placeholder/120/60",
      category: "Tocători de Baloți",
      description: "Producător britanic de tocători și distributori",
      specialties: ["Tocători baloți", "Distributoare", "Utilaje cereale"],
      established: "1943",
      country: "Marea Britanie"
    },
    {
      name: "GARANT",
      logo: "/api/placeholder/120/60", 
      category: "Cultivatoare",
      description: "Utilaje pentru lucrarea solului de înaltă precizie",
      specialties: ["Cultivatoare", "Grape", "Semănători"],
      established: "1928",
      country: "Germania"
    },
    {
      name: "CHIODI",
      logo: "/api/placeholder/120/60",
      category: "Utilaje Viticole",
      description: "Specialiști în utilaje pentru viticultură și pomicultură", 
      specialties: ["Pulverizatoare", "Atomizoare", "Tuns vie"],
      established: "1960",
      country: "Italia"
    },
    {
      name: "GOWEIL",
      logo: "/api/placeholder/120/60",
      category: "Balotiere",
      description: "Producător austriac de balotiere înaltă densitate",
      specialties: ["Balotiere", "Înfoliere", "Presare"],
      established: "1997", 
      country: "Austria"
    },
    {
      name: "SIP",
      logo: "/api/placeholder/120/60",
      category: "Utilaje Cereale",
      description: "Tehnologie avansată pentru manipularea cerealelor",
      specialties: ["Tocătoare cereale", "Curățitoare", "Transportoare"],
      established: "1954",
      country: "Slovenia"
    },
    {
      name: "McCONNEL",
      logo: "/api/placeholder/120/60",
      category: "Utilaje Întreținere",
      description: "Utilaje profesionale pentru întreținerea terenurilor",
      specialties: ["Mulcieri", "Cositori", "Utilaje comunale"],
      established: "1988",
      country: "Marea Britanie"
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-background via-muted/30 to-background relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pattern-dots opacity-30"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Parteneri Premium
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Branduri de <span className="text-primary">Excelență</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Colaborăm cu cei mai renumiti producători europeni pentru a vă oferi 
            cele mai avansate soluții agricole
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map((brand, index) => (
            <Card 
              key={brand.name} 
              className={`group hover-lift shadow-card hover:shadow-elegant transition-all duration-500 bg-card/50 backdrop-blur-sm border-border/50 animate-scale-in stagger-${(index % 4) + 1}`}
            >
              <CardContent className="p-6">
                <div className="text-center mb-4">
                  <div className="w-24 h-16 mx-auto mb-4 bg-primary/5 rounded-lg flex items-center justify-center hover-glow">
                    <div className="w-20 h-12 bg-gradient-to-r from-primary/20 to-primary/10 rounded flex items-center justify-center">
                      <span className="text-primary font-bold text-sm">{brand.name}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-smooth">
                    {brand.name}
                  </h3>
                  <Badge variant="secondary" className="text-xs mt-1">
                    {brand.category}
                  </Badge>
                </div>

                <div className="space-y-3 text-sm">
                  <p className="text-muted-foreground leading-relaxed">
                    {brand.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1">
                    {brand.specialties.map((specialty) => (
                      <Badge 
                        key={specialty} 
                        variant="outline" 
                        className="text-xs bg-primary/5 border-primary/20 text-primary"
                      >
                        {specialty}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex justify-between pt-2 border-t border-border/30">
                    <span className="text-xs text-muted-foreground">
                      Din {brand.established}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {brand.country}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in-delayed">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2 animate-pulse-glow">50+</div>
            <div className="text-sm text-muted-foreground">Ani de Experiență Combinată</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2 animate-pulse-glow">8</div>
            <div className="text-sm text-muted-foreground">Branduri Premium</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2 animate-pulse-glow">1000+</div>
            <div className="text-sm text-muted-foreground">Produse în Stoc</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2 animate-pulse-glow">24/7</div>
            <div className="text-sm text-muted-foreground">Suport Tehnic</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandShowcase;