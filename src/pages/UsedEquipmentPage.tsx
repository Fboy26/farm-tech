import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Phone, Mail, Check } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import catTH407A from "@/assets/cat-th407a.jpg";
import merlotP34 from "@/assets/merlot-p34.jpg";
import johnDeere6420 from "@/assets/john-deere-6420.jpg";
import caseIHMX270 from "@/assets/case-ih-mx270.jpg";

const UsedEquipmentPage = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const equipment = [
    {
      id: 1,
      name: "Cat TH407A",
      brand: "Caterpillar",
      image: catTH407A,
      year: "2012",
      hours: "6400 h",
      price: "25.000 Euro + TVA",
      condition: t('usedpage.perfect'),
      features: [
        t('usedpage.feature1'),
        t('usedpage.feature2'),
        t('usedpage.feature3')
      ]
    },
    {
      id: 2,
      name: "Merlot P34",
      brand: "Merlot",
      image: merlotP34,
      year: "2006",
      hours: "9000 h",
      price: "13.000 Euro + TVA",
      condition: t('usedpage.perfect'),
      features: [
        t('usedpage.feature1'),
        t('usedpage.feature2'),
        t('usedpage.feature4')
      ]
    },
    {
      id: 3,
      name: "John Deere 6420",
      brand: "John Deere",
      image: johnDeere6420,
      year: "2008",
      hours: "7500 h",
      price: "28.500 Euro + TVA",
      condition: t('usedpage.perfect'),
      features: [
        t('usedpage.feature1'),
        t('usedpage.feature2'),
        t('usedpage.feature3')
      ]
    },
    {
      id: 4,
      name: "Case IH MX270",
      brand: "Case IH",
      image: caseIHMX270,
      year: "2010",
      hours: "8200 h",
      price: "32.000 Euro + TVA",
      condition: t('usedpage.perfect'),
      features: [
        t('usedpage.feature1'),
        t('usedpage.feature2'),
        t('usedpage.feature3')
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-b from-muted/50 to-background overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20"></div>
        
        <div className="container mx-auto px-4 relative">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="mb-8 group"
          >
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            {t('usedpage.back')}
          </Button>

          <div className="text-center max-w-4xl mx-auto animate-fade-in">
            <div className="text-6xl mb-6">🚜</div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
              {t('usedpage.title')}
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              {t('usedpage.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Equipment Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {equipment.map((item, index) => (
              <Card
                key={item.id}
                className="group overflow-hidden shadow-card hover:shadow-elegant transition-all duration-500 animate-scale-in border-2 border-border/50 hover:border-primary/30"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="aspect-[16/10] relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="text-lg px-4 py-2 font-bold">
                      {item.price}
                    </Badge>
                  </div>
                </div>

                <CardContent className="p-6">
                  <div className="mb-4">
                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {item.name}
                    </h3>
                    <p className="text-muted-foreground">{item.brand}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                      <p className="text-sm text-muted-foreground">{t('usedpage.year')}</p>
                      <p className="font-semibold text-foreground">{item.year}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{t('usedpage.hours')}</p>
                      <p className="font-semibold text-foreground">{item.hours}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <Badge variant="outline" className="mb-4">
                      {item.condition}
                    </Badge>
                    <div className="space-y-2">
                      {item.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <Check className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full" variant="premium">
                    {t('usedpage.contact_btn')}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <Card className="max-w-3xl mx-auto shadow-elegant border-2 border-primary/20">
            <CardContent className="p-8 text-center">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                {t('usedpage.interested_title')}
              </h2>
              <p className="text-muted-foreground mb-8">
                {t('usedpage.interested_subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="premium" className="group">
                  <Phone className="mr-2 h-5 w-5" />
                  {t('usedpage.call')}
                </Button>
                <Button size="lg" variant="outline" onClick={() => navigate("/contact")}>
                  <Mail className="mr-2 h-5 w-5" />
                  {t('usedpage.email')}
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

export default UsedEquipmentPage;
