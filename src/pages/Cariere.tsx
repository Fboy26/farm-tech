import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MapPin, Clock, Users, TrendingUp, Heart, Briefcase } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Cariere = () => {
  const navigate = useNavigate();
  
  const jobs = [
    {
      title: "Tehnician Service Echipamente Agricole", 
      department: "Service",
      location: "București",
      type: "Full-time",
      experience: "2-5 ani",
      description: "Căutăm un tehnician experimentat pentru diagnoza, repararea și întreținerea echipamentelor agricole. Experiența cu motoare diesel și sisteme hidraulice este esențială.",
      requirements: [
        "Diplomă în mecanică/electronică sau echivalent",
        "Experiență în repararea utilajelor agricole",
        "Cunoștințe sisteme hidraulice și electrice",
        "Permis de conducere categoria B"
      ],
      benefits: [
        "Salariu competitiv + bonusuri",
        "Asigurare medicală privată",
        "Cursuri de specializare",
        "Mașină de serviciu"
      ]
    },
    {
      title: "Consultant Vânzări Echipamente",
      department: "Comercial", 
      location: "Cluj-Napoca",
      type: "Full-time",
      experience: "1-3 ani",
      description: "Poziție pentru o persoană motivată să dezvolte relații cu clienții și să ofere soluții tehnice personalizate pentru echipamente agricole.",
      requirements: [
        "Studii superioare (preferabil tehnică/agricolă)",
        "Experiență în vânzări B2B",
        "Cunoștințe de agricultură/mecanizație",
        "Abilități excelente de comunicare"
      ],
      benefits: [
        "Salariu de bază + comisioane atractive",
        "Plan de bonusuri anuale",
        "Training specializat",
        "Oportunități de avansare"
      ]
    },
    {
      title: "Inginer Proiectare Soluții Tehnice",
      department: "Tehnică",
      location: "Timișoara", 
      type: "Full-time",
      experience: "3-7 ani",
      description: "Responsabil pentru proiectarea și dezvoltarea de soluții tehnice personalizate pentru clienți, adaptarea echipamentelor la cerințe specifice.",
      requirements: [
        "Diplomă de inginer mecanic/agricol",
        "Experiență în proiectare CAD",
        "Cunoștințe avansate sisteme hidraulice",
        "Creativitate și gândire analitică"
      ],
      benefits: [
        "Salariu foarte competitiv",
        "Proiecte internaționale",
        "Echipamente moderne de lucru",
        "Dezvoltare profesională continuă"
      ]
    }
  ];

  const benefits = [
    {
      icon: TrendingUp,
      title: "Dezvoltare Profesională",
      description: "Cursuri de specializare, certificări internaționale și oportunități de avansare rapidă"
    },
    {
      icon: Heart,
      title: "Pachet de Beneficii",
      description: "Asigurare medicală, tichete de masă, bonusuri de performanță și zile libere suplimentare"
    },
    {
      icon: Users,
      title: "Echipă Unită",
      description: "Lucrezi alături de profesioniști pasionați într-un mediu colaborativ și prietenos"
    },
    {
      icon: Briefcase,
      title: "Tehnologie de Vârf",
      description: "Acces la cele mai moderne echipamente și tehnologii din industrie"
    }
  ];

  const values = [
    "Pasiunea pentru excelență în tot ce facem",
    "Respectul și aprecierea pentru fiecare membru al echipei",
    "Inovația continuă și deschiderea către nou",
    "Integritatea și transparența în toate relațiile",
    "Dezvoltarea sustenabilă și responsabilitatea socială"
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
                Cariere FARMTECH România
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Alătură-te echipei de profesioniști care transformă agricultura românească prin tehnologie și inovație. 
                Descoperă o carieră plină de provocări și oportunități de dezvoltare.
              </p>
            </div>
          </div>
        </section>

        {/* Current Openings */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Pozițiile Deschise
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Explorează oportunitățile de carieră disponibile și găsește poziția perfectă pentru tine.
              </p>
            </div>

            <div className="space-y-8">
              {jobs.map((job, index) => (
                <Card key={job.title} className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardHeader>
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <CardTitle className="text-2xl text-foreground mb-2">
                          {job.title}
                        </CardTitle>
                        <div className="flex flex-wrap gap-2">
                          <Badge variant="outline">{job.department}</Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {job.location}
                          </Badge>
                          <Badge variant="outline" className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {job.type}
                          </Badge>
                          <Badge variant="default">{job.experience}</Badge>
                        </div>
                      </div>
                      <Button variant="modern">
                        Aplică Acum
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-6">
                      {job.description}
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-3 text-foreground">Cerințe:</h4>
                        <ul className="space-y-2">
                          {job.requirements.map((req, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start">
                              <div className="w-2 h-2 bg-primary rounded-full mr-3 mt-2 flex-shrink-0" />
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h4 className="font-semibold mb-3 text-foreground">Beneficii:</h4>
                        <ul className="space-y-2">
                          {job.benefits.map((benefit, idx) => (
                            <li key={idx} className="text-sm text-muted-foreground flex items-start">
                              <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2 flex-shrink-0" />
                              {benefit}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Why Work With Us */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                De Ce FARMTECH România?
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Descoperă avantajele de a fi parte din echipa noastră de profesioniști dedicați.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {benefits.map((benefit, index) => (
                <Card key={benefit.title} className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up text-center" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
                      <benefit.icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-foreground">
                      {benefit.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Company Culture */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="animate-slide-up">
                <h2 className="text-4xl font-bold mb-6 text-foreground">
                  Cultura Noastră Organizațională
                </h2>
                <p className="text-muted-foreground mb-6 text-lg">
                  La FARMTECH România, credem că succesul vine din oameni pasionați care lucrează împreună 
                  pentru obiective comune. Cultura noastră se bazează pe respect mutual, inovație continuă 
                  și excelență în tot ce facem.
                </p>
                <div className="space-y-3">
                  {values.map((value, index) => (
                    <div key={index} className="flex items-start">
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 mt-3 flex-shrink-0" />
                      <p className="text-muted-foreground">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <img 
                  src="/placeholder.svg" 
                  alt="Echipa FARMTECH România"
                  className="w-full rounded-lg shadow-elegant"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Application Process */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Procesul de Aplicare
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Pasii simpli pentru a te alătura echipei FARMTECH România.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {[
                { step: "1", title: "Aplică Online", description: "Trimite CV-ul și scrisoarea de intenție pentru poziția dorită" },
                { step: "2", title: "Evaluare Dosare", description: "Echipa HR evaluează aplicațiile și selectează candidații potriviți" },
                { step: "3", title: "Interviu", description: "Discuție cu managerii de departament despre experiență și obiective" },
                { step: "4", title: "Decizie", description: "Comunicarea rezultatului și, pentru candidații selectați, începerea colaborării" }
              ].map((phase, index) => (
                <Card key={phase.step} className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up text-center" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                      {phase.step}
                    </div>
                    <h3 className="text-xl font-semibold mb-3 text-foreground">
                      {phase.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {phase.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Ești gata să îți începi cariera cu noi?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Nu vezi o poziție potrivită acum? Trimite-ne CV-ul tău și te vom contacta când se va deschide o oportunitate care ți se potrivește.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="modern" 
                size="lg"
                onClick={() => navigate('/contact')}
              >
                Trimite CV-ul Tău
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open('mailto:cariere@farmtech.ro')}
              >
                📧 cariere@farmtech.ro
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Cariere;