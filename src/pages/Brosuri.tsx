import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Download, FileText, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import compactLoader from "@/assets/multiuse-loader.jpg";
import wheelLoader from "@/assets/wheel-loader.jpg";
import telescopicLoader from "@/assets/telescopic-loader.jpg";
import cerealEquipment from "@/assets/cereal-equipment.jpg";
import hayEquipment from "@/assets/hay-equipment.jpg";
import constructionEquipment from "@/assets/construction-equipment.jpg";
import johnDeere from "@/assets/john-deere-6420.jpg";
import caseIH from "@/assets/case-ih-mx270.jpg";

const Brosuri = () => {
  const navigate = useNavigate();
  
  const brochures = [
    {
      title: "ROBOCUT - Sistem Automat de Tuns",
      description: "Brochure completă pentru sistemul robotizat ROBOCUT 2025",
      category: "Echipamente Specializate",
      image: constructionEquipment,
      pdfUrl: "https://farmtech.ro/brosuri/Robocut%20brochure%202025-RO.pdf"
    },
    {
      title: "MURSKA - Zdrobirea Cerealelor",  
      description: "Ghid complet pentru utilajele MURSKA de zdrobire cereale",
      category: "Procesare Cereale",
      image: cerealEquipment,
      pdfUrl: "https://farmtech.ro/brosuri/MURSKA-Brochure.pdf"
    },
    {
      title: "Pachet Complet Utilaje Zootehnie",
      description: "Gama completă de utilaje pentru zootehnie și manipulare cereale",
      category: "Utilaje Complete",
      image: hayEquipment, 
      pdfUrl: "https://farmtech.ro/brosuri/Farmtech_Pliante_2024.pdf"
    },
    {
      title: "Încărcătoare Compacte 2024-4670",
      description: "Specificații complete pentru seria de încărcătoare compacte",
      category: "Încărcătoare",
      image: compactLoader,
      pdfUrl: "https://farmtech.ro/brosuri/Hoflader_2000er_aktuell_rumaenisch_03.2019_20.03.pdf"
    },
    {
      title: "Încărcătoare cu Roți 4670Z-6680Z", 
      description: "Ghid tehnic pentru încărcătoarele cu roți din seria Z",
      category: "Încărcătoare",
      image: wheelLoader,
      pdfUrl: "https://farmtech.ro/brosuri/Radlader_Agrar_aktuell_rumaenisch_03.2019_20.03.pdf"
    },
    {
      title: "Încărcătoare Telescopice 2345T-9660T",
      description: "Specificații complete pentru gama telescopică",
      category: "Încărcătoare",
      image: telescopicLoader,
      pdfUrl: "https://farmtech.ro/brosuri/Teleradlader_Agrar_aktuell_rumaenisch_03.2019_WEB-Ablage_21.03.pdf"
    },
    {
      title: "Tomahawk Tocător 404-505 & 4040-5050",
      description: "Ghid pentru tocătoarele și împrăștiătoarele Teagle Tomahawk",
      category: "Echipamente Teagle", 
      image: hayEquipment,
      pdfUrl: "https://farmtech.ro/brosuri/201902_Tomahawk_Drum_Romanian_newstyle.pdf"
    },
    {
      title: "Mower 286 DC & 316 DC",
      description: "Specificații pentru cosițiile Teagle din seria DC",
      category: "Echipamente Teagle",
      image: constructionEquipment,
      pdfUrl: "https://farmtech.ro/brosuri/201902_Mower_286DC_316DC_Romanian_newstyle.pdf"
    },
    {
      title: "John Deere 6420 - Tractor Agricol",
      description: "Specificații tehnice complete pentru tractorul John Deere 6420",
      category: "Tractoare",
      image: johnDeere,
      pdfUrl: "https://farmtech.ro/brosuri/john-deere-6420.pdf"
    },
    {
      title: "Case IH MX270 - Tractor Premium",
      description: "Ghid complet pentru tractorul de înaltă performanță Case IH MX270",
      category: "Tractoare",
      image: caseIH,
      pdfUrl: "https://farmtech.ro/brosuri/case-ih-mx270.pdf"
    }
  ];

  const categories = ["Toate", "Încărcătoare", "Tractoare", "Echipamente Teagle", "Procesare Cereale", "Utilaje Complete", "Echipamente Specializate"];
  const [selectedCategory, setSelectedCategory] = React.useState("Toate");

  const filteredBrochures = selectedCategory === "Toate" 
    ? brochures 
    : brochures.filter(brochure => brochure.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 mb-8">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/')}
                className="text-foreground hover:text-primary"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Înapoi la pagina principală
              </Button>
            </div>
            
            <div className="text-center animate-fade-in">
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-foreground">
                Broșuri și Documentație Tehnică
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Descarcă documentația completă pentru toate echipamentele noastre. 
                Specificații tehnice, ghiduri de utilizare și manuale de întreținere.
              </p>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section className="py-8 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-2 justify-center">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category)}
                  className="transition-smooth"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Brochures Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredBrochures.map((brochure, index) => (
                <Card key={brochure.title} className="shadow-card hover:shadow-elegant transition-smooth group animate-slide-up" style={{ animationDelay: `${index * 0.1}s` }}>
                  <CardContent className="p-0">
                    <div className="relative">
                      <img
                        src={brochure.image}
                        alt={brochure.title}
                        className="w-full h-56 object-cover rounded-t-lg"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end justify-center opacity-100 rounded-t-lg">
                        <div className="p-4 text-center">
                          <FileText className="w-10 h-10 text-white mx-auto mb-2 opacity-80" />
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                          {brochure.category}
                        </span>
                      </div>
                      
                      <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-smooth">
                        {brochure.title}
                      </h3>
                      
                      <p className="text-muted-foreground mb-6 text-sm">
                        {brochure.description}
                      </p>
                      
                      <div className="flex gap-2">
                        <Button 
                          variant="modern" 
                          size="sm"
                          className="flex-1"
                          onClick={() => window.open(brochure.pdfUrl, '_blank')}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Descarcă PDF
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => window.open(brochure.pdfUrl, '_blank')}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Resources */}
        <section className="py-20 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 animate-fade-in">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
                Resurse Tehnice Suplimentare
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Acces la documentație tehnică avansată și rapoarte de teste pentru toate echipamentele.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up">
                <CardContent className="p-6 text-center">
                  <FileText className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    Raport Test SCHÄFFER 5680T
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Raport detaliat de teste practice pentru modelul 5680T
                  </p>
                  <Button 
                    variant="outline"
                    onClick={() => window.open('https://farmtech.ro/Practical_Test_Report_Schaffer_5680T.pdf', '_blank')}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Descarcă Raport
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up" style={{ animationDelay: '0.1s' }}>
                <CardContent className="p-6 text-center">
                  <Eye className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    Video Demonstrații
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Urmărește echipamentele în acțiune cu ghidurile video
                  </p>
                  <Button 
                    variant="outline"
                    onClick={() => window.open('https://www.youtube.com/watch?v=021TmLvKvco&list=PL2qyOp5-nVgwGp31UVFQIbivT7swKjfFX', '_blank')}
                  >
                    ▶️ Vezi Video
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-card hover:shadow-elegant transition-smooth animate-slide-up" style={{ animationDelay: '0.2s' }}>
                <CardContent className="p-6 text-center">
                  <Download className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    Arhivă Completă
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    Toate broșurile și documentele într-un singur pachet
                  </p>
                  <Button 
                    variant="outline"
                    onClick={() => navigate('/contact')}
                  >
                    Solicită Arhiva
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-20 gradient-section">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6 text-foreground">
              Ai nevoie de documentație specifică?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Contactează-ne pentru documentație personalizată sau informații tehnice suplimentare.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="modern" 
                size="lg"
                onClick={() => navigate('/contact')}
              >
                Contactează-ne
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => window.open('https://farmtech.ro/news/stire1.php', '_blank')}
              >
                📰 Ultimele Noutăți
              </Button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Brosuri;