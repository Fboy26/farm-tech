import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Cookie, Settings, Shield, BarChart3, Megaphone } from "lucide-react";
import { getCookieConsent, setCookieConsent, hasValidConsent, type CookieConsent as CookieConsentType } from "@/lib/cookies";

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [consent, setConsent] = useState<CookieConsentType>({
    necessary: true,
    functional: false,
    analytics: false,
    marketing: false,
    timestamp: new Date().toISOString()
  });

  useEffect(() => {
    // Check if user already has valid consent
    if (!hasValidConsent()) {
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    const newConsent: CookieConsentType = {
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString()
    };
    
    setCookieConsent(newConsent);
    setShowBanner(false);
    setShowSettings(false);
  };

  const handleAcceptNecessary = () => {
    const newConsent: CookieConsentType = {
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString()
    };
    
    setCookieConsent(newConsent);
    setShowBanner(false);
    setShowSettings(false);
  };

  const handleSavePreferences = () => {
    const newConsent: CookieConsentType = {
      ...consent,
      timestamp: new Date().toISOString()
    };
    
    setCookieConsent(newConsent);
    setShowBanner(false);
    setShowSettings(false);
  };

  const cookieTypes = [
    {
      id: 'necessary',
      title: 'Cookie-uri necesare',
      description: 'Esențiale pentru funcționarea site-ului. Nu pot fi dezactivate.',
      icon: Shield,
      required: true,
      enabled: consent.necessary
    },
    {
      id: 'functional',
      title: 'Cookie-uri funcționale',
      description: 'Salvează preferințele tale și îmbunătățesc experiența de navigare.',
      icon: Settings,
      required: false,
      enabled: consent.functional
    },
    {
      id: 'analytics',
      title: 'Cookie-uri de analiză',
      description: 'Ne ajută să înțelegem cum folosești site-ul pentru a-l îmbunătăți.',
      icon: BarChart3,
      required: false,
      enabled: consent.analytics
    },
    {
      id: 'marketing',
      title: 'Cookie-uri de marketing',
      description: 'Folosite pentru a-ți afișa reclame relevante.',
      icon: Megaphone,
      required: false,
      enabled: consent.marketing
    }
  ];

  if (!showBanner) return null;

  return (
    <>
      {/* Cookie Banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 p-4 bg-background/95 backdrop-blur-sm border-t border-border shadow-elegant">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4">
            <div className="flex items-center space-x-3 flex-1">
              <div className="bg-primary/10 p-2 rounded-lg flex-shrink-0">
                <Cookie className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-sm lg:text-base">
                  Respectăm confidențialitatea ta
                </h3>
                <p className="text-xs lg:text-sm text-muted-foreground mt-1">
                  Folosim cookie-uri pentru a îmbunătăți experiența ta pe site-ul nostru. 
                  Poți alege ce tipuri de cookie-uri accepți.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 w-full lg:w-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowSettings(true)}
                className="text-xs"
              >
                <Settings className="w-3 h-3 mr-2" />
                Personalizează
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleAcceptNecessary}
                className="text-xs"
              >
                Doar necesare
              </Button>
              <Button
                variant="modern"
                size="sm"
                onClick={handleAcceptAll}
                className="text-xs"
              >
                Acceptă toate
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Cookie Settings Modal */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Cookie className="w-5 h-5 text-primary" />
              <span>Setări Cookie-uri</span>
            </DialogTitle>
            <DialogDescription>
              Personalizează preferințele tale privind cookie-urile. 
              Poți modifica aceste setări oricând.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Cookie-urile ne ajută să îți oferim o experiență mai bună. 
                Respectăm întotdeauna confidențialitatea ta și nu vindem 
                datele tale personale terților.
              </p>
            </div>

            {cookieTypes.map((type) => {
              const Icon = type.icon;
              return (
                <Card key={type.id} className="relative">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="bg-primary/10 p-2 rounded-lg">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <div>
                          <CardTitle className="text-base flex items-center space-x-2">
                            <span>{type.title}</span>
                            {type.required && (
                              <Badge variant="secondary" className="text-xs">
                                Necesar
                              </Badge>
                            )}
                          </CardTitle>
                          <CardDescription className="text-sm mt-1">
                            {type.description}
                          </CardDescription>
                        </div>
                      </div>
                      <Switch
                        checked={type.enabled}
                        disabled={type.required}
                        onCheckedChange={(checked) => {
                          setConsent(prev => ({
                            ...prev,
                            [type.id]: checked
                          }));
                        }}
                      />
                    </div>
                  </CardHeader>
                </Card>
              );
            })}

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowSettings(false)}
                className="flex-1"
              >
                Anulează
              </Button>
              <Button
                variant="ghost"
                onClick={handleAcceptNecessary}
                className="flex-1"
              >
                Doar necesare
              </Button>
              <Button
                variant="modern"
                onClick={handleSavePreferences}
                className="flex-1"
              >
                Salvează preferințele
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CookieConsent;