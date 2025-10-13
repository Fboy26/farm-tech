import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, Settings } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "react-router-dom";
import farmtechLogo from "@/assets/farmtech-logo-red.png";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  const navigation = [
    { key: "header.home", href: "/" },
    { key: "header.loaders", href: "/incarcatoare" },
    { key: "header.accessories", href: "/accesorii" },
    { key: "header.brochures", href: "/brosuri" },
    { key: "header.company", href: "/companie" },
    { key: "header.contact", href: "/contact" },
    { key: "header.careers", href: "/cariere" },
    { key: "header.photos", href: "/poze" },
    { key: "header.used", href: "https://buyback22.ro/", target: "_blank" },
  ];

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50 shadow-sm">
      {/* Full width red top bar */}
      <div className="hidden md:block py-1.5 border-b border-border/50 bg-primary w-full">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-1.5">
            {/* Left Logo - Wider */}
            <div className="bg-white rounded-sm px-6 py-1.5 shadow-lg">
              <img 
                src={farmtechLogo} 
                alt="Farm Tech Romania" 
                className="h-12 w-auto"
              />
            </div>
            
            {/* Center Text */}
            <span className="text-3xl font-bold text-white tracking-wider drop-shadow-lg px-6">Schäffer</span>
            
            {/* Right Logo - Wider */}
            <div className="bg-white rounded-sm px-6 py-1.5 shadow-lg">
              <img 
                src={farmtechLogo} 
                alt="Farm Tech Romania" 
                className="h-12 w-auto"
              />
            </div>
          </div>
          
          {/* Bottom info bar */}
          <div className="flex items-center justify-between max-w-4xl mx-auto px-4 pb-1">
            <div className="flex items-center gap-6 text-sm text-white/95">
              <a href="tel:0727554554" className="flex items-center gap-2 hover:text-white transition-colors font-medium">
                <Phone className="w-4 h-4" />
                <span>{t('header.phone')}</span>
              </a>
              <a href="mailto:office@farmtech.ro" className="flex items-center gap-2 hover:text-white transition-colors font-medium">
                <Mail className="w-4 h-4" />
                <span>{t('header.email')}</span>
              </a>
            </div>
            
            <div className="flex items-center gap-2">
              <Button 
                variant={language === "RO" ? "secondary" : "ghost"} 
                size="sm"
                onClick={() => setLanguage("RO")}
                className={language === "RO" ? "font-semibold min-w-[60px] bg-white text-primary hover:bg-white/90" : "font-semibold min-w-[60px] text-white border-white/50 hover:bg-white/10"}
              >
                RO
              </Button>
              <Button 
                variant={language === "EN" ? "secondary" : "ghost"} 
                size="sm"
                onClick={() => setLanguage("EN")}
                className={language === "EN" ? "font-semibold min-w-[60px] bg-white text-primary hover:bg-white/90" : "font-semibold min-w-[60px] text-white border-white/50 hover:bg-white/10"}
              >
                EN
              </Button>
            </div>
          </div>
        </div>
      </div>
      
      <div className="container mx-auto px-4">

        {/* Main navigation */}
        <div className="flex items-center justify-between py-3 md:py-4">
          <div className="flex items-center gap-2">
            <img 
              src={farmtechLogo} 
              alt="Farm Tech Romania" 
              className="h-14 w-auto md:hidden"
            />
            <div className="hidden md:block text-xl md:text-2xl font-bold text-primary">
              FARM<span className="text-foreground">TECH</span>
            </div>
            <div className="ml-2 md:ml-4 text-xs md:text-sm text-muted-foreground hidden md:block">
              Romania
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navigation.map((item) => (
              <a
                key={item.key}
                href={item.href}
                target={item.target}
                className={`text-foreground hover:text-primary transition-smooth font-medium text-sm whitespace-nowrap px-4 py-2 rounded-md ${
                  isActive(item.href) && !item.target
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-accent'
                }`}
              >
                {t(item.key)}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            {/* Mobile menu button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-md hover:bg-accent transition-smooth"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="lg:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-2">
              {/* Language selector in mobile menu */}
              <div className="flex items-center justify-center gap-2 py-2 mb-2 border-b border-border/50">
                <Button 
                  variant={language === "RO" ? "default" : "ghost"} 
                  size="sm"
                  onClick={() => setLanguage("RO")}
                >
                  RO
                </Button>
                <Button 
                  variant={language === "EN" ? "default" : "ghost"} 
                  size="sm"
                  onClick={() => setLanguage("EN")}
                >
                  EN
                </Button>
              </div>
              
              {/* Navigation links */}
              {navigation.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target={item.target}
                  className={`text-foreground hover:text-primary transition-smooth font-medium py-3 px-4 rounded-md ${
                    isActive(item.href) && !item.target
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </a>
              ))}
              
              {/* Contact info in mobile menu */}
              <div className="flex flex-col gap-2 pt-4 mt-4 border-t border-border/50 text-sm text-muted-foreground">
                <div className="flex items-center gap-2 px-4">
                  <Phone className="w-4 h-4" />
                  <span>{t('header.phone')}</span>
                </div>
                <div className="flex items-center gap-2 px-4">
                  <Mail className="w-4 h-4" />
                  <span>{t('header.email')}</span>
                </div>
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;