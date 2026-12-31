import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { useEcosystem } from '../context/EcosystemContext';
import { useAccessibility } from '../context/AccessibilityContext';
import { RouteId } from '../types/school';
import { SchoolCrest } from './SchoolCrest';

const CAMPUS_ITEMS: { id: RouteId; label: string; desc: string }[] = [
  { id: 'facilities', label: 'Facilities', desc: 'Labs, library, classrooms & campus' },
  { id: 'faculty', label: 'Faculty & Staff', desc: 'Academic leadership & departments' },
  { id: 'gallery', label: 'Photo Gallery', desc: 'Campus moments & visual archive' },
];

export const Header: React.FC = () => {
  const { route, navigate, settings, setSearchOpen } = useSchool();
  const { setAssistantOpen } = useEcosystem();
  const { setA11yOpen, t } = useAccessibility();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [campusOpen, setCampusOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCampusOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleNav = (id: RouteId) => {
    navigate(id);
    setMobileOpen(false);
    setCampusOpen(false);
  };

  const isCampusActive =
    route === 'facilities' || route === 'faculty' || route === 'gallery';

  const navLinkCls = (active: boolean) =>
    `relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
      active
        ? 'text-[#0B1F3A] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1.5px] after:bg-[#C6A048]'
        : 'text-[#42526B] hover:text-[#0B1F3A]'
    }`;

  return (
    <>
      {/* Non-sticky slim utility ribbon so mobile sticky height remains strictly minimal */}
      <div className="bg-[#0B1F3A] text-[#E2E8F0]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-xs lg:px-8">
          <div className="truncate">
            <span className="font-medium text-[#E5C672]">
              Demo Preview
            </span>
            <span className="mx-2 text-[#64748B]" aria-hidden="true">·</span>
            <span className="text-[#CBD5E1]">
              {settings.admissionBannerActive
                ? settings.admissionBannerText
                : settings.affiliationLabel}
            </span>
          </div>
          <div className="hidden items-center gap-4 shrink-0 sm:flex">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex items-center gap-1.5 text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap shrink-0"
              aria-label="Search school website"
            >
              <Search className="h-3.5 w-3.5" />
              <span>{t('util.search', 'Search')}</span>
            </button>
            <span className="text-[#334E68]" aria-hidden="true">|</span>
            <button
              onClick={() => setA11yOpen(true)}
              className="text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t('util.a11y', 'Accessibility')}
            </button>
            <span className="text-[#334E68]" aria-hidden="true">|</span>
            <button
              onClick={() => setAssistantOpen(true)}
              className="text-[#CBD5E1] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t('util.assistant', 'Assistant')}
            </button>
            <span className="text-[#334E68]" aria-hidden="true">|</span>
            <button
              onClick={() => handleNav('admin')}
              className="text-[#E5C672] hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t('util.portals', 'Portals')}
            </button>
          </div>
        </div>
      </div>

      {/* Sticky 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-[#E4DFD4] bg-[#FFFFFF]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 lg:h-[72px] lg:px-8">
          {/* Zone 1: Brand mark & single-line wordmark */}
          <button
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 text-left shrink-0"
            aria-label={`${settings.schoolName} home`}
          >
            <SchoolCrest
              initials={settings.shortInitials}
              logoUrl={settings.logoUrl}
              size="sm"
            />
            <span className="font-serif text-lg font-semibold tracking-tight text-[#0B1F3A] whitespace-nowrap shrink-0 lg:text-xl">
              {settings.schoolName}
            </span>
          </button>

          {/* Zone 2: 5 concise single-line links */}
          <nav
            className="hidden items-center gap-7 lg:flex"
            aria-label="Primary navigation"
          >
            <button
              onClick={() => handleNav('about')}
              className={navLinkCls(route === 'about')}
            >
              {t('nav.about', 'About')}
            </button>
            <button
              onClick={() => handleNav('academics')}
              className={navLinkCls(route === 'academics')}
            >
              {t('nav.academics', 'Academics')}
            </button>

            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setCampusOpen((v) => !v)}
                className={`${navLinkCls(isCampusActive)} inline-flex items-center gap-1`}
                aria-expanded={campusOpen}
                aria-haspopup="menu"
              >
                <span>{t('nav.campus', 'Campus')}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    campusOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {campusOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-3 w-64 border border-[#E4DFD4] bg-white py-2 shadow-lg"
                >
                  {CAMPUS_ITEMS.map((item) => (
                    <button
                      key={item.id}
                      role="menuitem"
                      onClick={() => handleNav(item.id)}
                      className={`block w-full px-4 py-2.5 text-left transition-colors hover:bg-[#FAF9F6] ${
                        route === item.id ? 'bg-[#FAF9F6]' : ''
                      }`}
                    >
                      <span
                        className={`block text-sm font-medium ${
                          route === item.id ? 'text-[#8C6B21]' : 'text-[#0B1F3A]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-[#64748B]">
                        {item.desc}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => handleNav('notices')}
              className={navLinkCls(route === 'notices')}
            >
              {t('nav.notices', 'Notices')}
            </button>
            <button
              onClick={() => handleNav('contact')}
              className={navLinkCls(route === 'contact')}
            >
              {t('nav.contact', 'Contact')}
            </button>
          </nav>

          {/* Zone 3: Primary CTA (+ mobile menu button) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              className="flex h-10 w-10 items-center justify-center text-[#0B1F3A] hover:bg-[#F3F0E9] transition-colors sm:hidden"
              aria-label="Open search"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              onClick={() => handleNav('admissions')}
              className="hidden bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1A3B66] whitespace-nowrap shrink-0 sm:inline-flex"
            >
              {t('nav.apply', 'Apply Now')}
            </button>

            <button
              onClick={() => setMobileOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center border border-[#E4DFD4] text-[#0B1F3A] hover:bg-[#F3F0E9] transition-colors lg:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#E4DFD4] bg-white lg:hidden">
            <nav className="mx-auto max-w-7xl px-6 py-4" aria-label="Mobile navigation">
              <div className="grid grid-cols-1 divide-y divide-[#F0ECE2]">
                {(
                  [
                    ['home', 'Home'],
                    ['about', 'About Our School'],
                    ['academics', 'Academics'],
                    ['admissions', 'Admissions'],
                    ['facilities', 'Facilities'],
                    ['faculty', 'Faculty & Staff'],
                    ['notices', 'News & Notice Board'],
                    ['gallery', 'Photo Gallery'],
                    ['contact', 'Contact Us'],
                    ['admin', 'Admin Portal (Demo)'],
                  ] as [RouteId, string][]
                ).map(([id, label]) => (
                  <button
                    key={id}
                    onClick={() => handleNav(id)}
                    className={`flex min-h-[44px] w-full items-center justify-between py-3 text-left text-sm font-medium transition-colors ${
                      route === id ? 'text-[#8C6B21]' : 'text-[#172233] hover:text-[#0B1F3A]'
                    }`}
                  >
                    <span>{label}</span>
                    {route === id && (
                      <span className="text-xs text-[#8C6B21]">Current</span>
                    )}
                  </button>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-[#E4DFD4] space-y-2.5">
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    setA11yOpen(true);
                  }}
                  className="w-full min-h-[44px] border border-[#0B1F3A] bg-white px-5 py-2.5 text-sm font-medium text-[#0B1F3A] hover:bg-[#FAF9F6] transition-colors"
                >
                  {t('util.a11y', 'Accessibility')} / भाषा
                </button>
                <button
                  onClick={() => handleNav('admissions')}
                  className="w-full min-h-[44px] bg-[#0B1F3A] px-5 py-3 text-sm font-medium text-white hover:bg-[#1A3B66] transition-colors"
                >
                  {t('nav.apply', 'Apply for Admission')}
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
};
