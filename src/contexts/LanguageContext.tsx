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
    'usedpage.email': 'Trimite Email',

    // Common
    'common.back': 'Înapoi la pagina principală',
    'common.contact': 'Contactează-ne',
    'common.call_now': 'Sună Acum',
    'common.request_info': 'Solicită Informații',
    'common.view_details': 'Vezi Detalii',
    'common.features': 'Caracteristici:',
    'common.available_models': 'Modele disponibile:',

    // Loaders Page
    'loaders.title': 'Încărcătoare Profesionale',
    'loaders.subtitle': 'Descoperă gama completă de încărcătoare SCHÄFFER - tehnologie germană de înaltă calitate pentru toate nevoile agricole și de construcții.',
    'loaders.compact.title': 'Încărcătoare Compacte',
    'loaders.compact.desc': 'Încărcătoare compacte pentru spații mici și manevrabilitate excelentă',
    'loaders.wheel.title': 'Încărcătoare cu Roți',
    'loaders.wheel.desc': 'Încărcătoare articulate cu roți pentru aplicații agricole intensive',
    'loaders.telescopic.title': 'Încărcătoare Telescopice',
    'loaders.telescopic.desc': 'Încărcătoare telescopice pentru înălțimi mari și încărcări grele',
    'loaders.feature1': 'Manevrabilitate superioară',
    'loaders.feature2': 'Consumul redus de combustibil',
    'loaders.feature3': 'Ușor de operat',
    'loaders.feature4': 'Tracțiune pe 4 roți',
    'loaders.feature5': 'Sistem hidraulic avansat',
    'loaders.feature6': 'Cabină ergonomică',
    'loaders.feature7': 'Brațul telescopic extins',
    'loaders.feature8': 'Capacitate mare de ridicare',
    'loaders.feature9': 'Stabilitate maximă',
    'loaders.service.title': 'Service Specializat',
    'loaders.service.desc': 'Mentenanță și reparații efectuate de tehnicieni autorizați',
    'loaders.performance.title': 'Performanță Optimă',
    'loaders.performance.desc': 'Echipamente testate pentru performanțe superioare în orice condiții',
    'loaders.warranty.title': 'Garanție Extinsă',
    'loaders.warranty.desc': 'Protecție completă cu garanție extinsă pentru toate modelele',
    'loaders.services_title': 'Serviciile Noastre',
    'loaders.services_subtitle': 'Oferim servicii complete pentru toate încărcătoarele, de la consultanță la întreținere și reparații specializate.',
    'loaders.cta.title': 'Ai nevoie de încărcătoare profesionale?',
    'loaders.cta.subtitle': 'Contactează-ne pentru consultanță gratuită și oferte personalizate pentru toate nevoile tale.',

    // Accessories Page
    'accessories.title': 'Accesorii și Piese de Schimb',
    'accessories.subtitle': 'Gama completă de accesorii originale și piese de schimb pentru toate echipamentele agricole. Calitate garantată și compatibilitate perfectă.',
    'accessories.cat1': 'Pneuri și Jante',
    'accessories.cat2': 'Unelte și Echipamente de Lucru',
    'accessories.cat3': 'Sisteme Hidraulice',
    'accessories.cat4': 'Cabine și Confort',
    'accessories.why.title': 'De Ce Să Alegi Accesoriile Noastre?',
    'accessories.why.subtitle': 'Oferim doar accesorii originale cu garanție completă și suport tehnic specializat.',
    'accessories.stock.title': 'Stoc Permanent',
    'accessories.stock.desc': 'Toate accesoriile în stoc pentru livrare rapidă',
    'accessories.quality.title': 'Calitate Certificată',
    'accessories.quality.desc': 'Doar accesorii originale și certificate',
    'accessories.install.title': 'Instalare Profesională',
    'accessories.install.desc': 'Montaj realizat de tehnicieni specializați',
    'accessories.video.title': 'Ghiduri Video și Demonstrații',
    'accessories.video.subtitle': 'Urmărește ghidurile noastre video pentru instalarea și utilizarea accesoriilor.',
    'accessories.cta.title': 'Ai nevoie de accesorii specifice?',
    'accessories.cta.subtitle': 'Contactează-ne pentru consultanță gratuită și identificarea accesoriilor potrivite pentru echipamentele tale.',

    // Brochures Page
    'brochures.title': 'Broșuri și Documentație Tehnică',
    'brochures.subtitle': 'Descarcă documentația completă pentru toate echipamentele noastre. Specificații tehnice, ghiduri de utilizare și manuale de întreținere.',
    'brochures.filter.all': 'Toate',
    'brochures.cat_loaders': 'Încărcătoare',
    'brochures.cat_tractors': 'Tractoare',
    'brochures.download_pdf': 'Descarcă PDF',
    'brochures.resources.title': 'Resurse Tehnice Suplimentare',
    'brochures.resources.subtitle': 'Acces la documentație tehnică avansată și rapoarte de teste pentru toate echipamentele.',
    'brochures.cta.title': 'Ai nevoie de documentație specifică?',
    'brochures.cta.subtitle': 'Contactează-ne pentru documentație personalizată sau informații tehnice suplimentare.',

    // Company Page
    'company.title': 'Despre FARMTECH România',
    'company.subtitle': 'De peste 29 de ani, suntem liderul în furnizarea de echipamente agricole moderne în România. Pasiunea pentru inovație și excelență ne definește fiecare zi.',
    'company.story.title': 'Povestea Noastră',
    'company.story.p1': 'FARMTECH România s-a născut din viziunea de a moderniza agricultura românească prin aducerea celor mai avansate tehnologii din lume. Începând ca o mică companie cu mari aspirații, am crescut să devenim cel mai de încredere partener pentru fermieri din întreaga țară.',
    'company.story.p2': 'Astăzi, suntem mândri să reprezentăm branduri de renume mondial precum SCHÄFFER, Teagle, Garant și multe altele, oferind nu doar echipamente de top, ci și servicii complete de suport, mentenanță și consultanță tehnică.',
    'company.stats.years': 'Ani de Experiență',
    'company.stats.clients': 'Clienți Mulțumiți',
    'company.stats.brands': 'Branduri Reprezentate',
    'company.values.title': 'Valorile Noastre',
    'company.values.subtitle': 'Principiile fundamentale care ne ghidează în fiecare decizie și acțiune.',
    'company.value1.title': 'Excelență',
    'company.value1.desc': 'Ne străduim să oferim cele mai înalte standarde de calitate în toate produsele și serviciile noastre.',
    'company.value2.title': 'Integritate',
    'company.value2.desc': 'Construim relații pe termen lung bazate pe încredere, transparență și onestitate.',
    'company.value3.title': 'Inovație',
    'company.value3.desc': 'Îmbrățișăm tehnologiile moderne pentru a oferi soluții de vârf în agricultură.',
    'company.value4.title': 'Parteneriat',
    'company.value4.desc': 'Colaborăm strâns cu clienții pentru a înțelege și răspunde nevoilor lor specifice.',
    'company.history.title': 'Istoria Noastră',
    'company.history.subtitle': 'Momentele cheie care au definit evoluția FARMTECH România de-a lungul anilor.',
    'company.team.title': 'Echipa de Conducere',
    'company.team.subtitle': 'Profesioniștii dedicați care conduc FARMTECH România către viitor.',
    'company.mission.title': 'Misiunea Noastră',
    'company.mission.desc': 'Să transformăm agricultura românească prin furnizarea de echipamente și servicii de cea mai înaltă calitate, contribuind la prosperitatea și sustenabilitatea fermierilor români.',
    'company.vision.title': 'Viziunea Noastră',
    'company.vision.desc': 'Să fim liderul recunoscut în Europa de Est în domeniul echipamentelor agricole, promovând inovația, durabilitatea și excelența în toate aspectele activității noastre.',
    'company.cta.title': 'Vrei să faci parte din povestea noastră?',
    'company.cta.subtitle': 'Alătură-te echipei FARMTECH România sau devino partenerul nostru în modernizarea agriculturii românești.',
    'company.cta.careers': 'Carierele FARMTECH'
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
    'usedpage.email': 'Send Email',

    // Common
    'common.back': 'Back to main page',
    'common.contact': 'Contact Us',
    'common.call_now': 'Call Now',
    'common.request_info': 'Request Information',
    'common.view_details': 'View Details',
    'common.features': 'Features:',
    'common.available_models': 'Available models:',

    // Loaders Page
    'loaders.title': 'Professional Loaders',
    'loaders.subtitle': 'Discover the complete range of SCHÄFFER loaders - German high-quality technology for all agricultural and construction needs.',
    'loaders.compact.title': 'Compact Loaders',
    'loaders.compact.desc': 'Compact loaders for small spaces and excellent maneuverability',
    'loaders.wheel.title': 'Wheel Loaders',
    'loaders.wheel.desc': 'Articulated wheel loaders for intensive agricultural applications',
    'loaders.telescopic.title': 'Telescopic Loaders',
    'loaders.telescopic.desc': 'Telescopic loaders for high altitudes and heavy loads',
    'loaders.feature1': 'Superior maneuverability',
    'loaders.feature2': 'Reduced fuel consumption',
    'loaders.feature3': 'Easy to operate',
    'loaders.feature4': '4-wheel drive',
    'loaders.feature5': 'Advanced hydraulic system',
    'loaders.feature6': 'Ergonomic cabin',
    'loaders.feature7': 'Extended telescopic arm',
    'loaders.feature8': 'High lifting capacity',
    'loaders.feature9': 'Maximum stability',
    'loaders.service.title': 'Specialized Service',
    'loaders.service.desc': 'Maintenance and repairs performed by authorized technicians',
    'loaders.performance.title': 'Optimal Performance',
    'loaders.performance.desc': 'Equipment tested for superior performance in any conditions',
    'loaders.warranty.title': 'Extended Warranty',
    'loaders.warranty.desc': 'Complete protection with extended warranty for all models',
    'loaders.services_title': 'Our Services',
    'loaders.services_subtitle': 'We offer complete services for all loaders, from consulting to specialized maintenance and repairs.',
    'loaders.cta.title': 'Need professional loaders?',
    'loaders.cta.subtitle': 'Contact us for free consultation and personalized offers for all your needs.',

    // Accessories Page
    'accessories.title': 'Accessories and Spare Parts',
    'accessories.subtitle': 'Complete range of original accessories and spare parts for all agricultural equipment. Guaranteed quality and perfect compatibility.',
    'accessories.cat1': 'Tires and Rims',
    'accessories.cat2': 'Tools and Work Equipment',
    'accessories.cat3': 'Hydraulic Systems',
    'accessories.cat4': 'Cabins and Comfort',
    'accessories.why.title': 'Why Choose Our Accessories?',
    'accessories.why.subtitle': 'We offer only original accessories with full warranty and specialized technical support.',
    'accessories.stock.title': 'Permanent Stock',
    'accessories.stock.desc': 'All accessories in stock for fast delivery',
    'accessories.quality.title': 'Certified Quality',
    'accessories.quality.desc': 'Only original and certified accessories',
    'accessories.install.title': 'Professional Installation',
    'accessories.install.desc': 'Installation performed by specialized technicians',
    'accessories.video.title': 'Video Guides and Demonstrations',
    'accessories.video.subtitle': 'Watch our video guides for installation and use of accessories.',
    'accessories.cta.title': 'Need specific accessories?',
    'accessories.cta.subtitle': 'Contact us for free consultation and identification of suitable accessories for your equipment.',

    // Brochures Page
    'brochures.title': 'Brochures and Technical Documentation',
    'brochures.subtitle': 'Download complete documentation for all our equipment. Technical specifications, user guides and maintenance manuals.',
    'brochures.filter.all': 'All',
    'brochures.cat_loaders': 'Loaders',
    'brochures.cat_tractors': 'Tractors',
    'brochures.download_pdf': 'Download PDF',
    'brochures.resources.title': 'Additional Technical Resources',
    'brochures.resources.subtitle': 'Access to advanced technical documentation and test reports for all equipment.',
    'brochures.cta.title': 'Need specific documentation?',
    'brochures.cta.subtitle': 'Contact us for personalized documentation or additional technical information.',

    // Company Page
    'company.title': 'About FARMTECH România',
    'company.subtitle': 'For over 29 years, we have been the leader in providing modern agricultural equipment in Romania. Passion for innovation and excellence defines us every day.',
    'company.story.title': 'Our Story',
    'company.story.p1': 'FARMTECH România was born from the vision of modernizing Romanian agriculture by bringing the most advanced technologies from around the world. Starting as a small company with big aspirations, we have grown to become the most trusted partner for farmers across the country.',
    'company.story.p2': 'Today, we are proud to represent world-renowned brands such as SCHÄFFER, Teagle, Garant and many others, offering not only top equipment, but also complete support services, maintenance and technical consulting.',
    'company.stats.years': 'Years of Experience',
    'company.stats.clients': 'Satisfied Clients',
    'company.stats.brands': 'Represented Brands',
    'company.values.title': 'Our Values',
    'company.values.subtitle': 'The fundamental principles that guide us in every decision and action.',
    'company.value1.title': 'Excellence',
    'company.value1.desc': 'We strive to deliver the highest quality standards in all our products and services.',
    'company.value2.title': 'Integrity',
    'company.value2.desc': 'We build long-term relationships based on trust, transparency and honesty.',
    'company.value3.title': 'Innovation',
    'company.value3.desc': 'We embrace modern technologies to deliver cutting-edge solutions in agriculture.',
    'company.value4.title': 'Partnership',
    'company.value4.desc': 'We work closely with clients to understand and respond to their specific needs.',
    'company.history.title': 'Our History',
    'company.history.subtitle': 'The key moments that have defined the evolution of FARMTECH România over the years.',
    'company.team.title': 'Leadership Team',
    'company.team.subtitle': 'The dedicated professionals leading FARMTECH România into the future.',
    'company.mission.title': 'Our Mission',
    'company.mission.desc': 'To transform Romanian agriculture by providing the highest quality equipment and services, contributing to the prosperity and sustainability of Romanian farmers.',
    'company.vision.title': 'Our Vision',
    'company.vision.desc': 'To be the recognized leader in Eastern Europe in the field of agricultural equipment, promoting innovation, sustainability and excellence in all aspects of our business.',
    'company.cta.title': 'Want to be part of our story?',
    'company.cta.subtitle': 'Join the FARMTECH România team or become our partner in modernizing Romanian agriculture.',
    'company.cta.careers': 'FARMTECH Careers'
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