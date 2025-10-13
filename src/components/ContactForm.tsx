import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { saveFormPreferences, getFormPreferences, getCookieConsent } from "@/lib/cookies";
import { useLanguage } from "@/contexts/LanguageContext";

// Secure validation schema
const contactSchema = z.object({
  name: z.string()
    .trim()
    .min(2, { message: "Numele trebuie să aibă cel puțin 2 caractere" })
    .max(50, { message: "Numele nu poate depăși 50 de caractere" })
    .regex(/^[a-zA-ZăâîșțĂÂÎȘȚ\s]+$/, { message: "Numele poate conține doar litere" }),
  email: z.string()
    .trim()
    .email({ message: "Adresa de email nu este validă" })
    .max(100, { message: "Email-ul nu poate depăși 100 de caractere" }),
  phone: z.string()
    .trim()
    .regex(/^(\+40|0)[0-9]{9}$/, { message: "Numărul de telefon trebuie să fie valid (ex: +40xxxxxxxxx)" })
    .optional()
    .or(z.literal("")),
  company: z.string()
    .trim()
    .max(100, { message: "Numele companiei nu poate depăși 100 de caractere" })
    .optional(),
  message: z.string()
    .trim()
    .min(10, { message: "Mesajul trebuie să aibă cel puțin 10 caractere" })
    .max(500, { message: "Mesajul nu poate depăși 500 de caractere" }),
  equipmentType: z.string()
    .min(1, { message: "Vă rugăm să selectați tipul de echipament" }),
  consent: z.boolean()
    .refine(val => val === true, { message: "Trebuie să acceptați termenii și condițiile" })
});

type ContactFormData = z.infer<typeof contactSchema>;

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company: "",
      message: "",
      equipmentType: "",
      consent: false
    }
  });

  // Load form preferences from cookies if consent given
  useEffect(() => {
    const consent = getCookieConsent();
    if (consent?.functional) {
      const prefs = getFormPreferences();
      if (prefs.company) {
        form.setValue('company', prefs.company);
      }
      if (prefs.equipmentType) {
        form.setValue('equipmentType', prefs.equipmentType);
      }
    }
  }, [form]);

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    try {
      // Sanitize data before processing
      const sanitizedData = {
        name: data.name.trim(),
        email: data.email.trim().toLowerCase(),
        phone: data.phone?.trim(),
        company: data.company?.trim(),
        message: data.message.trim(),
        equipmentType: data.equipmentType,
        timestamp: new Date().toISOString()
      };

      // Create secure mailto link with proper encoding
      const subject = encodeURIComponent(`Cerere informații - ${sanitizedData.equipmentType}`);
      const body = encodeURIComponent(
        `Nume: ${sanitizedData.name}\n` +
        `Email: ${sanitizedData.email}\n` +
        `Telefon: ${sanitizedData.phone || 'Nu a fost furnizat'}\n` +
        `Companie: ${sanitizedData.company || 'Nu a fost furnizată'}\n` +
        `Tip echipament: ${sanitizedData.equipmentType}\n\n` +
        `Mesaj:\n${sanitizedData.message}`
      );

      const mailtoLink = `mailto:contact@farmtech.ro?subject=${subject}&body=${body}`;
      window.open(mailtoLink, '_blank');

      // Save form preferences if functional cookies are enabled
      const cookieConsent = getCookieConsent();
      if (cookieConsent?.functional && (sanitizedData.company || sanitizedData.equipmentType)) {
        saveFormPreferences({
          company: sanitizedData.company,
          equipmentType: sanitizedData.equipmentType
        });
      }

      toast({
        title: t('contact.success'),
        description: "Vă vom contacta în cel mai scurt timp posibil.",
      });

      form.reset();
    } catch (error) {
      toast({
        title: "Eroare",
        description: "A apărut o eroare la trimiterea mesajului. Încercați din nou.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-6 gradient-text">
            {t('contact.title')}
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="card-elegant">
              <CardHeader>
                <CardTitle className="text-2xl">Informații Contact</CardTitle>
                <CardDescription>
                  Echipa noastră de experți este gata să răspundă întrebărilor tale
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Telefon</h3>
                    <p className="text-muted-foreground">+40 727 554 554</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-muted-foreground">contact@farmtech.ro</p>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Adresă</h3>
                    <p className="text-muted-foreground">Strada Agriculturii Nr. 123<br />București, România</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-elegant">
              <CardHeader>
                <CardTitle>Program de lucru</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Luni - Vineri</span>
                    <span className="text-primary font-medium">08:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sâmbătă</span>
                    <span className="text-primary font-medium">09:00 - 14:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duminică</span>
                    <span className="text-muted-foreground">Închis</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Contact Form */}
          <Card className="card-elegant">
            <CardHeader>
              <CardTitle className="text-2xl">Trimite-ne un mesaj</CardTitle>
              <CardDescription>
                Completează formularul și te vom contacta în cel mai scurt timp
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('contact.name')} *</FormLabel>
                        <FormControl>
                          <Input placeholder="Ioan Popescu" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('contact.email')} *</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="ioan@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('contact.phone')}</FormLabel>
                          <FormControl>
                            <Input placeholder="+40 721 123 456" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Companie</FormLabel>
                          <FormControl>
                            <Input placeholder="Ferma ABC SRL" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="equipmentType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Tip echipament *</FormLabel>
                          <FormControl>
                            <select 
                              className="w-full px-3 py-2 border border-input rounded-md bg-background"
                              {...field}
                            >
                              <option value="">Selectează...</option>
                              <option value="Tractoare">Tractoare</option>
                              <option value="Combine">Combine</option>
                              <option value="Echipamente de lucru">Echipamente de lucru</option>
                              <option value="Echipamente de transport">Echipamente de transport</option>
                              <option value="Servicii">Servicii</option>
                              <option value="Altele">Altele</option>
                            </select>
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>{t('contact.message')} *</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Descrie-ne cerințele tale..."
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="consent"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm">
                            Sunt de acord cu prelucrarea datelor personale în conformitate cu 
                            <a href="#privacy" className="text-primary hover:underline ml-1">
                              Politica de Confidențialitate
                            </a>
                          </FormLabel>
                          <FormMessage />
                        </div>
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full"
                    variant="modern"
                  >
                    {isSubmitting ? (
                      "Se trimite..."
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        {t('contact.send')}
                      </>
                    )}
                  </Button>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;