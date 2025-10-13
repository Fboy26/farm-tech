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
                  className="relative aspect-[2/1] rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer hover:scale-105"
                >
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${brand.image})` }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Photos Section */}
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-12">POZE</h1>

          {/* Gallery Grid */}
          <div className="space-y-12">
            {galleries.map((gallery, galleryIndex) => (
              <div key={galleryIndex} className="space-y-4">
                <h2 className="text-2xl font-bold text-foreground mb-4">
                  {gallery.name}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
                  {gallery.images.map((image, imageIndex) => (
                    <div
                      key={imageIndex}
                      className="relative aspect-square rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group"
                    >
                      <div
                        className="w-full h-full bg-cover bg-center transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundImage: `url(${image})` }}
                      />
                      <div className="absolute top-2 left-2 bg-background/80 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold">
                        {gallery.name}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Poze;
