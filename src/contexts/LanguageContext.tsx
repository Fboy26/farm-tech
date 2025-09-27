import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'RO' | 'EN';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  RO: {
    // Header
    'header.phone': '+40 123 456 789',
    'header.email': 'contact@farmtech.ro',
    'header.quote': 'Cerere Ofertă',
    'header.equipment': 'Echipamente',
    'header.tractors': 'Tractoare',
    'header.services': 'Servicii',
    'header.partners': 'Parteneri',
    'header.contact': 'Contact',
    
    // Equipment page
    'equipment.title': 'Echipamente Agricole Profesionale',
    'equipment.subtitle': 'Gama completă de echipamente agricole moderne pentru toate nevoile fermei tale. Tehnologie avansată și performanțe superioare pentru rezultate excepționale.',
    'equipment.back': 'Înapoi la pagina principală',
    'equipment.hay.title': 'Echipamente pentru Fân',
    'equipment.hay.description': 'Cositori, andainătoare și balotiere de înaltă performanță pentru productivitate maximă',
    'equipment.cereals.title': 'Utilaje pentru Cereale', 
    'equipment.cereals.description': 'Tocătoare și echipamente specializate pentru prelucrarea eficientă a cerealelor',
    'equipment.construction.title': 'Echipamente de Construcții',
    'equipment.construction.description': 'Utilaje robuste pentru lucrări de construcții și amenajări terenuri agricole',
    'equipment.quote': 'Solicită Ofertă',
    'equipment.services.title': 'Serviciile Noastre',
    'equipment.services.subtitle': 'Oferim servicii complete pentru toate echipamentele agricole, de la consultanță la întreținere și reparații.',
    'equipment.quality.title': 'Calitate Certificată',
    'equipment.quality.description': 'Toate echipamentele sunt testate și certificate conform standardelor europene',
    'equipment.service.title': 'Service Specializat',
    'equipment.service.description': 'Echipă de tehnicieni autorizați pentru întreținere și reparații',
    'equipment.warranty.title': 'Garanție Extinsă',
    'equipment.warranty.description': 'Protecție completă cu garanție extinsă pentru toate echipamentele',
    'equipment.cta.title': 'Ai nevoie de echipamente agricole?',
    'equipment.cta.subtitle': 'Contactează-ne pentru consultanță gratuită și oferte personalizate pentru toate nevoile fermei tale.',
    'equipment.contact': 'Contactează-ne',
    'equipment.email': 'Trimite Email',
    
    // Tractors page
    'tractors.title': 'Tractoare Second Hand',
    'tractors.subtitle': 'Descoperă gama noastră completă de tractoare second hand, verificate și recondiționare profesional. Calitate garantată la prețuri competitive pentru fermele moderne.',
    'tractors.back': 'Înapoi la pagina principală',
    'tractors.request_info': 'Solicită Informații',
    'tractors.interested.title': 'Interesat de un tractor?',
    'tractors.interested.subtitle': 'Contactează-ne pentru mai multe informații, programări pentru vizionare sau negocieri de preț.',
    'tractors.contact': 'Contactează-ne',
    'tractors.call': 'Sună acum: +40 123 456 789'
  },
  EN: {
    // Header
    'header.phone': '+40 123 456 789',
    'header.email': 'contact@farmtech.ro',
    'header.quote': 'Request Quote',
    'header.equipment': 'Equipment',
    'header.tractors': 'Tractors',
    'header.services': 'Services',
    'header.partners': 'Partners',
    'header.contact': 'Contact',
    
    // Equipment page
    'equipment.title': 'Professional Agricultural Equipment',
    'equipment.subtitle': 'Complete range of modern agricultural equipment for all your farm needs. Advanced technology and superior performance for exceptional results.',
    'equipment.back': 'Back to main page',
    'equipment.hay.title': 'Hay Equipment',
    'equipment.hay.description': 'High-performance mowers, rakes and balers for maximum productivity',
    'equipment.cereals.title': 'Cereal Equipment',
    'equipment.cereals.description': 'Choppers and specialized equipment for efficient cereal processing',
    'equipment.construction.title': 'Construction Equipment',
    'equipment.construction.description': 'Robust machinery for construction work and agricultural land development',
    'equipment.quote': 'Request Quote',
    'equipment.services.title': 'Our Services',
    'equipment.services.subtitle': 'We offer complete services for all agricultural equipment, from consulting to maintenance and repairs.',
    'equipment.quality.title': 'Certified Quality',
    'equipment.quality.description': 'All equipment is tested and certified according to European standards',
    'equipment.service.title': 'Specialized Service',
    'equipment.service.description': 'Team of authorized technicians for maintenance and repairs',
    'equipment.warranty.title': 'Extended Warranty',
    'equipment.warranty.description': 'Complete protection with extended warranty for all equipment',
    'equipment.cta.title': 'Need agricultural equipment?',
    'equipment.cta.subtitle': 'Contact us for free consultation and personalized offers for all your farm needs.',
    'equipment.contact': 'Contact Us',
    'equipment.email': 'Send Email',
    
    // Tractors page
    'tractors.title': 'Second Hand Tractors',
    'tractors.subtitle': 'Discover our complete range of second-hand tractors, professionally inspected and reconditioned. Guaranteed quality at competitive prices for modern farms.',
    'tractors.back': 'Back to main page',
    'tractors.request_info': 'Request Information',
    'tractors.interested.title': 'Interested in a tractor?',
    'tractors.interested.subtitle': 'Contact us for more information, viewing appointments or price negotiations.',
    'tractors.contact': 'Contact Us',
    'tractors.call': 'Call now: +40 123 456 789'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('RO');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};