import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "@/contexts/LanguageContext";
import CookieConsent from "@/components/CookieConsent";
import ScrollToTop from "@/components/ScrollToTop";
import Index from "./pages/Index";
import Tractors from "./pages/Tractors";
import Equipment from "./pages/Equipment";
import Incarcatoare from "./pages/Incarcatoare";
import CompactLoaders from "./pages/CompactLoaders";
import WheelLoaders from "./pages/WheelLoaders";
import TelescopicLoaders from "./pages/TelescopicLoaders";
import ConstructionLoaders from "./pages/ConstructionLoaders";
import UsedEquipmentPage from "./pages/UsedEquipmentPage";
import Accesorii from "./pages/Accesorii";
import Brosuri from "./pages/Brosuri";
import Companie from "./pages/Companie";
import Cariere from "./pages/Cariere";
import Poze from "./pages/Poze";
import SchafferGallery from "./pages/SchafferGallery";
import StrautmannGallery from "./pages/StrautmannGallery";
import TeagleGallery from "./pages/TeagleGallery";
import GoweilGallery from "./pages/GoweilGallery";
import SipGallery from "./pages/SipGallery";
import ChiodaGallery from "./pages/ChiodaGallery";
import GarantGallery from "./pages/GarantGallery";
import About from "./pages/About";
import Services from "./pages/Services";
import News from "./pages/News";
import Contact from "./pages/Contact";
import Dealers from "./pages/Dealers";
import NotFound from "./pages/NotFound";
import Brands from "./pages/Brands";
import StrautmannBrand from "./pages/brands/StrautmannBrand";
import TeagleBrand from "./pages/brands/TeagleBrand";
import SipBrand from "./pages/brands/SipBrand";
import GoweilBrand from "./pages/brands/GoweilBrand";
import GarantKotteBrand from "./pages/brands/GarantKotteBrand";
import McConnelBrand from "./pages/brands/McConnelBrand";
import MurskaBrand from "./pages/brands/MurskaBrand";
import TehnosBrand from "./pages/brands/TehnosBrand";
import ChiodaBrand from "./pages/brands/ChiodaBrand";
import SchaefferBrand from "./pages/brands/SchaefferBrand";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <LanguageProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <CookieConsent />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/tractors" element={<Tractors />} />
            <Route path="/equipment" element={<Equipment />} />
            <Route path="/incarcatoare" element={<Incarcatoare />} />
            <Route path="/incarcatoare/compacte" element={<CompactLoaders />} />
            <Route path="/incarcatoare/roti" element={<WheelLoaders />} />
            <Route path="/incarcatoare/telescopice" element={<TelescopicLoaders />} />
            <Route path="/incarcatoare/constructii" element={<ConstructionLoaders />} />
            <Route path="/utilaje-second-hand" element={<UsedEquipmentPage />} />
            <Route path="/accesorii" element={<Accesorii />} />
            <Route path="/brosuri" element={<Brosuri />} />
            <Route path="/companie" element={<Companie />} />
            <Route path="/cariere" element={<Cariere />} />
            <Route path="/poze" element={<Poze />} />
            <Route path="/poze/schaffer" element={<SchafferGallery />} />
            <Route path="/poze/strautmann" element={<StrautmannGallery />} />
            <Route path="/poze/teagle" element={<TeagleGallery />} />
            <Route path="/poze/goweil" element={<GoweilGallery />} />
            <Route path="/poze/sip" element={<SipGallery />} />
            <Route path="/poze/chioda" element={<ChiodaGallery />} />
            <Route path="/poze/garant" element={<GarantGallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/news" element={<News />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/dealers" element={<Dealers />} />
            <Route path="/brands" element={<Brands />} />
            <Route path="/brands/strautmann" element={<StrautmannBrand />} />
            <Route path="/brands/teagle" element={<TeagleBrand />} />
            <Route path="/brands/sip" element={<SipBrand />} />
            <Route path="/brands/goweil" element={<GoweilBrand />} />
            <Route path="/brands/garant-kotte" element={<GarantKotteBrand />} />
            <Route path="/brands/mcconnel" element={<McConnelBrand />} />
            <Route path="/brands/murska" element={<MurskaBrand />} />
            <Route path="/brands/tehnos" element={<TehnosBrand />} />
            <Route path="/brands/chioda" element={<ChiodaBrand />} />
            <Route path="/brands/schaeffer" element={<SchaefferBrand />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </LanguageProvider>
  </QueryClientProvider>
);

export default App;
