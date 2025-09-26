import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Wrench, Shield, Award } from "lucide-react";
import equipmentImage from "@/assets/equipment-showcase.jpg";

const EquipmentShowcase = () => {
const categories = [
    {
      title: "Tractoare",
      description: "Tractoare moderne și eficiente pentru toate nevoile agricole",
      icon: "🚜",
      features: ["Putere mare", "Consum redus", "Tehnologie avansată"],
      link: "https://www.schaeffer.de/en/construction/"
    },
    {
      title: "Echipamente pentru Fân",
      description: "Cositori, andainătoare și balotiere de înaltă performanță",
      icon: "🌾",
      features: ["Productivitate mare", "Durabilitate", "Ușor de folosit"],
      link: "https://www.farmtech.ro/utilaje_second_hand.php"
    },
    {
      title: "Utilaje pentru Cereale",
      description: "Tocătoare și echipamente pentru prelucrarea cerealelor",
      icon: "🌽",
      features: ["Eficiență maximă", "Calitate superioară", "Service rapid"],
      link: "https://www.farmtech.ro/utilaje_second_hand.php"
    }
  ];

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

        {/* Equipment Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {categories.map((category, index) => (
            <Card key={category.title} className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="p-8">
                <div className="text-4xl mb-4">{category.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                  {category.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {category.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {category.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-2"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button 
                  variant="modern" 
                  className="w-full group"
                  onClick={() => window.open(category.link, '_blank')}
                >
                  Vezi Detalii
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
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