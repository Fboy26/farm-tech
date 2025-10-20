import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Tractor, Truck, FileText, ExternalLink } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { toast } from "sonner";
import { useBrochures } from "@/hooks/useBrochures";
import hayEquipment from "@/assets/hay-equipment.jpg";
import cerealEquipment from "@/assets/cereal-equipment.jpg";
import constructionEquipment from "@/assets/construction-equipment.jpg";

const TeagleBrand = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const { data: brochures, isLoading: brochuresLoading } = useBrochures('teagle');
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    email: "",
    machine: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailtoLink = `mailto:office@farmtech.ro?subject=Quote Request - Teagle ${formData.machine}&body=Name: ${formData.name}%0D%0ACompany: ${formData.company}%0D%0APhone: ${formData.phone}%0D%0AEmail: ${formData.email}%0D%0AMachine: ${formData.machine}`;
    window.location.href = mailtoLink;
    toast.success("Opening email client...");
  };

  const machines = [
    { name: "Tomlin Spreaders", icon: Tractor },
    { name: "Grain Baggers", icon: Truck },
    { name: "Mixer Wagons", icon: Tractor },
    { name: "Bale Shredders", icon: Truck },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <section className="py-12 gradient-section">
          <div className="container mx-auto px-4">
            <Button
              variant="ghost"
              onClick={() => navigate(-1)}
              className="mb-6"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              {t('common.back')}
            </Button>

            <div className="bg-background/95 backdrop-blur rounded-lg p-8 shadow-card">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-primary rounded flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">T</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground">
                  TEAGLE
                </h1>
              </div>

              <p className="text-xl text-muted-foreground mb-4">
                British engineering excellence delivering innovative agricultural machinery solutions worldwide.
              </p>

              <div className="mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-3">History</h2>
                <p className="text-muted-foreground">
                  Founded in 1943 in the UK, Teagle has over 80 years of experience in manufacturing high-quality farming equipment for livestock and arable farming.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">Machines</h2>
                <div className="grid grid-cols-2 gap-4">
                  {machines.map((machine) => (
                    <div key={machine.name} className="flex items-center gap-3 p-4 bg-background rounded-lg shadow-sm">
                      <machine.icon className="w-6 h-6 text-primary" />
                      <span className="text-foreground font-medium">{machine.name}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-bold text-foreground mb-3">Industries</h3>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span>Agriculture</span>
                    <span>•</span>
                    <span>Livestock</span>
                  </div>
                </div>

                <div className="mt-8">
                  <h3 className="text-xl font-bold text-foreground mb-3">Unique Strengths</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      <span className="text-muted-foreground">British craftsmanship</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      <span className="text-muted-foreground">Innovation leader</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2" />
                      <span className="text-muted-foreground">Reliable performance</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div>
                <div className="bg-background rounded-lg p-6 shadow-card">
                  <div className="space-y-4 mb-6">
                    <Button 
                      variant="modern" 
                      className="w-full"
                      onClick={() => navigate('/utilaje-second-hand')}
                    >
                      Check Stock Machines
                    </Button>
                    <Button 
                      variant="outline" 
                      className="w-full border-destructive text-destructive hover:bg-destructive hover:text-white"
                    >
                      Request New Order - Fast Delivery
                    </Button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Name</label>
                      <Input
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Company</label>
                      <Input
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Phone</label>
                      <Input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Email</label>
                      <Input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-foreground mb-2 block">Machine of Interest</label>
                      <Input
                        value={formData.machine}
                        onChange={(e) => setFormData({ ...formData, machine: e.target.value })}
                        placeholder="e.g., Spreader, Bagger..."
                      />
                    </div>
                    <Button type="submit" variant="modern" className="w-full">
                      Get My Quote
                    </Button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 text-center max-w-3xl">
            <p className="text-lg text-muted-foreground mb-4">
              For the fastest delivery and best prices of the highest quality machinery, reach out directly to our FarmTech team.
            </p>
            <p className="text-lg font-semibold text-foreground">
              We guarantee quality machines that last for years with competitive prices across Hungary/EU.
            </p>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-foreground mb-8 text-center">Brochures & Resources</h2>
            <div className="flex justify-center mb-12">
              {brochuresLoading ? (
                <div className="text-muted-foreground">Loading brochures...</div>
              ) : brochures && brochures.length > 0 ? (
                <div className="flex flex-wrap gap-4 justify-center">
                  {brochures.map((brochure) => (
                    <a
                      key={brochure.id}
                      href={brochure.file_path}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-6 py-3 bg-background rounded-lg shadow-sm hover:shadow-md transition-all"
                      title={brochure.description || brochure.title}
                      aria-label={`Open brochure: ${brochure.title}`}
                    >
                      <FileText className="w-5 h-5 text-destructive" />
                      <span className="font-medium text-foreground">{brochure.title}</span>
                    </a>
                  ))}
                </div>
              ) : (
                <div className="text-muted-foreground">No brochures available</div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {["https://farmtech.ro/img/teagle/c12.jpg", "https://farmtech.ro/img/teagle/t505_xlm.jpg", "https://farmtech.ro/img/teagle/tomahawk_1010.jpg"].map((img, i) => (
                <div key={i} className="aspect-[4/3] bg-muted rounded-lg overflow-hidden shadow-card hover:shadow-elegant transition-all">
                  <img
                    src={img}
                    alt={`Teagle Machine ${i + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 bg-background">
          <div className="container mx-auto px-4 text-center">
            <Button
              variant="outline"
              size="lg"
              className="gap-2"
              onClick={() => window.open('https://www.teagle.co.uk', '_blank')}
            >
              Discover more on Teagle Website
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default TeagleBrand;
