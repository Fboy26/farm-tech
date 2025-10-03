import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Wrench, Shield, Award } from "lucide-react";
import equipmentImage from "@/assets/equipment-showcase.jpg";
import constructionImage from "@/assets/construction-equipment.jpg";

const EquipmentShowcase = () => {

  return (
    <section id="equipment" className="py-20 gradient-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Echipamentele Noastre
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descoperă gama completă de utilaje agricole moderne, concepute pentru 
            a îți crește productivitatea și eficiența în fermă.
          </p>
        </div>

        {/* Hero Equipment Image */}
        <div className="mb-16 animate-scale-in">
          <div className="relative rounded-2xl overflow-hidden shadow-hero">
            <img
              src={equipmentImage}
              alt="Professional agricultural equipment showcase"
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
              <div className="p-8 text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  Showroom Modern
                </h3>
                <p className="text-white/90">
                  Vizitează showroom-ul nostru pentru a vedea de aproape cele mai noi modele
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Equipment Categories Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up">
            <CardContent className="p-8 text-center">
              <div className="text-6xl mb-4">🚜</div>
              <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                Tractoare Second Hand
              </h3>
              <p className="text-muted-foreground mb-6">
                Tractoare verificate și recondiționare cu prețuri competitive și garanție
              </p>
              <Button 
                variant="modern" 
                className="w-full group"
                onClick={() => window.location.href = '/tractors'}
              >
                Vezi Tractoare
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
          
          <Card className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={constructionImage} 
                  alt="Schäffer construction equipment"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-8 text-center">
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                  Echipamente Agricole
                </h3>
                <p className="text-muted-foreground mb-6">
                  Echipamente pentru fân, cereale și construcții agricole de înaltă calitate
                </p>
                <Button 
                  variant="modern" 
                  className="w-full group"
                  onClick={() => window.open('https://www.schaeffer.de/en/construction/', '_blank')}
                >
                  Vezi Echipamente
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center animate-slide-up">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Calitate Premium</h3>
            <p className="text-muted-foreground">
              Colaborăm doar cu branduri de renume mondial
            </p>
          </div>
          
          <div className="text-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wrench className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Service Profesional</h3>
            <p className="text-muted-foreground">
              Echipă de tehnicieni specializați disponibilă 24/7
            </p>
          </div>
          
          <div className="text-center animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">Garanție Extinsă</h3>
            <p className="text-muted-foreground">
              Protecție completă pentru investiția ta
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EquipmentShowcase;