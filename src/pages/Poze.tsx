import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Poze = () => {
  const brandLogos = [
    {
      name: "Strautmann",
      image: "https://farmtech.ro/promotion/offerta/Strautmann.webp",
    },
    {
      name: "Teagle",
      image: "https://farmtech.ro/promotion/offerta/Teagle.webp",
    },
    {
      name: "Garant",
      image: "https://farmtech.ro/promotion/offerta/Garant.webp",
    },
    {
      name: "Chioda",
      image: "https://farmtech.ro/promotion/offerta/Chioda.webp",
    },
    {
      name: "Goweil",
      image: "https://farmtech.ro/promotion/offerta/Goweil.webp",
    },
    {
      name: "SIP",
      image: "https://farmtech.ro/promotion/offerta/SIP.webp",
    },
    {
      name: "Tehnos",
      image: "https://farmtech.ro/promotion/offerta/Tehnos.webp",
    },
    {
      name: "Tuchel",
      image: "https://farmtech.ro/promotion/offerta/tuchel.webp",
    },
    {
      name: "McConnel",
      image: "https://farmtech.ro/promotion/offerta/McConnel.webp",
    },
    {
      name: "Murska",
      image: "https://farmtech.ro/promotion/offerta/Murska.webp",
    },
  ];

  const galleries = [
    {
      name: "Schaffer",
      images: [
        "https://farmtech.ro/schaffer/1.jpg",
        "https://farmtech.ro/schaffer/2.jpg",
      ],
    },
    {
      name: "Strautmann",
      images: [
        "https://farmtech.ro/staurmann/1.jpg",
        "https://farmtech.ro/staurmann/2.jpg",
      ],
    },
    {
      name: "Teagle",
      images: [
        "https://farmtech.ro/teagle/1.jpg",
        "https://farmtech.ro/teagle/2.jpg",
      ],
    },
    {
      name: "Goweil",
      images: [
        "https://farmtech.ro/goweil/1.jpg",
        "https://farmtech.ro/goweil/2.jpg",
      ],
    },
    {
      name: "SIP",
      images: [
        "https://farmtech.ro/sip/1.jpg",
        "https://farmtech.ro/sip/2.jpg",
      ],
    },
    {
      name: "Chioda",
      images: [
        "https://farmtech.ro/chioda/1.jpg",
        "https://farmtech.ro/chioda/2.jpg",
      ],
    },
    {
      name: "Garant",
      images: [
        "https://farmtech.ro/garrant/1.jpg",
        "https://farmtech.ro/garrant/2.jpg",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        {/* Brand Logos Banner */}
        <div className="w-full bg-muted/30 border-y border-border">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {brandLogos.map((brand, index) => (
                <div
                  key={index}
                  className="relative aspect-[2/1] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105 group"
                >
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${brand.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <span className="text-lg font-bold p-3 text-foreground w-full text-center">
                      {brand.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Photos Section */}
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-12">POZE</h1>

          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {galleries.map((gallery) =>
              gallery.images.map((image, imageIndex) => (
                <div
                  key={`${gallery.name}-${imageIndex}`}
                  className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
                >
                  <div
                    className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                    style={{ backgroundImage: `url(${image})` }}
                  />
                  <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-background/80 to-transparent p-3">
                    <span className="text-sm font-bold text-foreground">
                      {gallery.name}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Poze;
