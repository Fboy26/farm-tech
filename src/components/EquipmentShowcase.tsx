import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Wrench, Shield, Award } from "lucide-react";
import equipmentImage from "@/assets/equipment-showcase.jpg";
import constructionImage from "@/assets/construction-equipment.jpg";
import { useLanguage } from "@/contexts/LanguageContext";
import { useNavigate } from "react-router-dom";

const EquipmentShowcase = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  return (
    <section id="equipment" className="py-20 gradient-section">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            {t('showcase.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            {t('showcase.subtitle')}
          </p>
        </div>

        {/* Hero Equipment Image */}
        <div className="mb-16 animate-scale-in">
          <div className="relative rounded-2xl overflow-hidden shadow-hero">
            <img
              src={equipmentImage}
              alt="Professional agricultural equipment showcase"
              className="w-full h-64 md:h-96 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end">
              <div className="p-8 text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  {t('showcase.showroom')}
                </h3>
                <p className="text-white/90">
                  {t('showcase.showroom.desc')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Equipment Categories Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <Card className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={equipmentImage} 
                  alt="Tractoare Second Hand"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-8">
                <div className="text-6xl mb-6">🚜</div>
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                  {t('showcase.tractors.title')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('showcase.tractors.desc')}
                </p>
                <Button 
                  variant="modern" 
                  className="w-full group justify-start"
                  onClick={() => navigate('/utilaje-second-hand')}
                >
                  {t('showcase.tractors.btn')}
                  <ArrowRight className="w-4 h-4 ml-auto group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
          
          <Card className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up overflow-hidden">
            <CardContent className="p-0">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={constructionImage} 
                  alt="Schäffer construction equipment"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              </div>
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-smooth">
                  {t('showcase.equipment.title')}
                </h3>
                <p className="text-muted-foreground mb-6">
                  {t('showcase.equipment.desc')}
                </p>
                <Button 
                  variant="modern" 
                  className="w-full group justify-start"
                  onClick={() => window.open('https://www.schaeffer.de/en/construction/', '_blank')}
                >
                  {t('showcase.equipment.btn')}
                  <ArrowRight className="w-4 h-4 ml-auto group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center animate-slide-up">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">{t('showcase.quality.title')}</h3>
            <p className="text-muted-foreground">
              {t('showcase.quality.desc')}
            </p>
          </div>
          
          <div className="text-center animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Wrench className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">{t('showcase.service.title')}</h3>
            <p className="text-muted-foreground">
              {t('showcase.service.desc')}
            </p>
          </div>
          
          <div className="text-center animate-slide-up" style={{ animationDelay: "0.4s" }}>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold mb-2">{t('showcase.warranty.title')}</h3>
            <p className="text-muted-foreground">
              {t('showcase.warranty.desc')}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EquipmentShowcase;