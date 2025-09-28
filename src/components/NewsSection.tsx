import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight, TrendingUp, Award, Users } from "lucide-react";

const NewsSection = () => {
  const news = [
    {
      id: 1,
      title: "Noile Încărcătoare Telescopice SCHÄFFER 8620 T-3",
      excerpt: "Descoperă cea mai nouă generație de încărcătoare telescopice cu tehnologie avansată și eficiență energetică îmbunătățită.",
      date: "15 Mar 2024",
      category: "Noutăți Produse",
      image: "/api/placeholder/400/250",
      featured: true,
      readTime: "3 min"
    },
    {
      id: 2, 
      title: "Participare la INDAGRA 2024 - Standul FarmTech",
      excerpt: "Vizitați standul nostru la cea mai importantă expoziție agricolă din România. Demonstrații live și oferte speciale.",
      date: "28 Feb 2024", 
      category: "Evenimente",
      image: "/api/placeholder/400/250",
      featured: false,
      readTime: "2 min"
    },
    {
      id: 3,
      title: "Teste de Performanță: Încărcătorul Compact 1422",
      excerpt: "Rezultatele impresionante ale testelor independente efectuate de revista Top Agrar pentru modelul 1422.",
      date: "10 Feb 2024",
      category: "Teste & Rapoarte", 
      image: "/api/placeholder/400/250",
      featured: false,
      readTime: "4 min"
    },
    {
      id: 4,
      title: "Soluții Ecologice: Încărcătoare Electrice 16e",
      excerpt: "Tehnologia verde în agricultură - noua gamă de încărcătoare electrice fără emisii și cu zgomot redus.",
      date: "22 Ian 2024",
      category: "Tehnologie Verde",
      image: "/api/placeholder/400/250", 
      featured: false,
      readTime: "3 min"
    },
    {
      id: 5,
      title: "Extinderea Rețelei de Service în România",
      excerpt: "Anunțăm deschiderea a 3 noi centre de service autorizate pentru o acoperire națională completă.",
      date: "05 Ian 2024",
      category: "Service & Suport",
      image: "/api/placeholder/400/250",
      featured: false, 
      readTime: "2 min"
    },
    {
      id: 6,
      title: "Program de Finanțare pentru Utilaje Agricole 2024",
      excerpt: "Noi oportunități de finanțare prin programele PNDR și creditele avantajoase pentru modernizarea fermelor.",
      date: "18 Dec 2023",
      category: "Finanțare",
      image: "/api/placeholder/400/250",
      featured: false,
      readTime: "5 min"
    }
  ];

  const getCategoryColor = (category: string) => {
    const colors = {
      "Noutăți Produse": "bg-blue-500/10 text-blue-600 border-blue-500/20",
      "Evenimente": "bg-purple-500/10 text-purple-600 border-purple-500/20", 
      "Teste & Rapoarte": "bg-green-500/10 text-green-600 border-green-500/20",
      "Tehnologie Verde": "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
      "Service & Suport": "bg-orange-500/10 text-orange-600 border-orange-500/20",
      "Finanțare": "bg-red-500/10 text-red-600 border-red-500/20"
    };
    return colors[category as keyof typeof colors] || "bg-gray-500/10 text-gray-600 border-gray-500/20";
  };

  const getCategoryIcon = (category: string) => {
    const icons = {
      "Noutăți Produse": <TrendingUp className="w-3 h-3" />,
      "Evenimente": <Users className="w-3 h-3" />,
      "Teste & Rapoarte": <Award className="w-3 h-3" />,
      "Tehnologie Verde": <TrendingUp className="w-3 h-3" />,
      "Service & Suport": <Users className="w-3 h-3" />,
      "Finanțare": <Award className="w-3 h-3" />
    };
    return icons[category as keyof typeof icons] || <TrendingUp className="w-3 h-3" />;
  };

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pattern-grid opacity-20"></div>
      <div className="absolute top-20 right-10 w-32 h-32 bg-primary/5 rounded-full blur-3xl animate-float"></div>
      <div className="absolute bottom-20 left-10 w-24 h-24 bg-primary/10 rounded-full blur-2xl animate-float" style={{animationDelay: '2s'}}></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16 animate-fade-in">
          <Badge className="mb-4 bg-primary/10 text-primary hover:bg-primary/20">
            Știri & Actualizări
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Ultimele <span className="text-primary">Noutăți</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Rămâi la curent cu cele mai recente dezvoltări în domeniul utilajelor agricole, 
            evenimente și inovații tehnologice
          </p>
        </div>

        {/* Featured Article */}
        {news.filter(article => article.featured).map((article, index) => (
          <Card key={article.id} className="mb-12 overflow-hidden shadow-hero hover:shadow-elegant transition-all duration-500 animate-scale-in">
            <div className="md:flex">
              <div className="md:w-1/2">
                <div className="relative h-64 md:h-full">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60 hover-glow"></div>
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-4 left-4 bg-primary text-primary-foreground">
                    Articol Principal
                  </Badge>
                </div>
              </div>
              <CardContent className="md:w-1/2 p-8 flex flex-col justify-center">
                <div className="mb-4">
                  <Badge className={`${getCategoryColor(article.category)} border`}>
                    {getCategoryIcon(article.category)}
                    <span className="ml-1">{article.category}</span>
                  </Badge>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 text-foreground hover:text-primary transition-smooth">
                  {article.title}
                </h3>
                <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4 mr-2" />
                    {article.date} • {article.readTime} citire
                  </div>
                  <Button variant="outline" className="hover-lift">
                    Citește mai mult
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        ))}

        {/* Regular Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.filter(article => !article.featured).map((article, index) => (
            <Card key={article.id} className={`group hover-lift shadow-card hover:shadow-elegant transition-all duration-500 overflow-hidden animate-slide-up stagger-${(index % 3) + 1}`}>
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <Badge className={`absolute top-3 left-3 ${getCategoryColor(article.category)} border backdrop-blur-sm`}>
                  {getCategoryIcon(article.category)}
                  <span className="ml-1 text-xs">{article.category}</span>
                </Badge>
              </div>
              
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-border/30">
                  <div className="flex items-center text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3 mr-1" />
                    {article.date}
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {article.readTime} citire
                  </span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in-delayed">
          <Button variant="outline" size="lg" className="hover-lift">
            Vezi Toate Știrile
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default NewsSection;