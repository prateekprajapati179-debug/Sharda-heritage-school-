import React from 'react';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { useEcosystem } from '../context/EcosystemContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { RouteId } from '../types/school';
import { SchoolCrest } from './SchoolCrest';

export const Footer: React.FC = () => {
  const { navigate, settings, setWhatsappOpen } = useSchool();
  const { setAssistantOpen } = useEcosystem();
  const { setA11yOpen, t } = useAccessibility();

  const quickLinks: { id: RouteId; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Our School' },
    { id: 'academics', label: 'Academics & Calendar' },
    { id: 'admissions', label: 'Admissions Enquiry' },
    { id: 'facilities', label: 'Campus Facilities' },
  ];

  const communityLinks: { id: RouteId; label: string }[] = [
    { id: 'faculty', label: 'Faculty & Staff' },
    { id: 'notices', label: 'News & Notice Board' },
    { id: 'gallery', label: 'Photo Gallery' },
    { id: 'contact', label: 'Contact & Directions' },
    { id: 'admin', label: 'Admin Dashboard (Demo)' },
  ];

  return (
    <footer className="border-t border-[#1E3B63] bg-[#0B1F3A] text-[#CBD5E1]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <button
              onClick={() => navigate('home')}
              className="flex items-center gap-3 text-left"
            >
              <SchoolCrest
                initials={settings.shortInitials}
                logoUrl={settings.logoUrl}
                size="md"
                inverted
              />
              <div>
                <p className="font-serif text-xl font-semibold text-white">
                  {settings.schoolName}
                </p>
                <p className="text-xs text-[#E5C672]">
                  Est. {settings.establishedYear} · Fictional Demo
                </p>
              </div>
            </button>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#CBD5E1]">
              {settings.tagline}. {settings.affiliationLabel}. All profiles, notices, and statistics displayed here are fictional sample data prepared for client presentation.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-[#E5C672]">
              <button
                onClick={() => setWhatsappOpen(true)}
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                WhatsApp Enquiry
              </button>
              <span aria-hidden="true" className="text-[#475569]">·</span>
              <button
                onClick={() => setAssistantOpen(true)}
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                School Assistant
              </button>
              <span aria-hidden="true" className="text-[#475569]">·</span>
              <button
                onClick={() => navigate('admin')}
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                Role Portals
              </button>
              <span aria-hidden="true" className="text-[#475569]">·</span>
              <button
                onClick={() => setA11yOpen(true)}
                className="underline underline-offset-4 hover:text-white transition-colors"
              >
                {t('util.a11y', 'Accessibility')}
              </button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#E5C672]">
              Institution
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => navigate(link.id)}
                    className="text-[#CBD5E1] hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#E5C672]">
              Campus & Portals
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {communityLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => navigate(link.id)}
                    className="text-[#CBD5E1] hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold tracking-[0.14em] text-[#E5C672]">
              Contact Office (Placeholders)
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A048]" aria-hidden="true" />
                <span>
                  {settings.address}, {settings.cityStatePin}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A048]" aria-hidden="true" />
                <span className="tabular-nums">{settings.phonePrimary}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A048]" aria-hidden="true" />
                <span className="break-all">{settings.emailGeneral}</span>
              </li>
              <li className="pt-1 text-xs text-[#94A3B8]">{settings.officeHours}</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Demo Disclosure */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#1E3B63] pt-8 text-xs text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-2 sm:items-center">
            <ShieldCheck className="h-4 w-4 shrink-0 text-[#C6A048]" aria-hidden="true" />
            <span>
              Demo Website Presentation — Customize name, logo, verified contact details, and connect a backend before official launch.
            </span>
          </div>
          <p className="whitespace-nowrap shrink-0">
            © {new Date().getFullYear()} {settings.schoolName}
          </p>
        </div>
      </div>
    </footer>
  );
};
