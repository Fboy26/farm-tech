import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import farmtechLogo from "@/assets/farmtech-logo-red.png";

interface FooterProps {
  brandLogo?: string;
  brandName?: string;
}

const Footer = ({ brandLogo, brandName }: FooterProps = {}) => {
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
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              {brandLogo ? (
                <img src={brandLogo} alt={brandName || "Brand"} className="h-12 w-auto" />
              ) : (
                <img src={farmtechLogo} alt="Farmtech Romania" className="h-12 w-auto" />
              )}
              <div className="ml-4 text-sm text-white/70">Romania</div>
            </div>
            <p className="text-white/80 mb-4 max-w-md text-sm">
              De peste 25 de ani, Farmtech România este partenerul de încredere 
              pentru fermierii profesioniști, oferind echipamente agricole de 
              înaltă calitate și servicii complete.
            </p>
            <div className="space-y-2">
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
            <h3 className="text-lg font-bold mb-3">{t('footer.quick')}</h3>
            <ul className="space-y-2">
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
            <h3 className="text-lg font-bold mb-3">Servicii</h3>
            <ul className="space-y-2">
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

      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-4 py-4">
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