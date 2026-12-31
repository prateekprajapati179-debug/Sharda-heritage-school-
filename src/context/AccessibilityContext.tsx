import React, { createContext, useContext, useEffect, useState } from 'react';

export type AppLanguage = 'en' | 'hi';
export type FontScale = 'normal' | 'large' | 'xl';

interface AccessibilityContextValue {
  language: AppLanguage;
  setLanguage: (lang: AppLanguage) => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  highContrast: boolean;
  setHighContrast: (hc: boolean) => void;
  a11yOpen: boolean;
  setA11yOpen: (open: boolean) => void;
  t: (key: string, fallback: string) => string;
}

const TRANSLATIONS: Record<string, { en: string; hi: string }> = {
  'nav.about': { en: 'About', hi: 'परिचय' },
  'nav.academics': { en: 'Academics', hi: 'शिक्षण' },
  'nav.campus': { en: 'Campus', hi: 'परिसर' },
  'nav.notices': { en: 'Notices', hi: 'सूचनाएँ' },
  'nav.contact': { en: 'Contact', hi: 'संपर्क' },
  'nav.apply': { en: 'Apply Now', hi: 'प्रवेश आवेदन' },
  'util.search': { en: 'Search', hi: 'खोजें' },
  'util.assistant': { en: 'Assistant', hi: 'सहायक' },
  'util.portals': { en: 'Portals', hi: 'पोर्टल' },
  'util.a11y': { en: 'Accessibility', hi: 'सुगम्यता' },
  'portal.admin': { en: 'Admin Overview', hi: 'प्रशासन सारांश' },
  'portal.principal': { en: 'Principal Command', hi: 'प्रधानाचार्य डैशबोर्ड' },
  'portal.ai': { en: 'AI Modules Hub', hi: 'एआई मॉड्यूल' },
  'portal.analytics': { en: 'Analytics Center', hi: 'विश्लेषण केंद्र' },
  'portal.security': { en: 'Cybersecurity', hi: 'सुरक्षा केंद्र' },
  'portal.documents': { en: 'Documents', hi: 'दस्तावेज़' },
  'portal.staff': { en: 'Staff & Leave', hi: 'स्टाफ एवं अवकाश' },
  'portal.attendance': { en: 'Smart Attendance', hi: 'स्मार्ट उपस्थिति' },
  'portal.fees': { en: 'Fee Management', hi: 'शुल्क प्रबंधन' },
  'portal.admissions': { en: 'Admission CRM', hi: 'प्रवेश सीआरएम' },
  'portal.transport': { en: 'Transport', hi: 'परिवहन' },
  'portal.library': { en: 'Digital Library', hi: 'डिजिटल पुस्तकालय' },
  'portal.exams': { en: 'Exams & Results', hi: 'परीक्षा एवं परिणाम' },
  'portal.notifications': { en: 'Communication', hi: 'संचार केंद्र' },
};

const A11yStorageKey = 'sharda_a11y_prefs_v1';

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [language, setLanguage] = useState<AppLanguage>('en');
  const [fontScale, setFontScale] = useState<FontScale>('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [a11yOpen, setA11yOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(A11yStorageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<{
          language: AppLanguage;
          fontScale: FontScale;
          highContrast: boolean;
        }>;
        if (parsed.language === 'en' || parsed.language === 'hi') setLanguage(parsed.language);
        if (parsed.fontScale) setFontScale(parsed.fontScale);
        if (typeof parsed.highContrast === 'boolean') setHighContrast(parsed.highContrast);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        A11yStorageKey,
        JSON.stringify({ language, fontScale, highContrast })
      );
    } catch {
      // ignore
    }
    const root = document.documentElement;
    root.lang = language === 'hi' ? 'hi' : 'en';
    root.style.fontSize =
      fontScale === 'xl' ? '18px' : fontScale === 'large' ? '17px' : '16px';
    root.classList.toggle('nexus-high-contrast', highContrast);
  }, [language, fontScale, highContrast]);

  const t = (key: string, fallback: string) => {
    const entry = TRANSLATIONS[key];
    return entry ? entry[language] : fallback;
  };

  return (
    <AccessibilityContext.Provider
      value={{
        language,
        setLanguage,
        fontScale,
        setFontScale,
        highContrast,
        setHighContrast,
        a11yOpen,
        setA11yOpen,
        t,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
};

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) throw new Error('useAccessibility must be used inside AccessibilityProvider');
  return ctx;
}
