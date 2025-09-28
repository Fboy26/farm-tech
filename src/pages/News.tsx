import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  Search,
  TrendingUp,
  Award,
  Users,
  Filter,
  Eye,
  Share2
} from "lucide-react";

const News = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Toate");

  const categories = ["Toate", "Noutăți Produse", "Evenimente", "Teste & Rapoarte", "Tehnologie Verde", "Service & Suport", "Finanțare"];

  const allNews = [
    {
      id: 1,
      title: "SCHÄFFER Lansează Noua Gamă de Încărcătoare Telescopice 8620 T-3",
      excerpt: "Cea mai nouă generație de încărcătoare telescopice SCHÄFFER aduce inovații revoluționare în domeniul utilajelor agricole. Modelul 8620 T-3 vine cu tehnologie avansată de control, eficiență energetică îmbunătățită și capabilități de ridicare superioare.",
      content: "Noul SCHÄFFER 8620 T-3 reprezintă vârful tehnologiei în domeniul încărcătoarelor telescopice...",
      date: "15 Mar 2024",
      category: "Noutăți Produse",
      image: "/api/placeholder/600/400",
      featured: true,
      readTime: "5 min",
      views: 1250,
      author: "Echipa FarmTech"
    },
    {
      id: 2,
      title: "FarmTech România Participă la INDAGRA 2024 cu Demonstrații Live",
      excerpt: "Vizitați standul nostru la cea mai importantă expoziție agricolă din România. Vom prezenta cele mai noi utilaje SCHÄFFER, TEAGLE și GARANT cu demonstrații în timp real și oferte speciale exclusive pentru vizitatori.",
      content: "INDAGRA 2024 va fi gazda celei mai mari prezentări FarmTech din ultimii ani...",
      date: "28 Feb 2024",
      category: "Evenimente", 
      image: "/api/placeholder/600/400",
      featured: false,
      readTime: "3 min",
      views: 890,
      author: "Maria Ionescu"
    },
    {
      id: 3,
      title: "Test Independent: Încărcătorul Compact SCHÄFFER 1422 Impresionează",
      excerpt: "Revista Top Agrar publică rezultatele testelor independente efectuate pe încărcătorul compact SCHÄFFER 1422. Performanțele excepționale în consum, manevrabilitate și durabilitate confirmă calitatea superioară a produselor germane.",
      content: "Testele efectuate de revista Top Agrar pe o perioadă de 6 luni...",
      date: "10 Feb 2024",
      category: "Teste & Rapoarte",
      image: "/api/placeholder/600/400", 
      featured: false,
      readTime: "4 min",
      views: 2340,
      author: "Ing. Alexandru Popescu"
    },
    {
      id: 4,
      title: "Revoluția Verde: Încărcătoare Electrice SCHÄFFER 16e în România",
      excerpt: "FarmTech România introduce oficial gama de încărcătoare electrice SCHÄFFER 16e. Aceste utilaje 100% ecologice oferă performanțe identice cu modelele diesel, dar fără emisii și cu zgomot redus semnificativ.",
      content: "Tehnologia electrică în utilajele agricole nu mai este o utopie...",
      date: "22 Ian 2024",
      category: "Tehnologie Verde",
      image: "/api/placeholder/600/400",
      featured: false,
      readTime: "6 min", 
      views: 1780,
      author: "Ing. Elena Marin"
    },
    {
      id: 5,
      title: "Extinderea Rețelei Naționale de Service Autorizat FarmTech",
      excerpt: "Anunțăm cu mândrie deschiderea a trei noi centre de service autorizate în Iași, Craiova și Oradea. Această extindere asigură acoperirea completă a teritoriului național și timp de răspuns sub 24 de ore pentru orice urgență.",
      content: "Dezvoltarea rețelei de service este o prioritate strategică...",
      date: "05 Ian 2024",
      category: "Service & Suport",
      image: "/api/placeholder/600/400",
      featured: false,
      readTime: "3 min",
      views: 945,
      author: "Gheorghe Radu"
    },
    {
      id: 6,
      title: "Programul de Finanțare 2024: Oportunități Record pentru Fermieri",
      excerpt: "Ministerul Agriculturii anunță noi facilități de finanțare prin PNDR 2024. FarmTech România oferă suport complet pentru accesarea fondurilor și configurarea celui mai avantajos pachet de finanțare pentru fiecare client.",
      content: "Anul 2024 aduce cele mai generoase programe de finanțare...",
      date: "18 Dec 2023",
      category: "Finanțare",
      image: "/api/placeholder/600/400",
      featured: false,
      readTime: "7 min",
      views: 3200,
      author: "Echipa FarmTech"
    },
    {
      id: 7,
      title: "TEAGLE Prezintă Noul Tocător de Baloți T404M cu Tehnologie Smart",
      excerpt: "Producătorul britanic TEAGLE lansează modelul T404M echipat cu sistem de control inteligent și optimizare automată a procesului de tocăre în funcție de tipul furajului și condițiile de lucru.",
      content: "Tehnologia smart ajunge și în utilajele pentru furajarea animalelor...",
      date: "30 Nov 2023", 
      category: "Noutăți Produse",
      image: "/api/placeholder/600/400",
      featured: false,
      readTime: "4 min",
      views: 1560,
      author: "Maria Ionescu"
    },
    {
      id: 8,
      title: "Success Story: Ferma Popescu Își Dublează Eficiența cu SCHÄFFER",
      excerpt: "Ferma Popescu din Ialomița își povestește transformarea prin implementarea utilajelor SCHÄFFER. În doar 18 luni, ferma și-a dublat capacitatea de procesare și a redus costurile operaționale cu 30%.",
      content: "Povestea de succes a fermei Popescu demonstrează impactul...",
      date: "15 Nov 2023",
      category: "Teste & Rapoarte", 
      image: "/api/placeholder/600/400",
      featured: false,
      readTime: "5 min",
      views: 2180,
      author: "Ing. Alexandru Popescu"
    }
  ];

  const filteredNews = allNews.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Toate" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredArticle = allNews.find(article => article.featured);
  const regularArticles = filteredNews.filter(article => !article.featured);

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
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="pt-20 pb-16 bg-gradient-to-br from-primary/10 via-background to-primary/5 relative overflow-hidden">
        <div className="absolute inset-0 pattern-dots opacity-20"></div>
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <Badge className="mb-6 bg-primary/10 text-primary">
              Știri & Actualizări
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 text-foreground">
              Ultimele <span className="text-primary">Noutăți</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Rămâneți la curent cu cele mai recente dezvoltări din domeniul utilajelor agricole, 
              inovații tehnologice și știri din industrie.
            </p>
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Căutați articole..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto">
                {categories.map((category) => (
                  <Button
                    key={category}
                    variant={selectedCategory === category ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category)}
                    className="whitespace-nowrap"
                  >
                    <Filter className="w-3 h-3 mr-1" />
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Article */}
      {featuredArticle && (
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="mb-8">
              <Badge className="bg-primary text-primary-foreground">Articol Principal</Badge>
            </div>
            <Card className="overflow-hidden shadow-hero hover:shadow-elegant transition-all duration-500 animate-scale-in">
              <div className="lg:flex">
                <div className="lg:w-1/2">
                  <div className="relative h-64 lg:h-full">
                    <img 
                      src={featuredArticle.image} 
                      alt={featuredArticle.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-transparent"></div>
                    <Badge className={`absolute top-4 left-4 ${getCategoryColor(featuredArticle.category)} border backdrop-blur-sm`}>
                      {getCategoryIcon(featuredArticle.category)}
                      <span className="ml-1">{featuredArticle.category}</span>
                    </Badge>
                  </div>
                </div>
                <CardContent className="lg:w-1/2 p-8 flex flex-col justify-center">
                  <h2 className="text-3xl font-bold mb-4 text-foreground hover:text-primary transition-smooth">
                    {featuredArticle.title}
                  </h2>
                  <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                    {featuredArticle.excerpt}
                  </p>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2" />
                      {featuredArticle.date}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {featuredArticle.readTime}
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-3 h-3 mr-1" />
                        {featuredArticle.views}
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Button className="bg-primary hover:bg-primary-hover text-primary-foreground">
                      Citește Articolul Complet
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </div>
        </section>
      )}

      {/* Regular Articles Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularArticles.map((article, index) => (
              <Card key={article.id} className={`group hover-lift shadow-card hover:shadow-elegant transition-all duration-500 overflow-hidden animate-slide-up stagger-${(index % 3) + 1}`}>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={article.image} 
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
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
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3 mr-1" />
                      {article.date}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <div className="flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {article.readTime}
                      </div>
                      <div className="flex items-center">
                        <Eye className="w-3 h-3 mr-1" />
                        {article.views}
                      </div>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-border/30">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground">de {article.author}</span>
                      <Button variant="ghost" size="sm" className="text-primary hover:text-primary-hover">
                        Citește mai mult
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto shadow-hero animate-fade-in-delayed">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                Rămâi la <span className="text-primary">Curent</span>
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Abonează-te la newsletter-ul nostru și primește cele mai importante știri 
                și actualizări direct în inbox-ul tău.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input
                  placeholder="Adresa ta de email"
                  type="email"
                  className="flex-grow"
                />
                <Button className="bg-primary hover:bg-primary-hover text-primary-foreground">
                  Abonează-te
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

export default News;