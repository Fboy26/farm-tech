import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("RO");

  const navigation = [
    { name: "Echipamente", href: "/equipment" },
    { name: "Tractoare", href: "/tractors" },
    { name: "Servicii", href: "#services" },
    { name: "Parteneri", href: "#partners" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="flex items-center justify-between py-2 border-b border-border/50">
          <div className="flex items-center space-x-6 text-sm text-muted-foreground">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>+40 123 456 789</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>contact@farmtech.ro</span>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <Button 
              variant={currentLanguage === "RO" ? "default" : "ghost"} 
              size="sm"
              onClick={() => setCurrentLanguage("RO")}
            >
              RO
            </Button>
            <Button 
              variant={currentLanguage === "EN" ? "default" : "ghost"} 
              size="sm"
              onClick={() => setCurrentLanguage("EN")}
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
          <nav className="hidden lg:flex items-center space-x-8">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-foreground hover:text-primary transition-smooth font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center space-x-4">
            <Button variant="modern" size="sm" className="hidden md:flex">
              Cerere Ofertă
            </Button>
            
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
                  key={item.name}
                  href={item.href}
                  className="text-foreground hover:text-primary transition-smooth font-medium py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <Button variant="modern" size="sm" className="mt-4 self-start">
                Cerere Ofertă
              </Button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;