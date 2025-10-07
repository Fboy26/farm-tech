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
      title: "AREA SALES MANAGER (ASM)",
      department: "Vânzări",
      location: "România",
      type: "Full-time",
      experience: "Min. 1 an",
      description: "Ești o persoană comunicativă, ai entuziasm, spirit de echipă și inițiativă? Ești mândru de rezultatele obținute împreună cu echipele pe care le-ai coordonat până acum? Îți place să te asiguri de realizarea obiectivelor stabilite de companie împreună cu echipa pe care o conduci?",
      requirements: [
        "Studii superioare (în domeniul agricol sau tehnic constituie avantaj)",
        "Experiență într-o poziție similară minim 1 an",
        "Spirit de inițiativă și cooperare, de lucru în echipă",
        "Capacitate de analiză și sinteză",
        "Disponibilitate la program de lucru prelungit",
        "Disponibilitate de deplasare la clienții în zona de activitate",
        "Cunoștințe bune de limbă engleză (cunoașterea limbii germane constituie avantaj)",
        "Posesor permis de conducere categoria B"
      ],
      benefits: [
        "Salariu motivant și bonusuri de performanță",
        "Autoturism de serviciu (poate fi folosit și în interes personal)",
        "Training de specialitate în țară și în țările firmelor partenere"
      ]
    },
    {
      title: "REPREZENTANT VÂNZĂRI",
      department: "Comercial",
      location: "România",
      type: "Full-time",
      experience: "Experiență în vânzări - avantaj",
      description: "De la emiterea ofertei inițiale pentru vânzarea de utilaje agricole și până la plata integrală a lor, vei fi imaginea companiei și ne bazăm pe tine să oferim cele mai bune servicii clienților. Postul presupune activități de consultanță și vânzare directă la client.",
      requirements: [
        "Studii superioare (în domeniul agricol sau tehnic constituie avantaj)",
        "Experiență într-o poziție similară – reprezintă un avantaj",
        "Orientare către client",
        "Spirit de inițiativă și cooperare, de lucru în echipă",
        "Disponibilitate de deplasare la clienții în zona de activitate",
        "Cunoașterea limbii engleze sau germane constituie avantaj",
        "Permis de conducere auto categoria B"
      ],
      benefits: [
        "Salariu motivant și bonusuri de performanță",
        "Lucrul într-o echipă de profesioniști, dinamică și bine pregătită",
        "Laptop și mașină de serviciu",
        "Training de specialitate în țară și în Germania la firmele partenere"
      ]
    },
    {
      title: "ASISTENT MANAGER GENERAL",
      department: "Management",
      location: "România",
      type: "Full-time",
      experience: "Experiență similară - avantaj",
      description: "Postul presupune activități de suport acordate Managerului general. Comunicarea trebuie să fie atuul tău principal în contextul în care vei fi un reper important de contact între manageri, angajați și clienți.",
      requirements: [
        "Studii superioare (domeniul agricol constituie avantaj)",
        "Experiență într-o poziție similară – reprezintă un avantaj",
        "Bună cunoaștere a limbii engleze",
        "Bune cunoștințe de operare a calculatorului (Word și Excel)",
        "Abilități de organizare și prioritizare",
        "Excelente abilități de comunicare și muncă în echipă",
        "Persoană ambițioasă, creativă, proactivă"
      ],
      benefits: [
        "Salariu motivant",
        "Training de specialitate",
        "Echipă mare și tânără care te așteaptă cu brațele deschise",
        "Echipamente de lucru noi și facilități excelente"
      ]
    },
    {
      title: "MECANIC",
      department: "Service",
      location: "România",
      type: "Full-time",
      experience: "Experiență în reparații utilaje agricole",
      description: "Postul presupune activități specifice la utilajele agricole comercializate de firma noastră: demonstrații de funcționare a utilajelor la sediul clientului; punere în funcțiune, reviziile tehnice și reparațiile ulterioare a utilajelor.",
      requirements: [
        "Studii tehnice (Mecanică, Mecanică Agricolă, Agronomie sau Electromecanică)",
        "Experiență în reparații de utilaje agricole sau tractoare",
        "Interes pentru echipamentele agricole",
        "Spirit de inițiativă și cooperare",
        "Disponibilitate de deplasare la clienții care solicită reparații",
        "Permis de conducere categ. B"
      ],
      benefits: [
        "Salariu motivant și bonusuri de performanță",
        "Lucrul într-o echipă de profesioniști cu scule de lucru de ultimă generație",
        "Laptop și mașină de serviciu",
        "Training de specialitate în țară și în Germania la firmele partenere"
      ]
    },
    {
      title: "SECRETARĂ RECEPȚIE",
      department: "Administrativ",
      location: "România",
      type: "Full-time",
      experience: "Experiență similară - avantaj",
      description: "Postul presupune activități de suport acordat departamentului Vânzări.",
      requirements: [
        "Studii medii (studii superioare reprezintă un avantaj)",
        "Experiență într-o poziție similară – reprezintă un avantaj",
        "Orientare către client",
        "Cunoașterea limbii engleze sau germane constituie avantaj",
        "Bune cunoștințe de operare a calculatorului (Word și Excel)"
      ],
      benefits: [
        "Salariu motivant",
        "Lucrul într-o echipă de profesioniști, dinamică și bine pregătită",
        "Training de specialitate"
      ]
    },
    {
      title: "ASISTENT VÂNZĂRI",
      department: "Vânzări",
      location: "România",
      type: "Full-time",
      experience: "Experiență similară - avantaj",
      description: "Postul presupune activități de suport acordat către Area Sales Manager și Reprezentantul de vânzări, precum și de gestionare a ofertelor și a contractelor de vânzări.",
      requirements: [
        "Studii medii (domeniul agricol, constituie avantaj)",
        "Experiență într-o poziție similară – reprezintă un avantaj",
        "Orientare către client",
        "Cunoașterea limbii engleze sau germane constituie avantaj",
        "Bune cunoștințe de operare a calculatorului (pachet Office)"
      ],
      benefits: [
        "Salariu motivant și bonusuri de performanță",
        "Lucrul într-o echipă de profesioniști, dinamică și bine pregătită",
        "Training de specialitate"
      ]
    },
    {
      title: "COORDONATOR / SPECIALIST ACHIZIȚII",
      department: "Achiziții",
      location: "România",
      type: "Full-time",
      experience: "Min. 1 an experiență în achiziții",
      description: "Asigurarea achizițiilor de piese de schimb pentru mașinile și utilajele comercializate de compania noastră.",
      requirements: [
        "Minim 1 an experiență în domeniul de achiziții",
        "Cunoștințe bune de limba engleză",
        "Cunoștințe de limba germană - reprezintă avantaj",
        "Cunoștințe foarte bune în domeniul pachetului MS-Office",
        "Persoană organizată, cu bune abilități de prioritizare",
        "Capacitate de a respecta termenele limită și de a acorda atenție către detalii"
      ],
      benefits: [
        "Salariu motivant",
        "Transportul asigurat",
        "Lucrul într-o echipă de profesioniști, dinamică și bine pregătită"
      ]
    },
    {
      title: "CONTABIL JUNIOR",
      department: "Financiar-Contabil",
      location: "România",
      type: "Full-time",
      experience: "Min. 1 an experiență în contabilitate",
      description: "Asigurarea evidenței contabile conform normelor profesionale.",
      requirements: [
        "Minim 1 an experiență în domeniul financiar-contabil",
        "Cunoștințe de contabilitate și de legislație contabilă",
        "Abilități foarte bune de operare pe calculator – pachetul Microsoft Office, programe de contabilitate",
        "Limba engleză - nivel mediu",
        "Persoană organizată, cu bune abilități de prioritizare",
        "Capacitate de a respecta termenele limită și de a acorda atenție către detalii"
      ],
      benefits: [
        "Salariu motivant",
        "Transportul asigurat",
        "Lucrul într-o echipă de profesioniști, dinamică și bine pregătită"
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
                Cariere
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Dacă îți dorești o carieră de succes la FARM TECH SRL, primul pas este să ne trimiți CV-ul la adresa <strong>cv@farmtech.ro</strong>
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
                onClick={() => window.open('mailto:cv@farmtech.ro')}
              >
                📧 cv@farmtech.ro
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