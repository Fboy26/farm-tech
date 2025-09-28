import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Award, 
  Truck, 
  Settings, 
  Target, 
  Heart, 
  CheckCircle,
  MapPin,
  Phone,
  Mail,
  Globe
} from "lucide-react";

const About = () => {
  const stats = [
    { number: "25+", label: "Ani de Experiență", icon: <Award className="w-6 h-6" /> },
    { number: "5000+", label: "Clienți Mulțumiți", icon: <Users className="w-6 h-6" /> },
    { number: "50+", label: "Modele Disponibile", icon: <Settings className="w-6 h-6" /> },
    { number: "24/7", label: "Suport Tehnic", icon: <Truck className="w-6 h-6" /> }
  ];

  const timeline = [
    {
      year: "1999",
      title: "Înființarea FarmTech România",
      description: "Prima companie specializată în importul și distribuția utilajelor agricole premium în România"
    },
    {
      year: "2005", 
      title: "Extinderea Națională",
      description: "Deschiderea primelor centre regionale de vânzări și service în Cluj, Timișoara și Constanța"
    },
    {
      year: "2010",
      title: "Parteneriat SCHÄFFER",
      description: "Devenim distribuitor oficial SCHÄFFER pentru România, marcând începutul unei colaborări de succes"
    },
    {
      year: "2015",
      title: "Certificare ISO 9001",
      description: "Obținerea certificării ISO 9001 pentru sistemul de management al calității"
    },
    {
      year: "2020",
      title: "Digitalizare Completă",
      description: "Lansarea platformei online și sistemului de management digital pentru clienți"
    },
    {
      year: "2024",
      title: "Lider de Piață",
      description: "Peste 5000 de utilaje livrate și poziția de lider pe piața românească de utilaje agricole"
    }
  ];

  const team = [
    {
      name: "Ing. Alexandru Popescu",
      position: "Director General",
      experience: "20+ ani",
      specialization: "Management & Strategie",
      image: "/api/placeholder/200/200"
    },
    {
      name: "Ing. Maria Ionescu", 
      position: "Director Tehnic",
      experience: "15+ ani",
      specialization: "Dezvoltare Tehnică",
      image: "/api/placeholder/200/200"
    },
    {
      name: "Ing. Gheorghe Radu",
      position: "Manager Vânzări",
      experience: "12+ ani", 
      specialization: "Consultanță Agricolă",
      image: "/api/placeholder/200/200"
    },
    {
      name: "Ing. Elena Marin",
      position: "Manager Service",
      experience: "18+ ani",
      specialization: "Service & Mentenanță",
      image: "/api/placeholder/200/200"
    }
  ];

  const values = [
    {
      icon: <Target className="w-8 h-8" />,
      title: "Excelență",
      description: "Oferim doar cele mai înalte standarde de calitate în produse și servicii"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Integritate", 
      description: "Construim relații de încredere pe termen lung cu toți partenerii noștri"
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Colaborare",
      description: "Lucrăm împreună cu clienții pentru a găsi cele mai bune soluții"
    },
    {
      icon: <CheckCircle className="w-8 h-8" />,
      title: "Inovație",
      description: "Adoptăm constant cele mai noi tehnologii pentru agricultură modernă"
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
              Despre FarmTech România
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 text-foreground">
              Peste <span className="text-primary">25 de Ani</span> de Excelență
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Suntem liderul pieței românești în domeniul utilajelor agricole premium, 
              oferind soluții complete pentru agricultura modernă și fermele comerciale.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className={`text-center hover-lift shadow-card animate-scale-in stagger-${index + 1}`}>
                <CardContent className="p-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-right">
              <Badge className="mb-4 bg-primary/10 text-primary">Povestea Noastră</Badge>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                De la Visiune la <span className="text-primary">Realitate</span>
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  FarmTech România s-a născut din pasiunea pentru agricultură și din dorința de a aduce 
                  tehnologia europeană de vârf în România. Am început cu o echipă mică, dar cu viziune 
                  mare - să transformăm agricultura românească prin tehnologie de calitate superioară.
                </p>
                <p>
                  Astăzi, după peste 25 de ani, suntem mândri să fim partenerii de încredere ai miilor 
                  de fermieri români. Fiecare utilaj livrat, fiecare fermă modernizată și fiecare client 
                  mulțumit ne consolidează poziția de lider de piață.
                </p>
                <p>
                  Misiunea noastră rămâne aceeași: să oferim soluții complete pentru agricultura modernă, 
                  susținute de cele mai înalte standarde de calitate și service profesionist.
                </p>
              </div>
            </div>
            <div className="animate-slide-up">
              <div className="relative">
                <img 
                  src="/api/placeholder/600/400" 
                  alt="FarmTech History"
                  className="rounded-2xl shadow-hero w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary">Evoluția Noastră</Badge>
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Momentele <span className="text-primary">Cheie</span>
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {timeline.map((event, index) => (
              <div key={index} className={`flex gap-8 mb-12 animate-slide-up stagger-${(index % 3) + 1}`}>
                <div className="flex flex-col items-center">
                  <div className="w-4 h-4 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                  {index < timeline.length - 1 && <div className="w-px bg-border flex-grow mt-4"></div>}
                </div>
                <Card className="flex-grow hover-lift shadow-card">
                  <CardContent className="p-6">
                    <Badge className="mb-3 bg-primary text-primary-foreground">{event.year}</Badge>
                    <h3 className="text-xl font-bold mb-3 text-foreground">{event.title}</h3>
                    <p className="text-muted-foreground">{event.description}</p>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary">Valorile Noastre</Badge>
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Principiile Care Ne <span className="text-primary">Ghidează</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className={`text-center hover-lift shadow-card animate-scale-in stagger-${index + 1}`}>
                <CardContent className="p-8">
                  <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-4 text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary">Echipa Noastră</Badge>
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Experții <span className="text-primary">FarmTech</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Echipa noastră de specialiști cu experiență vastă în domeniul agricol
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className={`text-center hover-lift shadow-card animate-slide-up stagger-${index + 1}`}>
                <CardContent className="p-6">
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-full h-full rounded-full object-cover shadow-lg"
                    />
                    <div className="absolute inset-0 rounded-full ring-4 ring-primary/20"></div>
                  </div>
                  <h3 className="text-lg font-bold mb-2 text-foreground">{member.name}</h3>
                  <p className="text-primary font-medium mb-2">{member.position}</p>
                  <Badge variant="secondary" className="mb-3">{member.experience}</Badge>
                  <p className="text-sm text-muted-foreground">{member.specialization}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-right">
              <Badge className="mb-4 bg-primary/10 text-primary">Să Vorbim</Badge>
              <h2 className="text-4xl font-bold mb-6 text-foreground">
                Pregătiți să Vă <span className="text-primary">Ajutăm</span>
              </h2>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                Echipa noastră de experți este gata să vă ofere consultanță profesională 
                și să găsească soluția perfectă pentru nevoile fermei dumneavoastră.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Sediul Central</div>
                    <div className="text-muted-foreground">Str. Agricultorilor Nr. 123, București</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Telefon</div>
                    <div className="text-muted-foreground">+40 21 123 456 789</div>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">Email</div>
                    <div className="text-muted-foreground">contact@farmtech.ro</div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="animate-slide-up">
              <Card className="shadow-hero hover-lift">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-foreground">Contactați-ne Astăzi</h3>
                  <div className="space-y-4">
                    <Button className="w-full bg-primary hover:bg-primary-hover text-primary-foreground">
                      Solicită Consultanță Gratuită
                    </Button>
                    <Button variant="outline" className="w-full">
                      Descarcă Catalogul PDF
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;