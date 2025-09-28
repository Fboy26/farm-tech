import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Users,
  MessageSquare,
  Send,
  CheckCircle,
  Calendar
} from "lucide-react";

const Contact = () => {
  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: "Telefon",
      details: ["+40 21 123 456 789", "+40 21 987 654 321"],
      description: "Luni - Vineri: 08:00 - 18:00",
      action: "Sună Acum"
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: "Email",
      details: ["contact@farmtech.ro", "service@farmtech.ro"],
      description: "Răspundem în max 2 ore",
      action: "Trimite Email"
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "WhatsApp",
      details: ["+40 723 456 789"],
      description: "Chat în timp real",
      action: "Deschide Chat"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Programare", 
      details: ["Online sau telefonic"],
      description: "Consultanță personalizată",
      action: "Programează"
    }
  ];

  const locations = [
    {
      name: "Sediul Central București",
      address: "Str. Agricultorilor Nr. 123, Sector 1, București",
      phone: "+40 21 123 456 789",
      email: "bucuresti@farmtech.ro",
      hours: "Luni - Vineri: 08:00 - 18:00, Sâmbătă: 09:00 - 14:00",
      services: ["Vânzări", "Service", "Showroom", "Piese de schimb"],
      manager: "Ing. Alexandru Popescu"
    },
    {
      name: "Centrul Regional Cluj",
      address: "Str. Industriei Nr. 45, Cluj-Napoca",
      phone: "+40 264 123 456",
      email: "cluj@farmtech.ro", 
      hours: "Luni - Vineri: 08:00 - 17:00",
      services: ["Vânzări", "Service", "Consultanță"],
      manager: "Ing. Maria Ionescu"
    },
    {
      name: "Centrul Regional Timișoara", 
      address: "Calea Aradului Nr. 78, Timișoara",
      phone: "+40 256 789 123",
      email: "timisoara@farmtech.ro",
      hours: "Luni - Vineri: 08:00 - 17:00",
      services: ["Vânzări", "Service", "Training"],
      manager: "Ing. Gheorghe Radu"
    },
    {
      name: "Centrul Regional Constanța",
      address: "Șos. Națională Nr. 156, Constanța", 
      phone: "+40 241 654 321",
      email: "constanta@farmtech.ro",
      hours: "Luni - Vineri: 08:00 - 17:00",
      services: ["Vânzări", "Service"],
      manager: "Ing. Elena Marin"
    }
  ];

  const departments = [
    {
      name: "Vânzări & Consultanță",
      email: "sales@farmtech.ro",
      phone: "+40 21 123 456 789",
      description: "Pentru informații despre produse și oferte personalizate"
    },
    {
      name: "Service & Suport Tehnic", 
      email: "service@farmtech.ro",
      phone: "+40 21 123 456 790",
      description: "Pentru programări service și asistență tehnică"
    },
    {
      name: "Piese de Schimb",
      email: "parts@farmtech.ro", 
      phone: "+40 21 123 456 791",
      description: "Pentru comenzi piese originale și compatibile"
    },
    {
      name: "Financiar & Facturare",
      email: "finance@farmtech.ro",
      phone: "+40 21 123 456 792", 
      description: "Pentru aspecte financiare și opțiuni de plată"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary/10 via-background to-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <Badge className="mb-6 bg-primary/10 text-primary">
              Să Vorbim
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 text-foreground">
              Contactează <span className="text-primary">Experții</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Echipa noastră de specialiști este gata să vă ofere consultanță profesională 
              și să găsească soluția perfectă pentru nevoile fermei dumneavoastră.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {contactMethods.map((method, index) => (
              <Card key={index} className={`text-center hover-lift shadow-card animate-scale-in stagger-${index + 1}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {method.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{method.title}</h3>
                  <div className="space-y-1 mb-3">
                    {method.details.map((detail, idx) => (
                      <div key={idx} className="text-muted-foreground font-medium">{detail}</div>
                    ))}
                  </div>
                  <p className="text-sm text-muted-foreground mb-6">{method.description}</p>
                  <Button variant="outline" className="w-full hover-glow">
                    {method.action}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="animate-slide-right">
              <Card className="shadow-hero">
                <CardContent className="p-8">
                  <h2 className="text-3xl font-bold mb-6 text-foreground">
                    Trimite-ne un <span className="text-primary">Mesaj</span>
                  </h2>
                  
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Nume *
                        </label>
                        <Input placeholder="Numele dumneavoastră" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Prenume *
                        </label>
                        <Input placeholder="Prenumele dumneavoastră" />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email *
                        </label>
                        <Input type="email" placeholder="email@exemplu.ro" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Telefon *
                        </label>
                        <Input type="tel" placeholder="+40 123 456 789" />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Compania
                      </label>
                      <Input placeholder="Numele companiei (opțional)" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Subiect *
                      </label>
                      <Input placeholder="Subiectul mesajului" />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Mesaj *
                      </label>
                      <Textarea 
                        placeholder="Descrieți nevoile dumneavoastră..."
                        rows={5}
                      />
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <input type="checkbox" id="privacy" className="rounded border-border" />
                      <label htmlFor="privacy" className="text-sm text-muted-foreground">
                        Sunt de acord cu procesarea datelor personale conform GDPR
                      </label>
                    </div>
                    
                    <Button className="w-full bg-primary hover:bg-primary-hover text-primary-foreground">
                      <Send className="w-4 h-4 mr-2" />
                      Trimite Mesajul
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
            
            {/* Map & Quick Info */}
            <div className="animate-slide-up space-y-8">
              <Card className="shadow-card">
                <CardContent className="p-0">
                  <div className="h-64 bg-gradient-to-br from-primary/10 to-primary/5 rounded-t-lg flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                      <h3 className="text-xl font-bold text-foreground">Hartă Interactivă</h3>
                      <p className="text-muted-foreground">Vezi toate locațiile noastre</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold mb-4 text-foreground">Sediul Central București</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>📍 Str. Agricultorilor Nr. 123, Sector 1</p>
                      <p>🕒 Luni - Vineri: 08:00 - 18:00</p>
                      <p>📞 +40 21 123 456 789</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-foreground">
                    De ce să ne <span className="text-primary">Alegeți?</span>
                  </h3>
                  <div className="space-y-4">
                    {[
                      "Răspuns rapid în max 2 ore",
                      "Consultanță gratuită și personalizată", 
                      "25+ ani experiență în domeniu",
                      "Echipă de experți certificați",
                      "Suport tehnic permanent"
                    ].map((benefit, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{benefit}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary">Rețeaua Națională</Badge>
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Locațiile <span className="text-primary">Noastre</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Prezență națională cu centre specializate în toate regiunile țării
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {locations.map((location, index) => (
              <Card key={index} className={`hover-lift shadow-card animate-slide-up stagger-${(index % 2) + 1}`}>
                <CardContent className="p-8">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary flex-shrink-0">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 text-foreground">{location.name}</h3>
                      <p className="text-muted-foreground text-sm">{location.address}</p>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div>
                      <div className="text-sm font-medium text-foreground mb-1">Telefon</div>
                      <div className="text-sm text-muted-foreground">{location.phone}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground mb-1">Email</div>
                      <div className="text-sm text-muted-foreground">{location.email}</div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-sm font-medium text-foreground mb-2 flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      Program de Lucru
                    </div>
                    <div className="text-sm text-muted-foreground">{location.hours}</div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-sm font-medium text-foreground mb-3">Servicii Disponibile</div>
                    <div className="flex flex-wrap gap-2">
                      {location.services.map((service, idx) => (
                        <Badge key={idx} variant="secondary" className="text-xs">
                          {service}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-border/30">
                    <div className="text-sm text-muted-foreground">
                      Manager: <span className="font-medium text-foreground">{location.manager}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      Contactează
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Departamente <span className="text-primary">Specializate</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Contactați direct departamentul potrivit pentru o rezolvare rapidă
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <Card key={index} className={`text-center hover-lift shadow-card animate-scale-in stagger-${index + 1}`}>
                <CardContent className="p-6">
                  <h3 className="font-bold mb-3 text-foreground">{dept.name}</h3>
                  <div className="space-y-2 mb-4">
                    <div className="text-sm text-muted-foreground">📧 {dept.email}</div>
                    <div className="text-sm text-muted-foreground">📞 {dept.phone}</div>
                  </div>
                  <p className="text-xs text-muted-foreground">{dept.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;