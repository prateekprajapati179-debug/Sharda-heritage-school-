import React, { useMemo, useState } from 'react';
import { Calendar, Download, Eye, MapPin, Search, X } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { formatDisplayDate } from '../services/schoolRepository';
import { NoticeCategory, NoticeItem } from '../types/school';
import { PageHeader } from '../components/PageHeader';

const CATEGORIES: ('All' | NoticeCategory)[] = [
  'All',
  'Announcement',
  'Circular',
  'Examination',
  'Holiday',
  'Competition',
];

export const NoticesPage: React.FC = () => {
  const { notices, events, settings } = useSchool();
  const [category, setCategory] = useState<'All' | NoticeCategory>('All');
  const [query, setQuery] = useState('');
  const [activeNotice, setActiveNotice] = useState<NoticeItem | null>(null);

  const publishedNotices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return notices
      .filter((n) => n.published)
      .filter((n) => category === 'All' || n.category === category)
      .filter(
        (n) =>
          !q ||
          n.title.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q) ||
          n.refCode.toLowerCase().includes(q)
      );
  }, [notices, category, query]);

  const publishedEvents = useMemo(() => events.filter((e) => e.published), [events]);

  const handleDownload = (notice: NoticeItem) => {
    const content = [
      settings.schoolName.toUpperCase(),
      '(DEMO CIRCULAR — FICTIONAL SAMPLE DOCUMENT)',
      '======================================================',
      `Reference Code : ${notice.refCode}`,
      `Category       : ${notice.category}`,
      `Issue Date     : ${formatDisplayDate(notice.date)}`,
      `Issued By      : ${notice.issuedBy}`,
      '------------------------------------------------------',
      notice.title,
      '',
      notice.body,
      '',
      '------------------------------------------------------',
      'Note: Replace demo circulars with signed PDF documents',
      'from the school administration prior to live launch.',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = notice.fileName || `${notice.refCode.replace(/\//g, '-')}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="animate-page-in">
      <PageHeader
        kicker="Official Communication · Demo Circulars"
        breadcrumb="News & Notice Board"
        title="News & Notice Board"
        description="School circulars, examination schedules, holiday notices, competitions, and upcoming campus events. All items shown are sample DEMO records synced with the Admin Dashboard."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Filters */}
          <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1 border border-[#E4DFD4] bg-[#FAF9F6] p-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    category === cat
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#42526B] hover:bg-white hover:text-[#0B1F3A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search circulars or ref code..."
                className="w-full border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-4 text-sm text-[#172233] placeholder:text-[#94A3B8]"
              />
            </div>
          </div>

          {publishedNotices.length === 0 ? (
            <div className="border border-[#E4DFD4] bg-[#FAF9F6] px-6 py-16 text-center">
              <p className="font-serif text-xl text-[#0B1F3A]">No notices found</p>
              <p className="mt-2 text-sm text-[#526071]">
                Try switching categories or clearing your search text.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-[#E4DFD4] border-y border-[#E4DFD4]">
              {publishedNotices.map((notice) => (
                <article
                  key={notice.id}
                  className="grid grid-cols-1 gap-4 py-6 transition-colors hover:bg-[#FAF9F6] md:grid-cols-12 md:items-center md:px-4"
                >
                  <div className="md:col-span-2">
                    <p className="font-mono text-xs text-[#8C6B21] tabular-nums">
                      {formatDisplayDate(notice.date)}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#64748B]">
                      {notice.refCode}
                    </p>
                  </div>

                  <div className="md:col-span-7">
                    <p className="text-xs text-[#526071]">
                      <span>{notice.category}</span>
                      <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
                      <span>{notice.issuedBy}</span>
                      {notice.important && (
                        <>
                          <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
                          <span className="font-semibold text-[#8C6B21]">Priority</span>
                        </>
                      )}
                    </p>
                    <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#0B1F3A]">
                      {notice.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-[#526071]">
                      {notice.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 md:col-span-3 md:justify-end">
                    <button
                      onClick={() => setActiveNotice(notice)}
                      className="inline-flex items-center gap-1.5 border border-[#0B1F3A] px-3.5 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-[#0B1F3A] hover:text-white transition-colors whitespace-nowrap"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Read Notice</span>
                    </button>
                    <button
                      onClick={() => handleDownload(notice)}
                      className="inline-flex items-center gap-1.5 border border-[#E4DFD4] bg-white px-3.5 py-2 text-xs font-medium text-[#334155] hover:border-[#C6A048] hover:text-[#0B1F3A] transition-colors whitespace-nowrap"
                    >
                      <Download className="h-3.5 w-3.5 text-[#8C6B21]" aria-hidden="true" />
                      <span>Download</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="border-t border-[#E4DFD4] bg-[#FAF9F6] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
              Upcoming Schedule (Demo)
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
              School Events Calendar
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {publishedEvents.map((ev) => (
              <div
                key={ev.id}
                className="flex gap-5 border border-[#E4DFD4] bg-white p-6"
              >
                <div className="flex h-20 w-20 shrink-0 flex-col items-center justify-center border border-[#E4DFD4] bg-[#0B1F3A] text-white">
                  <span className="font-mono text-xs text-[#E5C672]">
                    {new Date(ev.date).toLocaleDateString('en-IN', { month: 'short' })}
                  </span>
                  <span className="font-serif text-3xl font-semibold leading-none tabular-nums">
                    {new Date(ev.date).toLocaleDateString('en-IN', { day: '2-digit' })}
                  </span>
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#8C6B21]">{ev.category}</p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B1F3A]">
                    {ev.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#526071]">{ev.description}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#42526B]">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#8C6B21]" aria-hidden="true" />
                      {ev.time}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#8C6B21]" aria-hidden="true" />
                      {ev.venue}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Notice Preview Modal */}
      {activeNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F3A]/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={activeNotice.title}
          onClick={() => setActiveNotice(null)}
        >
          <div
            className="w-full max-w-2xl border border-[#E4DFD4] bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between border-b border-[#E4DFD4] bg-[#0B1F3A] px-6 py-5 text-white">
              <div>
                <p className="font-mono text-xs text-[#E5C672]">
                  {activeNotice.refCode} · {activeNotice.category}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold leading-snug">
                  {activeNotice.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveNotice(null)}
                className="ml-4 p-1 text-[#CBD5E1] hover:text-white"
                aria-label="Close notice"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="max-h-[60vh] overflow-y-auto px-6 py-6">
              <div className="mb-5 flex flex-wrap gap-x-6 gap-y-2 border-b border-[#E4DFD4] pb-4 text-xs text-[#526071]">
                <span>Date: {formatDisplayDate(activeNotice.date)}</span>
                <span>Issued by: {activeNotice.issuedBy}</span>
                <span>Status: Demo Circular</span>
              </div>
              <div className="space-y-4 whitespace-pre-line text-sm leading-relaxed text-[#334155]">
                {activeNotice.body}
              </div>
            </div>

            <div className="flex flex-col gap-3 border-t border-[#E4DFD4] bg-[#FAF9F6] px-6 py-4 sm:flex-row sm:justify-end">
              <button
                onClick={() => handleDownload(activeNotice)}
                className="inline-flex items-center justify-center gap-2 bg-[#0B1F3A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1A3B66] transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download Circular (.txt)</span>
              </button>
              <button
                onClick={() => setActiveNotice(null)}
                className="border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F3F0E9]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
