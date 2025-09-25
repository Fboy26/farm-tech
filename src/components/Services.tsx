import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Wrench, Shield, Truck, Phone, Clock, MapPin } from "lucide-react";
import servicesImage from "@/assets/services-maintenance.jpg";

const Services = () => {
  const services = [
    {
      icon: Wrench,
      title: "Service și Reparații",
      description: "Echipă de tehnicieni specializați pentru mentenanța și reparațiile echipamentelor",
      features: ["Diagnosticare avansată", "Piese originale", "Intervenții rapide"]
    },
    {
      icon: Shield,
      title: "Garanție și Suport",
      description: "Protecție completă pentru investiția ta cu suport tehnic permanent",
      features: ["Garanție extinsă", "Suport 24/7", "Consultanță gratuită"]
    },
    {
      icon: Truck,
      title: "Livrare și Instalare",
      description: "Transport sigur și instalare profesională direct la locația ta",
      features: ["Transport gratuit", "Instalare inclusă", "Training operator"]
    }
  ];

  return (
    <section id="services" className="py-20 gradient-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Serviciile Noastre
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Nu oferim doar echipamente de calitate, ci și servicii complete 
            pentru a te asigura că investiția ta funcționează perfect pe termen lung.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {services.map((service, index) => (
            <Card key={service.title} className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-smooth">
                  <service.icon className="w-8 h-8 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                  {service.title}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Service Center Image */}
        <div className="mb-16 animate-scale-in">
          <div className="relative rounded-2xl overflow-hidden shadow-hero">
            <img
              src={servicesImage}
              alt="Professional service and maintenance center"
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
              <div className="p-8 md:p-12 text-white max-w-2xl">
                <h3 className="text-3xl md:text-4xl font-bold mb-4">
                  Centrul Nostru de Service
                </h3>
                <p className="text-white/90 text-lg mb-6">
                  Facilități moderne și echipamente de ultimă generație pentru 
                  cele mai complexe reparații și revizii tehnice.
                </p>
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  Programează o Vizită
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-card rounded-2xl p-8 md:p-12 shadow-card">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-up">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Urgențe 24/7</h3>
              <p className="text-muted-foreground mb-2">+40 123 456 789</p>
              <p className="text-sm text-muted-foreground">
                Disponibil non-stop pentru situații de urgență
              </p>
            </div>
            
            <div className="text-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Program Service</h3>
              <p className="text-muted-foreground mb-2">Lun - Vin: 8:00 - 18:00</p>
              <p className="text-sm text-muted-foreground">
                Sâmbătă: 8:00 - 14:00
              </p>
            </div>
            
            <div className="text-center animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Locația Service</h3>
              <p className="text-muted-foreground mb-2">Str. Agricultorilor nr. 123</p>
              <p className="text-sm text-muted-foreground">
                Cluj-Napoca, România
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;