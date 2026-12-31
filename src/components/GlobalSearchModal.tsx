import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { ACADEMIC_STAGES, FACILITIES_DATA } from '../data/seedData';
import { RouteId } from '../types/school';

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  section: string;
  route: RouteId;
}

export const GlobalSearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, navigate, notices, events, faculty, gallery } =
    useSchool();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [searchOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && searchOpen) setSearchOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  const index = useMemo<SearchEntry[]>(() => {
    const pages: SearchEntry[] = [
      { id: 'p-home', title: 'Homepage', subtitle: 'Overview, principal message & highlights', section: 'Pages', route: 'home' },
      { id: 'p-about', title: 'About Our School', subtitle: 'History, vision, mission & leadership', section: 'Pages', route: 'about' },
      { id: 'p-acad', title: 'Academics & Calendar', subtitle: 'Wings, subjects & exam schedules', section: 'Pages', route: 'academics' },
      { id: 'p-adm', title: 'Admissions Enquiry', subtitle: 'Procedure, eligibility, checklist & form', section: 'Pages', route: 'admissions' },
      { id: 'p-facil', title: 'Campus Facilities', subtitle: 'Smart classrooms, labs, library & sports', section: 'Pages', route: 'facilities' },
      { id: 'p-fac', title: 'Faculty & Staff Directory', subtitle: 'Department heads and teachers', section: 'Pages', route: 'faculty' },
      { id: 'p-not', title: 'News & Notice Board', subtitle: 'Circulars, holidays & competitions', section: 'Pages', route: 'notices' },
      { id: 'p-gal', title: 'Photo Gallery', subtitle: 'Campus, events & celebration albums', section: 'Pages', route: 'gallery' },
      { id: 'p-con', title: 'Contact Office', subtitle: 'Address placeholders, hours & inquiry form', section: 'Pages', route: 'contact' },
      { id: 'p-adm-dash', title: 'Admin Dashboard (Demo)', subtitle: 'Manage enquiries, notices, events & settings', section: 'Admin', route: 'admin' },
    ];

    const stages: SearchEntry[] = ACADEMIC_STAGES.map((s) => ({
      id: `st-${s.id}`,
      title: `${s.name} (${s.grades})`,
      subtitle: s.summary,
      section: 'Academics',
      route: 'academics',
    }));

    const facilities: SearchEntry[] = FACILITIES_DATA.map((f) => ({
      id: `fl-${f.id}`,
      title: f.title,
      subtitle: f.summary,
      section: 'Facilities',
      route: 'facilities',
    }));

    const pubNotices: SearchEntry[] = notices
      .filter((n) => n.published)
      .map((n) => ({
        id: `nt-${n.id}`,
        title: n.title,
        subtitle: `${n.category} · ${n.summary}`,
        section: 'Notices',
        route: 'notices',
      }));

    const pubEvents: SearchEntry[] = events
      .filter((e) => e.published)
      .map((e) => ({
        id: `ev-${e.id}`,
        title: e.title,
        subtitle: `${e.date} · ${e.venue}`,
        section: 'Events',
        route: 'notices',
      }));

    const teachers: SearchEntry[] = faculty.map((m) => ({
      id: `tc-${m.id}`,
      title: m.name,
      subtitle: `${m.designation} · ${m.subject}`,
      section: 'Faculty',
      route: 'faculty',
    }));

    const photos: SearchEntry[] = gallery.map((g) => ({
      id: `gl-${g.id}`,
      title: g.title,
      subtitle: `${g.category} · ${g.caption}`,
      section: 'Gallery',
      route: 'gallery',
    }));

    return [
      ...pages,
      ...stages,
      ...facilities,
      ...pubNotices,
      ...pubEvents,
      ...teachers,
      ...photos,
    ];
  }, [notices, events, faculty, gallery]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 8);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.section.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [index, query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0B1F3A]/60 px-4 pt-16 backdrop-blur-[2px] sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Global website search"
      onClick={() => setSearchOpen(false)}
    >
      <div
        className="w-full max-w-2xl border border-[#E4DFD4] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-[#E4DFD4] px-5 py-4">
          <Search className="h-5 w-5 text-[#8C6B21] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pages, admissions, notices, faculty, or facilities..."
            className="w-full bg-transparent text-sm text-[#172233] placeholder:text-[#64748B] focus:outline-none"
          />
          <button
            onClick={() => setSearchOpen(false)}
            className="p-1 text-[#64748B] hover:text-[#0B1F3A]"
            aria-label="Close search"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[#F0ECE2]">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="font-serif text-lg text-[#0B1F3A]">No matching records</p>
              <p className="mt-1 text-sm text-[#64748B]">
                Try searching for "Admissions", "Library", "Science", "Examination", or a teacher name.
              </p>
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  navigate(item.route);
                  setSearchOpen(false);
                }}
                className="flex w-full items-center justify-between gap-4 px-5 py-3.5 text-left transition-colors hover:bg-[#FAF9F6]"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#0B1F3A]">
                    {item.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-[#64748B]">
                    {item.section} · {item.subtitle}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#C6A048]" aria-hidden="true" />
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#E4DFD4] bg-[#FAF9F6] px-5 py-2.5 text-xs text-[#64748B]">
          <span>Press Esc to close · Ctrl/Cmd + K anytime</span>
          <span className="tabular-nums">{results.length} shown</span>
        </div>
      </div>
    </div>
  );
};
