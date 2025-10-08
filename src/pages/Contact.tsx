import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useLanguage } from "@/contexts/LanguageContext";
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
  const { t } = useLanguage();
  const contactMethods = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: t('contact.method.phone'),
      details: ["0727 554 554", "0786 552 873"],
      description: t('contact.method.phone.desc'),
      action: t('contact.method.phone.action')
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: t('contact.method.email'),
      details: ["office@farmtech.ro", "tehnic@farmtech.ro"],
      description: t('contact.method.email.desc'),
      action: t('contact.method.email.action')
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: t('contact.method.whatsapp'),
      details: ["0727 554 554"],
      description: t('contact.method.whatsapp.desc'),
      action: t('contact.method.whatsapp.action')
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: t('contact.method.schedule'), 
      details: [t('contact.method.schedule.details')],
      description: t('contact.method.schedule.desc'),
      action: t('contact.method.schedule.action')
    }
  ];

  const locations = [
    {
      name: "Saftica (Ilfov)",
      address: "Str. Calea Bucuresti, nr. 115B, Saftica, Judet Ilfov",
      phone: "0727 554 554",
      email: "office@farmtech.ro",
      hours: t('contact.location.hours'),
      services: [t('contact.service.sales'), t('contact.service.service'), t('contact.service.showroom'), t('contact.service.parts')],
      manager: t('contact.location.manager')
    },
    {
      name: "Cluj",
      address: "Str. Principala, nr 19, Loc. Jucu Herghelie, Com. Jucu, Jud. Cluj",
      phone: "0720 030 357",
      email: "cluj@farmtech.ro", 
      hours: t('contact.location.hours'),
      services: [t('contact.service.sales'), t('contact.service.service'), t('contact.service.consulting')],
      manager: t('contact.location.manager')
    },
    {
      name: "Timisoara", 
      address: "Ghiroda, Calea Lugojului, nr 67, Jud. Timis",
      phone: "0726 221 335",
      email: "timis@farmtech.ro",
      hours: t('contact.location.hours'),
      services: [t('contact.service.sales'), t('contact.service.service'), t('contact.service.training')],
      manager: t('contact.location.manager')
    },
    {
      name: "Ovidiu (Constanta)",
      address: "Str. Tulcei, nr. 1B, oras Ovidiu, judet Constanta", 
      phone: "0722 546 894",
      email: "constanta@farmtech.ro",
      hours: t('contact.location.hours'),
      services: [t('contact.service.sales'), t('contact.service.service')],
      manager: t('contact.location.manager')
    },
    {
      name: "Drajna (Calarasi)",
      address: "Strada Soarelui nr. 32 bis, Sat. Drajna Noua, Com. Dragalina, Jud. Calarasi",
      phone: "0786 552 875",
      email: "calarasi@farmtech.ro",
      hours: t('contact.location.hours'),
      services: [t('contact.service.sales'), t('contact.service.service')],
      manager: t('contact.location.manager')
    },
    {
      name: "Roman (Neamt)",
      address: "Sat Traian, comuna Sabaoani, judetul Neamt, strada Calea Romanului, numarul 25",
      phone: "0784 821 823",
      email: "roman@farmtech.ro",
      hours: t('contact.location.hours'),
      services: [t('contact.service.sales'), t('contact.service.service')],
      manager: t('contact.location.manager')
    }
  ];

  const departments = [
    {
      name: t('contact.dept.sales'),
      email: "vanzari@farmtech.ro",
      phone: "0786 552 873",
      description: t('contact.dept.sales.desc')
    },
    {
      name: t('contact.dept.service'), 
      email: "tehnic@farmtech.ro",
      phone: "0752 202 837",
      description: t('contact.dept.service.desc')
    },
    {
      name: t('contact.dept.parts'),
      email: "piese@farmtech.ro", 
      phone: "0728 997 175",
      description: t('contact.dept.parts.desc')
    },
    {
      name: t('contact.dept.careers'),
      email: "cv@farmtech.ro",
      phone: "0727 554 554", 
      description: t('contact.dept.careers.desc')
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
              {t('contact.badge')}
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 text-foreground">
              {t('contact.hero.title')} <span className="text-primary">{t('contact.hero.title.highlight')}</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              {t('contact.hero.subtitle')}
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
                    {t('contact.form.title')} <span className="text-primary">{t('contact.form.title.highlight')}</span>
                  </h2>
                  
                  <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t('contact.form.firstname')} *
                        </label>
                        <Input placeholder={t('contact.form.firstname.placeholder')} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t('contact.form.lastname')} *
                        </label>
                        <Input placeholder={t('contact.form.lastname.placeholder')} />
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t('contact.email')} *
                        </label>
                        <Input type="email" placeholder={t('contact.form.email.placeholder')} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          {t('contact.phone')} *
                        </label>
                        <Input type="tel" placeholder={t('contact.form.phone.placeholder')} />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t('contact.form.company')}
                      </label>
                      <Input placeholder={t('contact.form.company.placeholder')} />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t('contact.form.subject')} *
                      </label>
                      <Input placeholder={t('contact.form.subject.placeholder')} />
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        {t('contact.message')} *
                      </label>
                      <Textarea 
                        placeholder={t('contact.form.message.placeholder')}
                        rows={5}
                      />
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <input type="checkbox" id="privacy" className="rounded border-border" />
                      <label htmlFor="privacy" className="text-sm text-muted-foreground">
                        {t('contact.form.gdpr')}
                      </label>
                    </div>
                    
                    <Button className="w-full bg-primary hover:bg-primary-hover text-primary-foreground">
                      <Send className="w-4 h-4 mr-2" />
                      {t('contact.form.submit')}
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
                      <h3 className="text-xl font-bold text-foreground">{t('contact.map.title')}</h3>
                      <p className="text-muted-foreground">{t('contact.map.subtitle')}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold mb-4 text-foreground">{t('contact.headquarters')}</h3>
                    <div className="space-y-2 text-sm text-muted-foreground">
                      <p>📍 Str. Calea Bucuresti, nr. 115B, Saftica, Judet Ilfov</p>
                      <p>🕒 {t('contact.headquarters.hours')}</p>
                      <p>📞 0727 554 554</p>
                      <p>✉️ office@farmtech.ro</p>
                      <p>🏢 C.U.I.: RO 17618570</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="shadow-card">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-4 text-foreground">
                    {t('contact.why.title')} <span className="text-primary">{t('contact.why.title.highlight')}</span>
                  </h3>
                  <div className="space-y-4">
                    {[
                      t('contact.why.benefit1'),
                      t('contact.why.benefit2'), 
                      t('contact.why.benefit3'),
                      t('contact.why.benefit4'),
                      t('contact.why.benefit5')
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
            <Badge className="mb-4 bg-primary/10 text-primary">{t('contact.locations.badge')}</Badge>
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              {t('contact.locations.title')} <span className="text-primary">{t('contact.locations.title.highlight')}</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              {t('contact.locations.subtitle')}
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
                      <div className="text-sm font-medium text-foreground mb-1">{t('contact.location.phone')}</div>
                      <div className="text-sm text-muted-foreground">{location.phone}</div>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-foreground mb-1">{t('contact.location.email')}</div>
                      <div className="text-sm text-muted-foreground">{location.email}</div>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-sm font-medium text-foreground mb-2 flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {t('contact.location.hours')}
                    </div>
                    <div className="text-sm text-muted-foreground">{location.hours}</div>
                  </div>
                  
                  <div className="mb-6">
                    <div className="text-sm font-medium text-foreground mb-3">{t('contact.location.services')}</div>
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
                      {t('contact.location.manager')}: <span className="font-medium text-foreground">{location.manager}</span>
                    </div>
                    <Button variant="outline" size="sm">
                      {t('contact.location.action')}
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
              {t('contact.departments.title')} <span className="text-primary">{t('contact.departments.title.highlight')}</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              {t('contact.departments.subtitle')}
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