import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Wrench, 
  Truck, 
  Users, 
  Shield, 
  Clock, 
  Award,
  Phone,
  CheckCircle,
  ArrowRight,
  Calendar,
  MapPin,
  Star
} from "lucide-react";

const Services = () => {
  const mainServices = [
    {
      icon: <Wrench className="w-12 h-12" />,
      title: "Service & Reparații",
      description: "Service complet pentru toate mărcile de utilaje agricole cu piese originale și tehnicie certificați",
      features: [
        "Diagnosticare computerizată",
        "Reparații pe teren",
        "Piese originale garantate",
        "Tehnicienii certificați"
      ],
      pricing: "De la 150 RON/oră",
      response: "24 ore",
      image: "/api/placeholder/400/300"
    },
    {
      icon: <Truck className="w-12 h-12" />,
      title: "Livrare & Transport",
      description: "Livrare rapidă și sigură în toată țara cu echipă specializată și echipamente profesionale",
      features: [
        "Transport specializat",
        "Asigurare completă", 
        "Livrare națională",
        "Punere în funcțiune"
      ],
      pricing: "Transport gratuit > 25.000 EUR",
      response: "2-5 zile",
      image: "/api/placeholder/400/300"
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: "Training & Consultanță",
      description: "Formare completă pentru operatori și consultanță specializată pentru optimizarea fermei",
      features: [
        "Cursuri pentru operatori",
        "Consultanță agricolă",
        "Optimizare procese",
        "Suport tehnic permanent"
      ],
      pricing: "Inclus în achiziție",
      response: "La cerere",
      image: "/api/placeholder/400/300"
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Garanție & Asigurare",
      description: "Protecție completă prin garanție extinsă și asigurări specializate pentru utilaje",
      features: [
        "Garanție până la 5 ani",
        "Asigurări specializate",
        "Înlocuire utilaj",
        "Acoperire națională"
      ],
      pricing: "De la 2% valoare utilaj",
      response: "Imediat",
      image: "/api/placeholder/400/300"
    }
  ];

  const additionalServices = [
    {
      title: "Mentenanță Preventivă",
      description: "Programe de mentenanță planificată pentru maximizarea duratei de viață",
      icon: <Calendar className="w-6 h-6" />
    },
    {
      title: "Piese de Schimb",
      description: "Stoc permanent de piese originale și compatibile pentru toate mărcile",
      icon: <Award className="w-6 h-6" />
    },
    {
      title: "Actualizări Software",
      description: "Menținerea la zi cu ultimele versiuni de software pentru utilaje moderne",
      icon: <Clock className="w-6 h-6" />
    },
    {
      title: "Inspecții Tehnice",
      description: "Verificări periodice pentru conformitatea și siguranța utilajelor",
      icon: <CheckCircle className="w-6 h-6" />
    }
  ];

  const servicePackages = [
    {
      name: "Essential",
      price: "299 RON/lună",
      description: "Pentru ferme mici și utilaje de bază",
      features: [
        "2 intervenții anuale incluse",
        "Suport telefonic în program",
        "Reducere 10% la piese",
        "Consultanță de bază"
      ],
      popular: false
    },
    {
      name: "Professional", 
      price: "599 RON/lună",
      description: "Pentru ferme medii cu multiple utilaje",
      features: [
        "4 intervenții anuale incluse",
        "Suport telefonic 24/7",
        "Reducere 20% la piese",
        "Mentenanță preventivă",
        "Training operatori",
        "Consultanță specializată"
      ],
      popular: true
    },
    {
      name: "Enterprise",
      price: "La cerere",
      description: "Pentru ferme mari și companii agricole",
      features: [
        "Intervenții nelimitate",
        "Tehnician dedicat",
        "Reducere 30% la piese",
        "Mentenanță completă",
        "Training avansat",
        "Consultanță strategică",
        "Garanție extinsă"
      ],
      popular: false
    }
  ];

  const testimonials = [
    {
      name: "Ion Popescu",
      company: "Ferma Popescu SRL",
      quote: "Serviciul FarmTech este excepțional. Răspund rapid la orice problemă și folosesc doar piese originale.",
      rating: 5,
      image: "/api/placeholder/100/100"
    },
    {
      name: "Maria Ionescu", 
      company: "Agro Vest SA",
      quote: "Colaborăm cu ei de 10 ani. Profesionalismul și promptitudinea lor ne-au ajutat să evităm multe opriri neplănuite.",
      rating: 5,
      image: "/api/placeholder/100/100"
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
              Servicii Complete
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 text-foreground">
              Service <span className="text-primary">Professional</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Echipa noastră de tehnicieni certificați oferă servicii complete de mentenanță, 
              reparații și suport tehnic pentru toate tipurile de utilaje agricole.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary">Serviciile Noastre Principale</Badge>
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Soluții <span className="text-primary">Complete</span>
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-8">
            {mainServices.map((service, index) => (
              <Card key={index} className={`hover-lift shadow-card hover:shadow-hero transition-all duration-500 animate-scale-in stagger-${(index % 2) + 1}`}>
                <CardContent className="p-0">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4">
                      <div className="w-12 h-12 bg-primary/90 backdrop-blur-sm rounded-full flex items-center justify-center text-primary-foreground mb-2">
                        {service.icon}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="text-2xl font-bold mb-3 text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground mb-6">{service.description}</p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center text-sm">
                          <CheckCircle className="w-4 h-4 mr-2 text-primary flex-shrink-0" />
                          <span className="text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex justify-between items-center pt-4 border-t border-border/30">
                      <div>
                        <div className="text-sm text-muted-foreground">Preț de la</div>
                        <div className="font-bold text-primary">{service.pricing}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm text-muted-foreground">Timp răspuns</div>
                        <div className="font-medium text-foreground">{service.response}</div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Servicii <span className="text-primary">Suplimentare</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <Card key={index} className={`text-center hover-lift shadow-card animate-slide-up stagger-${index + 1}`}>
                <CardContent className="p-6">
                  <div className="w-12 h-12 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {service.icon}
                  </div>
                  <h3 className="font-bold mb-3 text-foreground">{service.title}</h3>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <Badge className="mb-4 bg-primary/10 text-primary">Pachete de Servicii</Badge>
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Alegeți Pachetul <span className="text-primary">Potrivit</span>
            </h2>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {servicePackages.map((pkg, index) => (
              <Card key={index} className={`relative hover-lift shadow-card hover:shadow-hero transition-all duration-500 animate-scale-in stagger-${index + 1} ${
                pkg.popular ? 'ring-2 ring-primary/50 shadow-hero' : ''
              }`}>
                {pkg.popular && (
                  <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-primary-foreground">
                    Cel Mai Popular
                  </Badge>
                )}
                
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <h3 className="text-2xl font-bold mb-2 text-foreground">{pkg.name}</h3>
                    <div className="text-3xl font-bold text-primary mb-2">{pkg.price}</div>
                    <p className="text-muted-foreground text-sm">{pkg.description}</p>
                  </div>
                  
                  <div className="space-y-3 mb-8">
                    {pkg.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center text-sm">
                        <CheckCircle className="w-4 h-4 mr-3 text-primary flex-shrink-0" />
                        <span className="text-muted-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Button className={`w-full ${pkg.popular ? 'bg-primary hover:bg-primary-hover' : ''}`}>
                    {pkg.name === 'Enterprise' ? 'Contactează-ne' : 'Alege Pachetul'}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Ce Spun <span className="text-primary">Clienții</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className={`hover-lift shadow-card animate-slide-up stagger-${index + 1}`}>
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-16 h-16 rounded-full mr-4"
                    />
                    <div>
                      <div className="font-bold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                      <div className="flex gap-1 mt-1">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                        ))}
                      </div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto shadow-hero animate-fade-in-delayed">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                <Phone className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                Urgență? Suntem <span className="text-primary">Aici!</span>
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Serviciul nostru de urgență funcționează 24/7 pentru situațiile critice. 
                Nu lăsăm nicio fermă fără suport tehnic profesional.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground">
                  <Phone className="w-5 h-5 mr-2" />
                  Apel Urgență: +40 21 123 456 789
                </Button>
                <Button variant="outline" size="lg">
                  Programează Service
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;