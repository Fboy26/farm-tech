import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EquipmentShowcase from "@/components/EquipmentShowcase";
import BrandPartners from "@/components/BrandPartners";
import Services from "@/components/Services";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import brandLogosGrid from "@/assets/brand-logos-grid.png";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <section className="py-12 bg-background">
          <div className="container mx-auto px-4">
            <img 
              src={brandLogosGrid} 
              alt="Brand Partners Logos" 
              className="w-full max-w-6xl mx-auto rounded-lg shadow-lg"
            />
          </div>
        </section>
        <EquipmentShowcase />
        <BrandPartners />
        <Services />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
