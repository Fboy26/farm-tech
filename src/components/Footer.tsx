import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();
  const quickLinks = [
    { key: "header.equipment", href: "#equipment" },
    { key: "header.services", href: "#services" },
    { key: "header.partners", href: "#partners" },
    { key: "header.contact", href: "#contact" },
  ];

  const services = [
    { name: "Service & Reparații", href: "#" },
    { name: "Piese de Schimb", href: "#" },
    { name: "Închirieri", href: "#" },
    { name: "Consultanță", href: "#" },
  ];

  return (
    <footer className="bg-foreground text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <div className="text-3xl font-bold text-primary">
                FARM<span className="text-white">TECH</span>
              </div>
              <div className="ml-4 text-sm text-white/70">Romania</div>
            </div>
            <p className="text-white/80 mb-6 max-w-md">
              De peste 25 de ani, Farmtech România este partenerul de încredere 
              pentru fermierii profesioniști, oferind echipamente agricole de 
              înaltă calitate și servicii complete.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary" />
                <span>+40 727 554 554</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary" />
                <span>contact@farmtech.ro</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-primary" />
                <span>Str. Agricultorilor nr. 123, Cluj-Napoca</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">{t('footer.quick')}</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.key}>
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-primary transition-smooth"
                  >
                    {t(link.key)}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Servicii</h3>
            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service.name}>
                  <a
                    href={service.href}
                    className="text-white/80 hover:text-primary transition-smooth"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/20 mt-12 pt-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4">Rămâi la Curent</h3>
            <p className="text-white/80 mb-6">
              Abonează-te la newsletter pentru a primi ultimele noutăți despre 
              echipamente și oferte speciale.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Adresa ta de email"
                className="flex-1 px-4 py-3 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button variant="hero" size="lg">
                Abonează-te
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="text-white/60 text-sm mb-4 md:mb-0">
              © 2024 Farmtech România. Toate drepturile rezervate.
            </div>
            <div className="flex items-center space-x-6">
              <button
                onClick={() => window.open('https://facebook.com', '_blank')}
                className="text-white/60 hover:text-primary transition-smooth"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </button>
              <button
                onClick={() => window.open('https://instagram.com', '_blank')}
                className="text-white/60 hover:text-primary transition-smooth"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </button>
              <button
                onClick={() => window.open('https://youtube.com', '_blank')}
                className="text-white/60 hover:text-primary transition-smooth"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;