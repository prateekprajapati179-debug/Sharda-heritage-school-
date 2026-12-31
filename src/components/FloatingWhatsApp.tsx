import React, { useState } from 'react';
import { Check, Copy, MessageCircle, X } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const FloatingWhatsApp: React.FC = () => {
  const { route, settings, whatsappOpen, setWhatsappOpen, navigate } = useSchool();
  const [copied, setCopied] = useState(false);

  const sampleMsg = `Namaste ${settings.schoolName}, I would like to enquire about admissions for Session ${settings.admissionSession}.`;

  if (route === 'admin') return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(sampleMsg);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      {/* Subtle floating button bottom-right */}
      <button
        onClick={() => setWhatsappOpen(true)}
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2.5 border border-[#C6A048] bg-[#0B1F3A] px-4 py-3 text-sm font-medium text-white shadow-lg transition-transform hover:-translate-y-0.5 hover:bg-[#1A3B66]"
        aria-label="Open WhatsApp enquiry preview"
      >
        <MessageCircle className="h-4 w-4 text-[#E5C672]" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">Enquire on WhatsApp</span>
      </button>

      {/* Safe in-app preview modal instead of window.open */}
      {whatsappOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-end bg-[#0B1F3A]/40 p-4 sm:items-center sm:justify-center"
          role="dialog"
          aria-modal="true"
          aria-label="WhatsApp Enquiry Preview"
          onClick={() => setWhatsappOpen(false)}
        >
          <div
            className="w-full max-w-md border border-[#E4DFD4] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#1E3B63] bg-[#0B1F3A] px-5 py-4 text-white">
              <div>
                <p className="font-serif text-lg font-medium">WhatsApp Enquiry Desk</p>
                <p className="text-xs text-[#E5C672]">Demo Placeholder Contact</p>
              </div>
              <button
                onClick={() => setWhatsappOpen(false)}
                className="p-1 text-[#CBD5E1] hover:text-white"
                aria-label="Close WhatsApp dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-sm leading-relaxed text-[#42526B]">
                In the live school website, this button connects directly to the school’s verified WhatsApp Business number. For this demo, no external chat is opened.
              </p>

              <div className="mt-4 border border-[#E4DFD4] bg-[#FAF9F6] p-4">
                <p className="text-xs font-medium text-[#64748B]">
                  Configured Number (Placeholder)
                </p>
                <p className="mt-1 font-mono text-sm text-[#0B1F3A] tabular-nums">
                  {settings.whatsappPlaceholder}
                </p>
              </div>

              <div className="mt-4 border border-[#E4DFD4] bg-[#FAF9F6] p-4">
                <p className="text-xs font-medium text-[#64748B]">Pre-filled Enquiry Message</p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#172233]">{sampleMsg}</p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={handleCopy}
                  className="inline-flex flex-1 items-center justify-center gap-2 border border-[#0B1F3A] px-4 py-2.5 text-sm font-medium text-[#0B1F3A] hover:bg-[#F3F0E9] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#166534]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copy Message</span>
                    </>
                  )}
                </button>
                <button
                  onClick={() => {
                    setWhatsappOpen(false);
                    navigate('admissions');
                  }}
                  className="flex-1 bg-[#0B1F3A] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1A3B66] transition-colors"
                >
                  Open Enquiry Form
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
