import React from 'react';
import { Contrast, Globe, Type, X } from 'lucide-react';
import { FontScale, useAccessibility } from '../context/AccessibilityContext';

export const AccessibilityDrawer: React.FC = () => {
  const {
    a11yOpen,
    setA11yOpen,
    language,
    setLanguage,
    fontScale,
    setFontScale,
    highContrast,
    setHighContrast,
  } = useAccessibility();

  if (!a11yOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-end bg-[#0B1F3A]/45 p-4 sm:items-center sm:justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Accessibility preferences"
      onClick={() => setA11yOpen(false)}
    >
      <div
        className="w-full max-w-md border border-[#E4DFD4] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#1E3B63] bg-[#0B1F3A] px-5 py-4 text-white">
          <div>
            <p className="font-serif text-lg font-medium">
              {language === 'hi' ? 'सुगम्यता एवं भाषा' : 'Accessibility & Language'}
            </p>
            <p className="text-xs text-[#E5C672]">
              {language === 'hi'
                ? 'पढ़ने की सुविधा और प्रदर्शन विकल्प'
                : 'Reading comfort & display controls'}
            </p>
          </div>
          <button
            onClick={() => setA11yOpen(false)}
            className="p-1 text-[#CBD5E1] hover:text-white"
            aria-label="Close accessibility controls"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          {/* Language */}
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1F3A]">
              <Globe className="h-4 w-4 text-[#8C6B21]" />
              <span>Language / भाषा</span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                onClick={() => setLanguage('en')}
                className={`border px-4 py-2.5 text-sm font-medium transition-colors ${
                  language === 'en'
                    ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                    : 'border-[#CBD5E1] bg-white text-[#172233] hover:bg-[#FAF9F6]'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLanguage('hi')}
                className={`border px-4 py-2.5 text-sm font-medium transition-colors ${
                  language === 'hi'
                    ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                    : 'border-[#CBD5E1] bg-white text-[#172233] hover:bg-[#FAF9F6]'
                }`}
              >
                हिन्दी (Hindi)
              </button>
            </div>
            <p className="mt-1.5 text-[11px] text-[#64748B]">
              Translates core navigation, portal menus, and accessibility labels.
            </p>
          </div>

          {/* Font Size */}
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#0B1F3A]">
              <Type className="h-4 w-4 text-[#8C6B21]" />
              <span>{language === 'hi' ? 'अक्षर आकार' : 'Text Size'}</span>
            </div>
            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {(
                [
                  ['normal', 'Standard'],
                  ['large', 'Large'],
                  ['xl', 'Extra Large'],
                ] as [FontScale, string][]
              ).map(([scale, label]) => (
                <button
                  key={scale}
                  onClick={() => setFontScale(scale)}
                  className={`border px-3 py-2 text-xs font-medium transition-colors ${
                    fontScale === scale
                      ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                      : 'border-[#CBD5E1] bg-white text-[#172233] hover:bg-[#FAF9F6]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* High Contrast */}
          <div className="flex items-center justify-between border-t border-[#E4DFD4] pt-5">
            <div className="flex items-center gap-2.5">
              <Contrast className="h-4 w-4 text-[#8C6B21]" />
              <div>
                <p className="text-sm font-semibold text-[#0B1F3A]">
                  {language === 'hi' ? 'उच्च कंट्रास्ट मोड' : 'High Contrast Mode'}
                </p>
                <p className="text-xs text-[#64748B]">
                  {language === 'hi'
                    ? 'अधिक स्पष्ट बॉर्डर और गहरा टेक्स्ट'
                    : 'Stronger borders and darker readable ink'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setHighContrast(!highContrast)}
              role="switch"
              aria-checked={highContrast}
              className={`border px-4 py-1.5 text-xs font-semibold transition-colors ${
                highContrast
                  ? 'border-[#0B1F3A] bg-[#0B1F3A] text-white'
                  : 'border-[#CBD5E1] bg-white text-[#334155]'
              }`}
            >
              {highContrast ? 'On' : 'Off'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
