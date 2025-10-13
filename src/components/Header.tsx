import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail, Settings } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useLocation } from "react-router-dom";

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
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="flex items-center justify-between py-2 border-b border-border/50">
          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>{t('header.phone')}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>{t('header.email')}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Settings className="w-6 h-6 text-primary" />
            <div className="flex flex-col leading-tight">
              <span className="text-lg font-bold text-primary">FARM</span>
              <span className="text-lg font-bold text-primary">TECH</span>
            </div>
            <span className="text-xs font-semibold text-primary">ROMANIA</span>
          </div>
          <div className="hidden md:flex items-center space-x-4">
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
        </div>

        {/* Main navigation */}
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center">
            <div className="text-2xl font-bold text-primary">
              FARM<span className="text-foreground">TECH</span>
            </div>
            <div className="ml-4 text-sm text-muted-foreground hidden md:block">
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
            <div className="flex flex-col space-y-4">
              {navigation.map((item) => (
                <a
                  key={item.key}
                  href={item.href}
                  target={item.target}
                  className={`text-foreground hover:text-primary transition-smooth font-medium py-2 px-4 rounded-md ${
                    isActive(item.href) && !item.target
                      ? 'bg-primary text-primary-foreground'
                      : 'hover:bg-accent'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.key)}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;