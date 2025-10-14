import React from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const SchaefferBrand = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-12 gradient-section">
          <div className="container mx-auto px-4">
            <Button variant="ghost" onClick={() => navigate(-1)} className="mb-6">
              <ArrowLeft className="mr-2 h-4 w-4" />{t('common.back')}
            </Button>
            <div className="bg-background/95 backdrop-blur rounded-lg p-8 shadow-card">
              <h1 className="text-4xl font-bold mb-4">SCHAEFFER</h1>
              <p className="text-xl text-muted-foreground">Premium German loaders for professional use.</p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default SchaefferBrand;
