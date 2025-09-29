import React from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import EquipmentShowcase from "@/components/EquipmentShowcase";
import BrandPartners from "@/components/BrandPartners";
import BrandShowcase from "@/components/BrandShowcase";
import NewsSection from "@/components/NewsSection";
import PromotionalOffers from "@/components/PromotionalOffers";
import Services from "@/components/Services";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <EquipmentShowcase />
        <BrandPartners />
        <BrandShowcase />
        <PromotionalOffers />
        <NewsSection />
        <Services />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
