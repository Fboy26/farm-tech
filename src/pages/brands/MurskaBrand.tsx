import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Tractor, FileText, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";

const MurskaBrand = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [formData, setFormData] = useState({ name: "", company: "", phone: "", email: "", machine: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = `mailto:office@farmtech.ro?subject=Quote Request - Murska ${formData.machine}`;
    toast.success("Opening email client...");
  };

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
              <h1 className="text-4xl font-bold mb-4">MURSKA</h1>
              <p className="text-xl text-muted-foreground mb-4">Finnish innovation in grain processing and crushing equipment.</p>
              <p className="text-muted-foreground">Finnish expertise in manufacturing high-quality grain mills and crushers for livestock farming.</p>
            </div>
          </div>
        </section>
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold mb-6">Unique Strengths</h2>
                <ul className="space-y-2">
                  <li className="flex gap-2"><div className="w-2 h-2 bg-primary rounded-full mt-2" /><span className="text-muted-foreground">Finnish quality</span></li>
                  <li className="flex gap-2"><div className="w-2 h-2 bg-primary rounded-full mt-2" /><span className="text-muted-foreground">Energy efficient</span></li>
                </ul>
              </div>
              <div className="bg-background rounded-lg p-6 shadow-card">
                <Button variant="modern" className="w-full mb-4" onClick={() => navigate('/utilaje-second-hand')}>Check Stock Machines</Button>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Input placeholder="Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                  <Input placeholder="Email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                  <Button type="submit" variant="modern" className="w-full">Get My Quote</Button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default MurskaBrand;
