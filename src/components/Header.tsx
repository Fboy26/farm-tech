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
      <div className="container mx-auto px-4">
        {/* Top bar with red background and larger logos */}
        <div className="hidden md:flex items-center justify-between py-4 border-b border-border/50 bg-primary">
          <div className="flex items-center space-x-8 text-sm text-white/90">
            <a href="tel:0727554554" className="flex items-center space-x-2 hover:text-white transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-medium">{t('header.phone')}</span>
            </a>
            <a href="mailto:office@farmtech.ro" className="flex items-center space-x-2 hover:text-white transition-colors">
              <Mail className="w-4 h-4" />
              <span className="font-medium">{t('header.email')}</span>
            </a>
          </div>
          
          <div className="flex-1 flex justify-center mx-8">
            <div className="flex items-center px-10 py-4 gap-12">
              {/* Left Logo - Bigger */}
              <div className="bg-white rounded px-3 py-2 shadow-lg">
                <img 
                  src={farmtechLogo} 
                  alt="Farm Tech Romania" 
                  className="h-20 w-auto"
                />
              </div>
              
              {/* Center Text */}
              <span className="text-4xl font-bold text-white tracking-wider drop-shadow-md">Schäffer</span>
              
              {/* Right Logo - Bigger */}
              <div className="bg-white rounded px-3 py-2 shadow-lg">
                <img 
                  src={farmtechLogo} 
                  alt="Farm Tech Romania" 
                  className="h-20 w-auto"
                />
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Button 
              variant={language === "RO" ? "secondary" : "outline"} 
              size="sm"
              onClick={() => setLanguage("RO")}
              className="font-semibold min-w-[60px] bg-white text-primary hover:bg-white/90"
            >
              RO
            </Button>
            <Button 
              variant={language === "EN" ? "secondary" : "outline"} 
              size="sm"
              onClick={() => setLanguage("EN")}
              className="font-semibold min-w-[60px] bg-white text-primary hover:bg-white/90"
            >
              EN
            </Button>
          </div>
        </div>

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