import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import romaniaMap from "@/assets/romania-locations-map.png";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Users, Award, Target, Heart, Globe, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Companie = () => {
  const navigate = useNavigate();
  
  const values = [
    {
      icon: Award,
      title: "Excelență",
      description: "Ne străduim să oferim cele mai înalte standarde de calitate în toate produsele și serviciile noastre."
    },
    {
      icon: Heart,
      title: "Integritate",
      description: "Construim relații pe termen lung bazate pe încredere, transparență și onestitate."
    },
    {
      icon: Zap,
      title: "Inovație",
      description: "Îmbrățișăm tehnologiile moderne pentru a oferi soluții de vârf în agricultură."
    },
    {
      icon: Users,
      title: "Parteneriat",
      description: "Colaborăm strâns cu clienții pentru a înțelege și răspunde nevoilor lor specifice."
    }
  ];

  const timeline = [
    {
      year: "1995",
      title: "Înființarea Companiei",
      description: "FARMTECH România a fost înființată cu viziunea de a moderniza agricultura românească prin tehnologie avansată."
    },
    {
      year: "2000",
      title: "Primul Parteneriat Internațional",
      description: "Am devenit distribuitor oficial SCHÄFFER pentru România, aducând tehnologia germană în țara noastră."
    },
    {
      year: "2005",
      title: "Extinderea Serviciilor", 
      description: "Am lansat serviciile complete de mentenanță și am deschis primul centru de service autorizat."
    },
    {
      year: "2010",
      title: "Rețeaua Națională",
      description: "Am extins prezența la nivel național cu o rețea de dealeri și centre de service în toată țara."
    },
    {
      year: "2015",
      title: "Diversificarea Produselor",
      description: "Am adăugat noi branduri precum Teagle, Garant și alte echipamente specializate."
    },
    {
      year: "2020",
      title: "Digitalizarea Serviciilor",
      description: "Am implementat platforme digitale pentru service, comenzi online și suport tehnic virtual."
    },
    {
      year: "2024",
      title: "Viitorul Sustenabil",
      description: "Ne concentrăm pe soluții ecologice și tehnologii sustenabile pentru agricultura viitorului."
    }
  ];

  const team = [
    {
      name: "Dr. Adrian Popescu",
      position: "Director General",
      description: "Cu peste 25 de ani de experiență în industria agricolă, Adrian conduce strategia companiei către inovație și durabilitate.",
      image: "/placeholder.svg"
    },
    {
      name: "Ing. Maria Ionescu", 
      position: "Director Tehnic",
      description: "Expert în tehnologii agricole moderne, Maria supervizează dezvoltarea tehnică și implementarea soluțiilor inovatoare.",
      image: "/placeholder.svg"
    },
    {
      name: "Ing. Gheorghe Dumitrescu",
      position: "Director Comercial", 
      description: "Responsabil pentru dezvoltarea parteneriatului cu clienții și extinderea rețelei de distribuție națională.",
      image: "/placeholder.svg"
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
                Despre FARMTECH România
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                De peste 29 de ani, suntem liderul în furnizarea de echipamente agricole moderne în România. 
                Pasiunea pentru inovație și excelență ne definește fiecare zi.
              </p>
            </div>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-up">
                <h2 className="text-4xl font-bold mb-6 text-foreground">
                  Povestea Noastră
                </h2>
                <p className="text-muted-foreground mb-6 text-lg">
                  FARMTECH România s-a născut din viziunea de a moderniza agricultura românească 
                  prin aducerea celor mai avansate tehnologii din lume. Începând ca o mică companie 
                  cu mari aspirații, am crescut să devenim cel mai de încredere partener pentru 
                  fermieri din întreaga țară.
                </p>
                <p className="text-muted-foreground mb-6">
                  Astăzi, suntem mândri să reprezentăm branduri de renume mondial precum SCHÄFFER, 
                  Teagle, Garant și multe altele, oferind nu doar echipamente de top, ci și servicii 
                  complete de suport, mentenanță și consultanță tehnică.
                </p>
                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">29+</div>
                    <div className="text-sm text-muted-foreground">Ani de Experiență</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">5000+</div>
                    <div className="text-sm text-muted-foreground">Clienți Mulțumiți</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary">15+</div>
                    <div className="text-sm text-muted-foreground">Branduri Reprezentate</div>
                  </div>
                </div>
              </div>
              <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <img 
                  src={romaniaMap} 
                  alt="FARMTECH România - Locații în toată țara"
                  className="w-full rounded-lg shadow-elegant"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Valorile Noastre
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Principiile fundamentale care ne ghidează în fiecare decizie și acțiune.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {values.map((value, index) => (
                <Card key={value.title} className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                      <value.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-foreground">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Istoria Noastră
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Momentele cheie care au definit evoluția FARMTECH România de-a lungul anilor.
              </p>
            </div>

            <div className="relative">
              <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary/20"></div>
              
              {timeline.map((event, index) => (
                <div key={event.year} className={`relative flex items-center mb-8 animate-slide-up ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className={`w-5/12 ${index % 2 === 0 ? 'text-right pr-8' : 'text-left pl-8'}`}>
                    <Card className="shadow-card">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-primary mb-2">{event.year}</div>
                        <h3 className="text-xl font-semibold mb-3 text-foreground">{event.title}</h3>
                        <p className="text-muted-foreground">{event.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-background"></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Echipa de Conducere
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Profesioniștii dedicați care conduc FARMTECH România către viitor.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {team.map((member, index) => (
                <Card key={member.name} className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6 text-center">
                    <img 
                      src={member.image} 
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                    />
                    <h3 className="text-xl font-semibold mb-2 text-foreground">
                      {member.name}
                    </h3>
                    <div className="text-primary font-medium mb-4">
                      {member.position}
                    </div>
                    <p className="text-muted-foreground">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <Card className="shadow-card animate-slide-up">
                <CardContent className="p-8">
                  <Target className="w-12 h-12 text-primary mb-6" />
                  <h3 className="text-3xl font-bold mb-4 text-foreground">Misiunea Noastră</h3>
                  <p className="text-muted-foreground text-lg">
                    Să transformăm agricultura românească prin furnizarea de echipamente și servicii 
                    de cea mai înaltă calitate, contribuind la prosperitatea și sustenabilitatea 
                    fermierilor români.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-card animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-8">
                  <Globe className="w-12 h-12 text-primary mb-6" />
                  <h3 className="text-3xl font-bold mb-4 text-foreground">Viziunea Noastră</h3>
                  <p className="text-muted-foreground text-lg">
                    Să fim liderul recunoscut în Europa de Est în domeniul echipamentelor agricole, 
                    promovând inovația, durabilitatea și excelența în toate aspectele activității noastre.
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
              Vrei să faci parte din povestea noastră?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Alătură-te echipei FARMTECH România sau devino partenerul nostru în modernizarea agriculturii românești.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="modern" 
                size="lg"
                onClick={() => navigate('/cariere')}
              >
                Carierele FARMTECH
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate('/contact')}
              >
                Contactează-ne
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Companie;