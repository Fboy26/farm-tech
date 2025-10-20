import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import farmtechLogo from "@/assets/farmtech-logo-red.png";

const Brands = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  const brands = [
    {
      name: "STRAUTMANN",
      description: "Pioneering agricultural solutions through innovation, performance, and reliability.",
      specialty: "Compactaders, Mixers, Balers, Indirts",
      country: "Germany",
      route: "/brands/strautmann",
      logo: "https://www.strautmann.com/sites/default/files/styles/16_9/public/2021-12/logo_strautmann_-_strautmann_gelb_-_gruen_8_5_2.jpg?itok=kkb70yXK",
    },
    {
      name: "TEAGLE",
      description: "British engineering excellence delivering innovative agricultural machinery solutions.",
      specialty: "Spreaders, Grain Baggers, Mixer Wagons",
      country: "United Kingdom",
      route: "/brands/teagle",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXQ9tcB-OQuOtbjIx9WbWXpEqmSgcRAOvJrQ&s",
    },
    {
      name: "SIP",
      description: "Slovenian precision engineering for grassland and forage equipment.",
      specialty: "Disc Mowers, Tedders, Rakes, Spreaders",
      country: "Slovenia",
      route: "/brands/sip",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQ1KkclN3bo5SmYf9ZJX0BSq10CEEPRpXhTuOtPLrILoCjDrJC5kimpZmuU05zQu8IGV4&usqp=CAU",
    },
    {
      name: "GÖWEIL",
      description: "Austrian innovation in baling and wrapping technology for maximum efficiency.",
      specialty: "Round Balers, Square Balers, Bale Wrappers",
      country: "Austria",
      route: "/brands/goweil",
      logo: "https://www.goeweil.com/fileadmin/user_upload/Bilder/Downloads/Logo/logo_BG-Blue_RGB_goeweil-bnl.jpg",
    },
    {
      name: "GARANT KOTTE",
      description: "German excellence in liquid manure and slurry handling technology.",
      specialty: "Slurry Tankers, Vacuum Tankers, Spreaders",
      country: "Germany",
      route: "/brands/garant-kotte",
      logo: "https://www.continentalsoiltechnology.com/wp-content/uploads/2015/03/Logo_garant_CMYK.gif",
    },
    {
      name: "MCCONNEL",
      description: "British craftsmanship in professional mowing and cutting equipment.",
      specialty: "Hedge Cutters, Topper Mowers, Verge Mowers",
      country: "United Kingdom",
      route: "/brands/mcconnel",
      logo: "https://cdn.prod.website-files.com/675027751293b80b8adb9f0d/6760528d7623048bcd55099a_McConnel_logo_large.jpg",
    },
    {
      name: "MURSKA",
      description: "Finnish innovation in grain processing and crushing equipment.",
      specialty: "Grain Mills, Crushers",
      country: "Finland",
      route: "/brands/murska",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzJJ5_qqJX_2ppWvElm0qHWvyN2roZqkqltg&s",
    },
    {
      name: "TEHNOS",
      description: "Agricultural machinery excellence from Slovenia.",
      specialty: "Agricultural Attachments",
      country: "Slovenia",
      route: "/brands/tehnos",
      logo: "https://getlogo.net/wp-content/uploads/2020/07/tehnos-d-o-o-logo-vector.png",
    },
    {
      name: "CHIODA",
      description: "Italian craftsmanship in agricultural attachments.",
      specialty: "Agricultural Equipment",
      country: "Italy",
      route: "/brands/chioda",
      logo: "https://chioda-italy.com/wp-content/uploads/2023/10/chioda-italy-logo-new.png",
    },
    {
      name: "SCHAEFFER",
      description: "Premium German loaders for professional use.",
      specialty: "Compact Loaders, Wheel Loaders, Telescopic Loaders",
      country: "Germany",
      route: "/brands/schaeffer",
      logo: "https://www.ezagrar.at/static/9621915ce823350f9005d9448d9abcfc/65dc7a1b9ed01Schffer-Logo-3C-RGB.png",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4">
            <div className="text-center animate-fade-in max-w-4xl mx-auto">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                {t('brands.title')}
              </h1>
              <p className="text-xl text-muted-foreground">
                {t('brands.subtitle')}
              </p>
            </div>
          </div>
        </section>

        {/* Brands Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {brands.map((brand, index) => (
                <Card 
                  key={brand.name} 
                  className="shadow-card hover:shadow-elegant transition-smooth group cursor-pointer animate-slide-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                  onClick={() => navigate(brand.route)}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-smooth mb-2">
                          {brand.name}
                        </h3>
                        <p className="text-sm text-muted-foreground font-medium">
                          {brand.country}
                        </p>
                      </div>
                      <div className="w-16 h-16 flex items-center justify-center bg-white rounded-lg p-2 shadow-sm">
                        <img 
                          src={brand.logo} 
                          alt={`${brand.name} logo`}
                          className="w-full h-full object-contain"
                        />
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 line-clamp-2">
                      {brand.description}
                    </p>

                    <div className="mb-4 pb-4 border-b border-border">
                      <h4 className="text-sm font-semibold text-foreground mb-2">
                        {t('brands.specialty')}
                      </h4>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {brand.specialty}
                      </p>
                    </div>

                    <Button 
                      variant="ghost" 
                      className="w-full group-hover:bg-primary group-hover:text-white transition-smooth"
                    >
                      {t('brands.view_details')}
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              {t('brands.cta.title')}
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              {t('brands.cta.subtitle')}
            </p>
            <Button 
              variant="modern" 
              size="lg"
              onClick={() => navigate('/contact')}
            >
              {t('common.contact')}
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Brands;
