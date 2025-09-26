// Secure cookie management utilities
export interface CookieConsent {
  necessary: boolean;
  functional: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

export const COOKIE_NAMES = {
  CONSENT: 'farmtech_cookie_consent',
  FORM_PREFERENCES: 'farmtech_form_prefs',
  SESSION: 'farmtech_session'
} as const;

// Secure cookie setting with proper options
export const setCookie = (name: string, value: string, days: number = 365): void => {
  const expires = new Date();
  expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));
  
  // Only use Secure flag in production (HTTPS)
  const isSecure = window.location.protocol === 'https:';
  const secureFlag = isSecure ? '; Secure' : '';
  
  document.cookie = `${name}=${encodeURIComponent(value)}; expires=${expires.toUTCString()}; path=/; SameSite=Strict${secureFlag}`;
};

export const getCookie = (name: string): string | null => {
  const nameEQ = name + "=";
  const ca = document.cookie.split(';');
  
  for (let i = 0; i < ca.length; i++) {
    let c = ca[i];
    while (c.charAt(0) === ' ') c = c.substring(1, c.length);
    if (c.indexOf(nameEQ) === 0) {
      return decodeURIComponent(c.substring(nameEQ.length, c.length));
    }
  }
  return null;
};

export const deleteCookie = (name: string): void => {
  // Only use Secure flag in production (HTTPS)
  const isSecure = window.location.protocol === 'https:';
  const secureFlag = isSecure ? '; Secure' : '';
  
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; SameSite=Strict${secureFlag}`;
};

export const getCookieConsent = (): CookieConsent | null => {
  const consent = getCookie(COOKIE_NAMES.CONSENT);
  if (consent) {
    try {
      return JSON.parse(consent) as CookieConsent;
    } catch (error) {
      console.warn('Invalid cookie consent format');
      return null;
    }
  }
  return null;
};

export const setCookieConsent = (consent: CookieConsent): void => {
  setCookie(COOKIE_NAMES.CONSENT, JSON.stringify(consent), 365);
};

export const hasValidConsent = (): boolean => {
  const consent = getCookieConsent();
  if (!consent) return false;
  
  // Check if consent is less than 1 year old
  const consentDate = new Date(consent.timestamp);
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  
  return consentDate > oneYearAgo;
};

// Form preferences utilities
export const saveFormPreferences = (data: {
  company?: string;
  equipmentType?: string;
}): void => {
  const consent = getCookieConsent();
  if (consent?.functional) {
    setCookie(COOKIE_NAMES.FORM_PREFERENCES, JSON.stringify(data), 30);
  }
};

export const getFormPreferences = (): any => {
  const consent = getCookieConsent();
  if (consent?.functional) {
    const prefs = getCookie(COOKIE_NAMES.FORM_PREFERENCES);
    if (prefs) {
      try {
        return JSON.parse(prefs);
      } catch (error) {
        return {};
      }
    }
  }
  return {};
};