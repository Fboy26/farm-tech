import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Tag, Plus } from "lucide-react";

const UsedEquipment = () => {
  const usedEquipment = [
    {
      title: "CAT TH407A",
      year: "2012",
      hours: "6400 h",
      price: "25.000 Euro + TVA",
      status: "Stare perfectă de funcționare",
      image: "/placeholder.svg",
      category: "Încărcătoare telescopice"
    },
    {
      title: "MERLOT P34",
      year: "2006", 
      hours: "9000 h",
      price: "13.000 Euro + TVA",
      status: "Stare perfectă de funcționare",
      image: "/placeholder.svg",
      category: "Utilaje specializate"
    }
  ];

  return (
    <section id="used-equipment" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Utilaje Second Hand
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Echipamente agricole folosite, verificate și recondiționare profesional. 
            Calitate garantată la prețuri competitive.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {usedEquipment.map((equipment, index) => (
            <Card key={equipment.title} className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={equipment.image}
                    alt={equipment.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    {equipment.category}
                  </Badge>
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                    {equipment.title}
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2" />
                      An: {equipment.year}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-2" />
                      {equipment.hours}
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    <Tag className="w-4 h-4 mr-2 text-primary" />
                    <span className="text-2xl font-bold text-primary">{equipment.price}</span>
                  </div>
                  
                  <p className="text-sm text-muted-foreground mb-6">
                    {equipment.status}
                  </p>
                  
                  <Button 
                    variant="modern" 
                    className="w-full group"
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Solicită Informații
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Vezi Toate Utilajele Second Hand
          </Button>
        </div>
      </div>
    </section>
  );
};

export default UsedEquipment;