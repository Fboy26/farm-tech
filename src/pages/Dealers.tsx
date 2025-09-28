import React, { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Search,
  Filter,
  Star,
  Award,
  Users,
  Wrench,
  CheckCircle,
  ArrowRight,
  Building
} from "lucide-react";

const Dealers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("Toate");

  const regions = ["Toate", "Muntenia", "Moldova", "Transilvania", "Oltenia", "Banat", "Dobrogea"];

  const dealers = [
    {
      id: 1,
      name: "FarmTech București",
      type: "Dealer Principal",
      region: "Muntenia",
      city: "București",
      address: "Str. Agricultorilor Nr. 123, Sector 1, București",
      phone: "+40 21 123 456 789",
      email: "bucuresti@farmtech.ro",
      website: "www.farmtech-bucuresti.ro",
      manager: "Ing. Alexandru Popescu",
      established: "1999",
      employees: 25,
      rating: 4.9,
      reviews: 156,
      services: [
        "Vânzări utilaje noi",
        "Service autorizat",
        "Piese de schimb originale", 
        "Training operatori",
        "Consultanță tehnică",
        "Garanție extinsă"
      ],
      brands: ["SCHÄFFER", "TEAGLE", "GARANT", "GOWEIL"],
      specializations: [
        "Încărcătoare telescopice",
        "Utilaje furajere", 
        "Equipment agricol specializat"
      ],
      image: "/api/placeholder/400/250",
      certifications: ["ISO 9001", "Dealer Autorizat SCHÄFFER", "Service Certificat"],
      openHours: "Luni-Vineri: 08:00-18:00, Sâmbătă: 09:00-14:00"
    },
    {
      id: 2,
      name: "AgriTech Cluj",
      type: "Dealer Regional", 
      region: "Transilvania",
      city: "Cluj-Napoca",
      address: "Str. Industriei Nr. 45, Cluj-Napoca",
      phone: "+40 264 123 456",
      email: "cluj@agritech.ro",
      website: "www.agritech-cluj.ro",
      manager: "Ing. Maria Ionescu",
      established: "2005",
      employees: 18,
      rating: 4.8,
      reviews: 89,
      services: [
        "Vânzări utilaje",
        "Service și reparații",
        "Piese de schimb",
        "Consultanță agricolă"
      ],
      brands: ["SCHÄFFER", "TEAGLE", "CHIODI"],
      specializations: [
        "Utilaje viticole",
        "Încărcătoare compacte"
      ],
      image: "/api/placeholder/400/250",
      certifications: ["Dealer Autorizat", "Service Certificat"],
      openHours: "Luni-Vineri: 08:00-17:00"
    },
    {
      id: 3,
      name: "West Agro Timișoara",
      type: "Dealer Regional",
      region: "Banat", 
      city: "Timișoara",
      address: "Calea Aradului Nr. 78, Timișoara",
      phone: "+40 256 789 123",
      email: "timisoara@westagro.ro",
      website: "www.westagro.ro",
      manager: "Ing. Gheorghe Radu",
      established: "2008",
      employees: 15,
      rating: 4.7,
      reviews: 67,
      services: [
        "Vânzări utilaje", 
        "Service autorizat",
        "Training specialiști",
        "Suport tehnic"
      ],
      brands: ["SCHÄFFER", "STRAUTMANN", "GOWEIL"],
      specializations: [
        "Utilaje furajere",
        "Balotiere premium"
      ],
      image: "/api/placeholder/400/250", 
      certifications: ["Dealer Autorizat", "ISO 9001"],
      openHours: "Luni-Vineri: 08:00-17:00"
    },
    {
      id: 4,
      name: "Sud Est Agrar",
      type: "Dealer Autorizat",
      region: "Dobrogea",
      city: "Constanța", 
      address: "Șos. Națională Nr. 156, Constanța",
      phone: "+40 241 654 321",
      email: "constanta@sudestagrar.ro",
      website: "www.sudestagrar.ro",
      manager: "Ing. Elena Marin",
      established: "2010",
      employees: 12,
      rating: 4.6,
      reviews: 45,
      services: [
        "Vânzări utilaje",
        "Service mobil",
        "Piese de schimb"
      ],
      brands: ["SCHÄFFER", "TEAGLE"],
      specializations: [
        "Încărcătoare telescopice",
        "Utilaje cereale" 
      ],
      image: "/api/placeholder/400/250",
      certifications: ["Dealer Autorizat"],
      openHours: "Luni-Vineri: 08:00-17:00"
    },
    {
      id: 5,
      name: "Moldova Agri Solutions",
      type: "Dealer Regional",
      region: "Moldova",
      city: "Iași",
      address: "Str. Păcurari Nr. 234, Iași", 
      phone: "+40 232 567 890",
      email: "iasi@moldovaagri.ro", 
      website: "www.moldovaagri.ro",
      manager: "Ing. Vasile Cionca",
      established: "2012",
      employees: 14,
      rating: 4.8,
      reviews: 72,
      services: [
        "Vânzări utilaje noi și SH",
        "Service complet", 
        "Consultanță fermă",
        "Finanțare utilaje"
      ],
      brands: ["SCHÄFFER", "GARANT", "SIP"],
      specializations: [
        "Utilaje cereale",
        "Cultivatoare de precizie"
      ],
      image: "/api/placeholder/400/250",
      certifications: ["Dealer Autorizat", "Service Certificat"],
      openHours: "Luni-Vineri: 08:00-17:30"
    },
    {
      id: 6,
      name: "Oltenia Farm Equipment",
      type: "Dealer Autorizat",
      region: "Oltenia",
      city: "Craiova",
      address: "Str. Industrială Nr. 67, Craiova",
      phone: "+40 251 123 789",
      email: "craiova@olteniafarm.ro",
      website: "www.olteniafarm.ro", 
      manager: "Ing. Dan Popescu",
      established: "2015",
      employees: 10,
      rating: 4.5,
      reviews: 38,
      services: [
        "Vânzări utilaje",
        "Service de bază",
        "Piese compatibile"
      ],
      brands: ["SCHÄFFER", "McCONNEL"],
      specializations: [
        "Utilaje întreținere", 
        "Mulciere profesională"
      ],
      image: "/api/placeholder/400/250",
      certifications: ["Dealer Autorizat"],
      openHours: "Luni-Vineri: 08:00-16:00"
    }
  ];

  const filteredDealers = dealers.filter(dealer => {
    const matchesSearch = dealer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dealer.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRegion = selectedRegion === "Toate" || dealer.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  const dealerTypeColors = {
    "Dealer Principal": "bg-primary text-primary-foreground",
    "Dealer Regional": "bg-blue-500 text-white", 
    "Dealer Autorizat": "bg-green-500 text-white"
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
              Rețeaua Națională
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-8 text-foreground">
              Dealerii Noștri <span className="text-primary">Autorizați</span>
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Găsiți cel mai apropiat dealer autorizat FarmTech din zona dumneavoastră. 
              Rețeaua națională asigură acoperirea completă și servicii profesionale oriunde în țară.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "50+", label: "Dealeri Autorizați", icon: <Building className="w-6 h-6" /> },
              { number: "100%", label: "Acoperire Națională", icon: <MapPin className="w-6 h-6" /> },
              { number: "24/7", label: "Suport Tehnic", icon: <Wrench className="w-6 h-6" /> },
              { number: "4.8★", label: "Rating Mediu", icon: <Star className="w-6 h-6" /> }
            ].map((stat, index) => (
              <Card key={index} className={`text-center hover-lift shadow-card animate-scale-in stagger-${index + 1}`}>
                <CardContent className="p-6">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                    {stat.icon}
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">{stat.number}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Search & Filter */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row gap-4 mb-8">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Căutați după nume sau oraș..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2 overflow-x-auto">
                {regions.map((region) => (
                  <Button
                    key={region}
                    variant={selectedRegion === region ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedRegion(region)}
                    className="whitespace-nowrap"
                  >
                    <Filter className="w-3 h-3 mr-1" />
                    {region}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dealers Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8">
            {filteredDealers.map((dealer, index) => (
              <Card key={dealer.id} className={`hover-lift shadow-card hover:shadow-hero transition-all duration-500 animate-slide-up stagger-${(index % 2) + 1}`}>
                <CardContent className="p-0">
                  <div className="relative h-48 overflow-hidden">
                    <img 
                      src={dealer.image} 
                      alt={dealer.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <Badge className={`absolute top-4 left-4 ${dealerTypeColors[dealer.type as keyof typeof dealerTypeColors]}`}>
                      {dealer.type}
                    </Badge>
                    <div className="absolute bottom-4 right-4 flex items-center bg-black/50 backdrop-blur-sm rounded px-2 py-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
                      <span className="text-white text-sm">{dealer.rating}</span>
                      <span className="text-white/70 text-xs ml-1">({dealer.reviews})</span>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold mb-2 text-foreground">{dealer.name}</h3>
                        <p className="text-muted-foreground flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          {dealer.city}, {dealer.region}
                        </p>
                      </div>
                      <Badge variant="secondary">{dealer.established}</Badge>
                    </div>
                    
                    <div className="space-y-3 mb-6">
                      <div className="text-sm text-muted-foreground">
                        📍 {dealer.address}
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                        <div className="flex items-center text-muted-foreground">
                          <Phone className="w-4 h-4 mr-2" />
                          {dealer.phone}
                        </div>
                        <div className="flex items-center text-muted-foreground">
                          <Mail className="w-4 h-4 mr-2" />
                          {dealer.email}
                        </div>
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Clock className="w-4 h-4 mr-2" />
                        {dealer.openHours}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-medium text-foreground mb-3">Branduri Reprezentate</h4>
                      <div className="flex flex-wrap gap-2">
                        {dealer.brands.map((brand, idx) => (
                          <Badge key={idx} variant="outline" className="text-xs">
                            {brand}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-medium text-foreground mb-3">Servicii Oferite</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {dealer.services.slice(0, 4).map((service, idx) => (
                          <div key={idx} className="flex items-center text-sm text-muted-foreground">
                            <CheckCircle className="w-3 h-3 mr-2 text-primary flex-shrink-0" />
                            {service}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mb-6">
                      <h4 className="font-medium text-foreground mb-2">Specializări</h4>
                      <div className="flex flex-wrap gap-1">
                        {dealer.specializations.map((spec, idx) => (
                          <Badge key={idx} className="text-xs bg-primary/10 text-primary">
                            {spec}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-border/30">
                      <div className="text-sm text-muted-foreground">
                        <div className="font-medium text-foreground">{dealer.manager}</div>
                        <div className="flex items-center">
                          <Users className="w-3 h-3 mr-1" />
                          {dealer.employees} angajați
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          Detalii
                        </Button>
                        <Button size="sm" className="bg-primary hover:bg-primary-hover">
                          Contactează
                          <ArrowRight className="w-3 h-3 ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Become a Dealer CTA */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-background">
        <div className="container mx-auto px-4">
          <Card className="max-w-4xl mx-auto shadow-hero animate-fade-in-delayed">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                <Building className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-3xl font-bold mb-4 text-foreground">
                Deveniți <span className="text-primary">Dealer Autorizat</span>
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Alăturați-vă rețelei naționale FarmTech și beneficiați de sprijinul unei companii 
                cu peste 25 de ani de experiență în domeniul utilajelor agricole.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary-hover text-primary-foreground">
                  Informații Parteneriat
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button variant="outline" size="lg">
                  Descarcă Broșura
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

export default Dealers;