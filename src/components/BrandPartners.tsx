import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const BrandPartners = () => {
  const partners = [
    {
      name: "Schaffer",
      logo: "https://www.schaffer-loaders.com/typo3conf/ext/schaffer_template/Resources/Public/Images/schaffer-logo.png",
      category: "Încărcătoare Frontale",
      color: "bg-red-500"
    },
    {
      name: "Strautmann",
      logo: "https://www.strautmann.com/typo3conf/ext/strautmann_template/Resources/Public/Images/strautmann-logo.svg",
      category: "Remorci Agricole",
      color: "bg-green-600"
    },
    {
      name: "Teagle",
      logo: "https://www.teagle.co.uk/wp-content/uploads/2021/03/teagle-logo.png",
      category: "Tocătoare și Distribuitor",
      color: "bg-red-600"
    },
    {
      name: "Kotte Garant",
      logo: "https://kotte-landtechnik.de/wp-content/uploads/2021/03/kotte-logo.png",
      category: "Cisterne și Tancuri",
      color: "bg-blue-600"
    },
    {
      name: "Chiodi",
      logo: "https://www.chiodi.it/images/logo-chiodi.png",
      category: "Echipamente Forestiere",
      color: "bg-gray-800"
    },
    {
      name: "Goweil",
      logo: "https://www.goweil.com/typo3conf/ext/goweil_template/Resources/Public/Images/goweil-logo.svg",
      category: "Balotiere",
      color: "bg-blue-500"
    },
    {
      name: "STP",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTAwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iNDAiIGZpbGw9IiNEQzI2MjYiLz48dGV4dCB4PSI1MCIgeT0iMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxOCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TVFAgVE08L3RleHQ+PC9zdmc+",
      category: "Piese de Schimb",
      color: "bg-red-600"
    },
    {
      name: "Tehnos",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTAwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iNDAiIGZpbGw9IiMyMzI5M0IiLz48dGV4dCB4PSI1MCIgeT0iMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5URUhOT1M8L3RleHQ+PC9zdmc+",
      category: "Protecția Plantelor",
      color: "bg-gray-800"
    },
    {
      name: "Tuchel",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTAwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iNDAiIGZpbGw9IiMxRTQwQUYiLz48dGV4dCB4PSI1MCIgeT0iMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5UVUNIRUw8L3RleHQ+PC9zdmc+",
      category: "Echipamente Speciale",
      color: "bg-blue-700"
    },
    {
      name: "McConnel",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTAwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iNDAiIGZpbGw9IiMwMDAwMDAiLz48dGV4dCB4PSI1MCIgeT0iMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxMiIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IndoaXRlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5NQ0NPTk5FTDwvdGV4dD48L3N2Zz4=",
      category: "Cositori și Mulcitori",
      color: "bg-black"
    },
    {
      name: "Murska",
      logo: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjQwIiB2aWV3Qm94PSIwIDAgMTAwIDQwIiBmaWxsPSJub25lIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxyZWN0IHdpZHRoPSIxMDAiIGhlaWdodD0iNDAiIGZpbGw9IiNGRkQ3MDAiLz48dGV4dCB4PSI1MCIgeT0iMjUiIGZvbnQtZmFtaWx5PSJBcmlhbCwgc2Fucy1zZXJpZiIgZm9udC1zaXplPSIxNCIgZm9udC13ZWlnaHQ9ImJvbGQiIGZpbGw9IiMwMDAwMDAiIHRleHQtYW5jaG9yPSJtaWRkbGUiPk1VUlNLQTwvdGV4dD48L3N2Zz4=",
      category: "Echipamente de Procesare",
      color: "bg-yellow-500"
    }
  ];

  return (
    <section id="partners" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <p className="text-primary text-sm font-semibold tracking-wide uppercase mb-4">
            Parteneri Premium
          </p>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Branduri de <span className="text-primary">Excelență</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Colaborăm cu cei mai renumiti producători europeni pentru a vă oferi cele mai avansate 
            soluții agricole
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {partners.map((partner, index) => (
            <Card 
              key={partner.name} 
              className="shadow-card hover:shadow-elegant transition-smooth group cursor-pointer animate-scale-in border-border/50" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-8 text-center">
                <div className="mb-6 h-16 flex items-center justify-center bg-muted/30 rounded-lg">
                  <div className={`px-4 py-2 rounded text-sm font-bold text-white ${partner.color}`}>
                    {partner.name.toUpperCase()}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-smooth">
                  {partner.name}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {partner.category}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandPartners;