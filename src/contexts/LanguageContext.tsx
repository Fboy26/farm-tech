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
    'header.home': 'Acasă',
    'header.loaders': 'Încărcătoare',
    'header.accessories': 'Accesorii',
    'header.brochures': 'Brosuri / Produse',
    'header.company': 'Companie',
    'header.contact': 'Contact',
    'header.careers': 'Cariere',
    'header.used': 'Utilaje Second-Hand',
    
    // Hero
    'hero.title': 'Echipamente Agricole Premium',
    'hero.subtitle': 'Descoperă cele mai performante utilaje agricole pentru ferma ta. Tehnologie de ultimă generație pentru rezultate excepționale.',
    'hero.cta': 'Vezi Echipamentele',
    'hero.learn': 'Află Mai Multe',
    
    // Equipment Showcase
    'showcase.title': 'Echipamentele Noastre',
    'showcase.subtitle': 'Descoperă gama completă de utilaje agricole moderne, concepute pentru a îți crește productivitatea și eficiența în fermă.',
    'showcase.showroom': 'Showroom Modern',
    'showcase.showroom.desc': 'Vizitează showroom-ul nostru pentru a vedea de aproape cele mai noi modele',
    'showcase.tractors.title': 'Tractoare Second Hand',
    'showcase.tractors.desc': 'Tractoare verificate și recondiționare cu prețuri competitive și garanție',
    'showcase.tractors.btn': 'Vezi Tractoare',
    'showcase.equipment.title': 'Echipamente Agricole',
    'showcase.equipment.desc': 'Echipamente pentru fân, cereale și construcții agricole de înaltă calitate',
    'showcase.equipment.btn': 'Vezi Echipamente',
    'showcase.quality.title': 'Calitate Premium',
    'showcase.quality.desc': 'Colaborăm doar cu branduri de renume mondial',
    'showcase.service.title': 'Service Profesional',
    'showcase.service.desc': 'Echipă de tehnicieni specializați disponibilă 24/7',
    'showcase.warranty.title': 'Garanție Extinsă',
    'showcase.warranty.desc': 'Protecție completă pentru investiția ta',
    
    // Brand Partners
    'brands.title': 'Partenerii Noștri',
    'brands.subtitle': 'Reprezentăm cele mai prestigioase branduri',
    'brands.desc': 'Lucrăm cu cei mai importanți producători de echipamente agricole din lume pentru a vă oferi soluțiile cele mai bune și fiabile.',
    
    // Used Equipment
    'used.title': 'Utilaje Second Hand',
    'used.subtitle': 'Oferte speciale la utilaje second hand verificate și recondiționate profesional',
    'used.btn': 'Vezi toate utilajele second hand',
    
    // Services
    'services.title': 'Serviciile Noastre',
    'services.subtitle': 'Oferim servicii complete pentru toate echipamentele agricole, de la consultanță la întreținere și reparații.',
    'services.maintenance.title': 'Întreținere Preventivă',
    'services.maintenance.desc': 'Programe de întreținere personalizate pentru echipamentele tale',
    'services.repair.title': 'Reparații Rapide',
    'services.repair.desc': 'Serviciu de reparații cu timp de răspuns rapid',
    'services.parts.title': 'Piese Originale',
    'services.parts.desc': 'Stoc permanent de piese de schimb originale',
    'services.training.title': 'Training Operatori',
    'services.training.desc': 'Cursuri de formare pentru operatorii de utilaje',
    
    // Contact Form
    'contact.title': 'Contactează-ne',
    'contact.subtitle': 'Completează formularul și te vom contacta în cel mai scurt timp',
    'contact.name': 'Nume complet',
    'contact.email': 'Email',
    'contact.phone': 'Telefon',
    'contact.message': 'Mesaj',
    'contact.send': 'Trimite Mesaj',
    'contact.success': 'Mesajul a fost trimis cu succes!',
    
    // Footer
    'footer.about': 'Despre FarmTech',
    'footer.about.text': 'Suntem lideri în furnizarea de echipamente agricole premium și servicii profesionale pentru fermele moderne din România.',
    'footer.quick': 'Link-uri Rapide',
    'footer.legal': 'Legal',
    'footer.privacy': 'Politica de Confidențialitate',
    'footer.terms': 'Termeni și Condiții',
    'footer.follow': 'Urmărește-ne',
    'footer.rights': 'Toate drepturile rezervate.',
    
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
    'tractors.call': 'Sună acum: +40 123 456 789',
    
    // Used Equipment Page
    'usedpage.title': 'Utilaje Second Hand',
    'usedpage.subtitle': 'Tractoare verificate și recondiționare cu prețuri competitive și garanție',
    'usedpage.back': 'Înapoi la pagina principală',
    'usedpage.year': 'An fabricație',
    'usedpage.hours': 'Ore de funcționare',
    'usedpage.perfect': 'Stare perfectă de funcționare',
    'usedpage.feature1': 'Service complet efectuat',
    'usedpage.feature2': 'Garanție inclusă',
    'usedpage.feature3': 'Documentație la zi',
    'usedpage.feature4': 'Verificat de specialiști',
    'usedpage.contact_btn': 'Solicită Informații',
    'usedpage.interested_title': 'Interesat de un utilaj?',
    'usedpage.interested_subtitle': 'Contactează-ne pentru mai multe informații, programări pentru vizionare sau negocieri de preț.',
    'usedpage.call': 'Sună acum: +40 123 456 789',
    'usedpage.email': 'Trimite Email'
  },
  EN: {
    // Header
    'header.phone': '+40 123 456 789',
    'header.email': 'contact@farmtech.ro',
    'header.quote': 'Request Quote',
    'header.home': 'Home',
    'header.loaders': 'Loaders',
    'header.accessories': 'Accessories',
    'header.brochures': 'Brochures / Products',
    'header.company': 'Company',
    'header.contact': 'Contact',
    'header.careers': 'Careers',
    'header.used': 'Used Equipment',
    
    // Hero
    'hero.title': 'Premium Agricultural Equipment',
    'hero.subtitle': 'Discover the most efficient agricultural machinery for your farm. State-of-the-art technology for exceptional results.',
    'hero.cta': 'View Equipment',
    'hero.learn': 'Learn More',
    
    // Equipment Showcase
    'showcase.title': 'Our Equipment',
    'showcase.subtitle': 'Discover the complete range of modern agricultural machinery, designed to increase your productivity and farm efficiency.',
    'showcase.showroom': 'Modern Showroom',
    'showcase.showroom.desc': 'Visit our showroom to see the latest models up close',
    'showcase.tractors.title': 'Second Hand Tractors',
    'showcase.tractors.desc': 'Inspected and reconditioned tractors with competitive prices and warranty',
    'showcase.tractors.btn': 'View Tractors',
    'showcase.equipment.title': 'Agricultural Equipment',
    'showcase.equipment.desc': 'High-quality equipment for hay, cereals and agricultural construction',
    'showcase.equipment.btn': 'View Equipment',
    'showcase.quality.title': 'Premium Quality',
    'showcase.quality.desc': 'We only work with world-renowned brands',
    'showcase.service.title': 'Professional Service',
    'showcase.service.desc': 'Team of specialized technicians available 24/7',
    'showcase.warranty.title': 'Extended Warranty',
    'showcase.warranty.desc': 'Complete protection for your investment',
    
    // Brand Partners
    'brands.title': 'Our Partners',
    'brands.subtitle': 'We represent the most prestigious brands',
    'brands.desc': 'We work with the most important agricultural equipment manufacturers in the world to offer you the best and most reliable solutions.',
    
    // Used Equipment
    'used.title': 'Used Equipment',
    'used.subtitle': 'Special offers on professionally inspected and reconditioned used equipment',
    'used.btn': 'See all used equipment',
    
    // Services
    'services.title': 'Our Services',
    'services.subtitle': 'We offer complete services for all agricultural equipment, from consulting to maintenance and repairs.',
    'services.maintenance.title': 'Preventive Maintenance',
    'services.maintenance.desc': 'Customized maintenance programs for your equipment',
    'services.repair.title': 'Fast Repairs',
    'services.repair.desc': 'Repair service with quick response time',
    'services.parts.title': 'Original Parts',
    'services.parts.desc': 'Permanent stock of original spare parts',
    'services.training.title': 'Operator Training',
    'services.training.desc': 'Training courses for machinery operators',
    
    // Contact Form
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Fill out the form and we will contact you as soon as possible',
    'contact.name': 'Full name',
    'contact.email': 'Email',
    'contact.phone': 'Phone',
    'contact.message': 'Message',
    'contact.send': 'Send Message',
    'contact.success': 'Message sent successfully!',
    
    // Footer
    'footer.about': 'About FarmTech',
    'footer.about.text': 'We are leaders in providing premium agricultural equipment and professional services for modern farms in Romania.',
    'footer.quick': 'Quick Links',
    'footer.legal': 'Legal',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms and Conditions',
    'footer.follow': 'Follow Us',
    'footer.rights': 'All rights reserved.',
    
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
    'tractors.call': 'Call now: +40 123 456 789',
    
    // Used Equipment Page
    'usedpage.title': 'Used Equipment',
    'usedpage.subtitle': 'Verified and reconditioned tractors with competitive prices and warranty',
    'usedpage.back': 'Back to main page',
    'usedpage.year': 'Year of manufacture',
    'usedpage.hours': 'Operating hours',
    'usedpage.perfect': 'Perfect working condition',
    'usedpage.feature1': 'Full service completed',
    'usedpage.feature2': 'Warranty included',
    'usedpage.feature3': 'Up-to-date documentation',
    'usedpage.feature4': 'Verified by specialists',
    'usedpage.contact_btn': 'Request Information',
    'usedpage.interested_title': 'Interested in equipment?',
    'usedpage.interested_subtitle': 'Contact us for more information, viewing appointments or price negotiations.',
    'usedpage.call': 'Call now: +40 123 456 789',
    'usedpage.email': 'Send Email'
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