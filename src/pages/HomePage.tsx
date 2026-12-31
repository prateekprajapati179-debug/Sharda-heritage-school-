import React, { useState } from 'react';
import { ArrowRight, Calendar, MapPin, Phone } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { ACADEMIC_STAGES, FACILITIES_DATA, TESTIMONIALS_DEMO } from '../data/seedData';
import { SCHOOL_IMAGES } from '../data/assets';
import { formatDisplayDate } from '../services/schoolRepository';
import { SafeImage } from '../components/SafeImage';
import { LightboxModal } from '../components/LightboxModal';

export const HomePage: React.FC = () => {
  const { navigate, settings, notices, events, gallery } = useSchool();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const publishedNotices = notices.filter((n) => n.published).slice(0, 4);
  const publishedEvents = events.filter((e) => e.published).slice(0, 3);
  const previewGallery = gallery.filter((g) => g.imageUrl).slice(0, 4);
  const showcaseFacilities = FACILITIES_DATA.filter((f) => f.imageUrl).slice(0, 4);

  return (
    <div className="animate-page-in">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-[#0B1F3A] text-white">
        <div className="absolute inset-0">
          <SafeImage
            src={settings.heroImageUrl || SCHOOL_IMAGES.campusHero}
            alt={`${settings.schoolName} campus facade`}
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#071528]/90 via-[#0B1F3A]/65 to-[#0B1F3A]/30"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto flex min-h-[560px] max-w-7xl flex-col justify-center px-6 py-20 lg:min-h-[650px] lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.16em] text-[#E5C672]">
              Est. {settings.establishedYear} · {settings.affiliationLabel}
            </p>

            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]">
              {settings.schoolName}
            </h1>

            <p className="mt-4 font-serif text-xl italic text-[#F1E7CB] sm:text-2xl">
              “{settings.tagline}”
            </p>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E2E8F0]">
              An established co-educational institution dedicated to scholarly discipline, character formation, cultural grounding, and joyful curiosity from Nursery to Senior Secondary.
            </p>

            {settings.admissionBannerActive && (
              <p className="mt-6 inline-block border-y border-[#C6A048]/60 py-2 text-xs font-medium tracking-wide text-[#F5E3AF]">
                {settings.admissionBannerText}
              </p>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => navigate('admissions')}
                className="inline-flex min-h-[44px] items-center gap-2 bg-[#C6A048] px-7 py-3 text-sm font-semibold text-[#0B1F3A] transition-colors hover:bg-[#D9B65F] whitespace-nowrap shrink-0"
              >
                <span>Apply for Admission</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                onClick={() => navigate('about')}
                className="inline-flex min-h-[44px] items-center gap-2 border border-white/50 bg-[#0B1F3A]/40 px-7 py-3 text-sm font-medium text-white backdrop-blur-[2px] transition-colors hover:border-[#E5C672] hover:bg-[#0B1F3A]/70 whitespace-nowrap shrink-0"
              >
                <span>Explore Our School</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INSTITUTIONAL KEY FACTS STRIP (Demo Data) */}
      <section className="border-b border-[#E4DFD4] bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <div className="grid grid-cols-2 gap-y-6 divide-[#E4DFD4] sm:grid-cols-4 sm:divide-x">
            {[
              { value: settings.demoStats.students.toLocaleString('en-IN'), label: 'Enrolled Students (Demo)' },
              { value: `${settings.demoStats.teachers}+`, label: 'Qualified Faculty (Demo)' },
              { value: settings.demoStats.campusAcres, label: 'Green Campus Area (Demo)' },
              { value: settings.demoStats.boardPassRate, label: 'Senior Board Pass Rate (Demo)' },
            ].map((item, idx) => (
              <div
                key={item.label}
                className={`${idx === 0 ? 'sm:pr-6' : 'sm:px-6'} text-left sm:text-center`}
              >
                <p className="font-serif text-3xl font-semibold text-[#0B1F3A] tabular-nums lg:text-4xl">
                  {item.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[#526071]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. PRINCIPAL'S MESSAGE & ABOUT OUR INSTITUTION */}
      <section className="bg-[#FAF9F6] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <div className="relative h-full overflow-hidden border border-[#E4DFD4] bg-[#F3F0E9]">
                <SafeImage
                  src={SCHOOL_IMAGES.principalPortrait}
                  alt={settings.principalName}
                  objectPosition="top center"
                  className="aspect-[3/4] h-full w-full object-cover lg:aspect-auto"
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-xs text-[#526071]">
                <span className="font-medium text-[#0B1F3A]">{settings.principalName}</span>
                <span>{settings.principalTitle}</span>
              </div>
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Principal’s Welcome & Heritage
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#0B1F3A] sm:text-4xl">
                A community shaped by quiet rigour, integrity, and care
              </h2>
              <div className="mt-6 h-px w-16 bg-[#C6A048]" aria-hidden="true" />

              <blockquote className="mt-7 font-serif text-xl italic leading-relaxed text-[#172233] sm:text-2xl">
                “{settings.principalMessageExcerpt}”
              </blockquote>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#42526B]">
                Founded as a fictional benchmark institution for this school website presentation, {settings.schoolName} brings together classical academic depth and contemporary inquiry. From sunlit primary classrooms to senior research laboratories, every wing encourages students to read deeply, think independently, and serve their communities responsibly.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E4DFD4] pt-7 sm:grid-cols-3">
                <div>
                  <p className="font-serif text-lg font-semibold text-[#0B1F3A]">Scholarship</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#526071]">
                    Conceptual clarity over rote memorisation across all stages.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-[#0B1F3A]">Character</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#526071]">
                    Daily assembly values, empathy, discipline, and mutual respect.
                  </p>
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold text-[#0B1F3A]">Balance</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#526071]">
                    Equal encouragement for athletics, music, theatre, and debate.
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => navigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] underline decoration-[#C6A048] decoration-2 underline-offset-8 hover:text-[#8C6B21] transition-colors"
                >
                  <span>Read Full Message & School History</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ACADEMIC PROGRAMMES (Clean Editorial Ledger) */}
      <section className="border-y border-[#E4DFD4] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Academic Architecture
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
                Five progressive wings of learning
              </h2>
            </div>
            <button
              onClick={() => navigate('academics')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6B21] transition-colors whitespace-nowrap shrink-0"
            >
              <span>View Full Curriculum & Calendar</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 divide-y divide-[#E4DFD4] border-y border-[#E4DFD4]">
            {ACADEMIC_STAGES.map((stage) => (
              <div
                key={stage.id}
                className="grid grid-cols-1 gap-4 py-7 transition-colors hover:bg-[#FAF9F6] md:grid-cols-12 md:items-center md:px-4"
              >
                <div className="md:col-span-1">
                  <span className="font-mono text-sm text-[#8C6B21] tabular-nums">
                    {stage.index}.
                  </span>
                </div>
                <div className="md:col-span-3">
                  <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                    {stage.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#526071]">
                    {stage.grades} · {stage.ageRange}
                  </p>
                </div>
                <p className="text-sm leading-relaxed text-[#42526B] md:col-span-6">
                  {stage.summary}
                </p>
                <div className="md:col-span-2 md:text-right">
                  <button
                    onClick={() => navigate('academics')}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1F3A] hover:text-[#8C6B21] transition-colors"
                  >
                    <span>Explore Wing</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. SCHOOL FACILITIES & WHY CHOOSE US */}
      <section className="bg-[#FAF9F6] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Campus Infrastructure
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
                Spaces designed for deep focus and discovery
              </h2>
            </div>
            <button
              onClick={() => navigate('facilities')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6B21] transition-colors whitespace-nowrap shrink-0"
            >
              <span>All 9 Facilities</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {showcaseFacilities.map((facility) => (
              <article
                key={facility.id}
                className="group flex flex-col border border-[#E4DFD4] bg-white transition-shadow hover:shadow-md"
              >
                <div className="overflow-hidden bg-[#F3F0E9]">
                  <SafeImage
                    src={facility.imageUrl}
                    alt={facility.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-xs text-[#8C6B21]">{facility.accentLabel}</p>
                  <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A]">
                    {facility.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#526071]">
                    {facility.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>

          {/* Why Choose Our School */}
          <div className="mt-20 border-t border-[#E4DFD4] pt-16">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Why Families Choose Us
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                Consistent standards across academics, safety, and mentorship
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  num: '01',
                  title: 'Personal Faculty Attention',
                  body: 'Structured section sizes allowing teachers to observe learning progress and guide every child thoughtfully.',
                },
                {
                  num: '02',
                  title: 'Inquiry-Led Labs & Library',
                  body: 'Scheduled weekly library periods, science practicals, and hands-on mathematics workshops from middle school.',
                },
                {
                  num: '03',
                  title: 'Transparent Communication',
                  body: 'Prompt academic circulars, parent-teacher reviews, and clear notice board publishing across every wing.',
                },
                {
                  num: '04',
                  title: 'Safe, Values-First Campus',
                  body: 'Gated campus entry, monitored transport coordination, staffed infirmary, and inclusive house mentoring.',
                },
              ].map((reason) => (
                <div key={reason.num} className="border-t border-[#C6A048] pt-5">
                  <span className="font-mono text-xs text-[#8C6B21] tabular-nums">
                    {reason.num}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-semibold text-[#0B1F3A]">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526071]">
                    {reason.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. LATEST ANNOUNCEMENTS & UPCOMING EVENTS */}
      <section className="border-y border-[#E4DFD4] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Notices */}
            <div className="lg:col-span-7">
              <div className="flex items-end justify-between border-b border-[#0B1F3A] pb-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                    Official Circulars (Demo)
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                    Latest Announcements
                  </h2>
                </div>
                <button
                  onClick={() => navigate('notices')}
                  className="text-xs font-semibold text-[#0B1F3A] hover:text-[#8C6B21] transition-colors whitespace-nowrap shrink-0"
                >
                  View Notice Board →
                </button>
              </div>

              <div className="divide-y divide-[#E4DFD4]">
                {publishedNotices.map((notice) => (
                  <button
                    key={notice.id}
                    onClick={() => navigate('notices')}
                    className="block w-full py-5 text-left transition-colors hover:bg-[#FAF9F6] sm:px-3"
                  >
                    <p className="text-xs text-[#526071] tabular-nums">
                      <span>{notice.category}</span>
                      <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
                      <span>{formatDisplayDate(notice.date)}</span>
                      {notice.important && (
                        <>
                          <span className="mx-2 text-[#CBD5E1]" aria-hidden="true">·</span>
                          <span className="font-medium text-[#8C6B21]">Important</span>
                        </>
                      )}
                    </p>
                    <h3 className="mt-1.5 font-serif text-lg font-medium leading-snug text-[#0B1F3A]">
                      {notice.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm text-[#526071]">
                      {notice.summary}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Upcoming Events */}
            <div className="lg:col-span-5">
              <div className="flex items-end justify-between border-b border-[#0B1F3A] pb-4">
                <div>
                  <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                    Campus Calendar (Demo)
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#0B1F3A] sm:text-3xl">
                    Upcoming Events
                  </h2>
                </div>
              </div>

              <div className="divide-y divide-[#E4DFD4]">
                {publishedEvents.map((ev) => (
                  <div key={ev.id} className="flex gap-5 py-5">
                    <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center border border-[#E4DFD4] bg-[#FAF9F6] text-center">
                      <span className="font-mono text-xs font-medium text-[#8C6B21]">
                        {new Date(ev.date).toLocaleDateString('en-IN', { month: 'short' })}
                      </span>
                      <span className="font-serif text-2xl font-semibold leading-none text-[#0B1F3A] tabular-nums">
                        {new Date(ev.date).toLocaleDateString('en-IN', { day: '2-digit' })}
                      </span>
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#8C6B21]">{ev.category}</p>
                      <h3 className="mt-1 font-serif text-lg font-medium leading-snug text-[#0B1F3A]">
                        {ev.title}
                      </h3>
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#526071]">
                        <Calendar className="h-3.5 w-3.5 text-[#C6A048]" aria-hidden="true" />
                        <span>{ev.time}</span>
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-[#526071]">
                        <MapPin className="h-3.5 w-3.5 text-[#C6A048]" aria-hidden="true" />
                        <span className="truncate">{ev.venue}</span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. SCHOOL ACHIEVEMENTS (Navy Editorial Band — Clearly Labelled Demo) */}
      <section className="bg-[#0B1F3A] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#E5C672]">
              Illustrative Demo Benchmarks
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-white sm:text-4xl">
              Recognised for steady academic and co-curricular excellence
            </h2>
            <p className="mt-3 text-sm text-[#CBD5E1]">
              The achievements below are illustrative fictional figures demonstrating how your school’s verified awards and board honours will be presented.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#1E3B63] pt-10 md:grid-cols-3">
            {[
              {
                year: 'Demo · 2025–26',
                title: 'Senior Secondary Distinctions',
                detail:
                  'Placeholder showcase highlighting student board honours, merit certificates, and subject-topper records.',
              },
              {
                year: 'Demo · Athletics',
                title: 'Inter-School Sports Honours',
                detail:
                  'Placeholder showcase for district athletics medals, cricket tournaments, basketball championships, and yoga laurels.',
              },
              {
                year: 'Demo · Co-Curricular',
                title: 'Debate, Science & Cultural Awards',
                detail:
                  'Placeholder showcase for Olympiad qualifiers, robotics exhibitions, classical music, and inter-school debates.',
              },
            ].map((ach) => (
              <div key={ach.title}>
                <p className="font-mono text-xs text-[#E5C672]">{ach.year}</p>
                <h3 className="mt-2 font-serif text-xl font-medium text-white">
                  {ach.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">{ach.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. PHOTO GALLERY PREVIEW */}
      <section className="bg-[#FAF9F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Visual Archive
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
                Life on campus
              </h2>
            </div>
            <button
              onClick={() => navigate('gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6B21] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Open Full Photo Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {previewGallery.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setLightboxIdx(idx)}
                className="group relative overflow-hidden border border-[#E4DFD4] bg-white text-left"
              >
                <SafeImage
                  src={item.imageUrl}
                  alt={item.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="p-4">
                  <p className="text-xs text-[#8C6B21]">{item.category}</p>
                  <p className="mt-1 font-serif text-base font-medium text-[#0B1F3A]">
                    {item.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 9. PARENT TESTIMONIALS (Clearly Labelled Demo Content) */}
      <section className="border-t border-[#E4DFD4] bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
              Fictional Demo Testimonials
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A] sm:text-4xl">
              Perspectives from our parent community
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-3">
            {TESTIMONIALS_DEMO.map((t) => (
              <figure
                key={t.id}
                className="flex flex-col border-t border-[#E4DFD4] pt-6"
              >
                <blockquote className="flex-1 font-serif text-lg italic leading-relaxed text-[#172233]">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-6 border-t border-[#F0ECE2] pt-4">
                  <p className="text-sm font-semibold text-[#0B1F3A]">{t.parentName}</p>
                  <p className="mt-0.5 text-xs text-[#526071]">
                    {t.relation} · {t.outcome}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 10. ADMISSIONS CTA & CONTACT SNAPSHOT */}
      <section className="border-t border-[#E4DFD4] bg-[#F3F0E9] py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
              Admissions Desk · Session {settings.admissionSession}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
              Begin your child’s admission enquiry
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#42526B]">
              Submit an enquiry online to schedule an interaction and guided campus tour. You can also test how enquiries appear inside the live Demo Admin Dashboard.
            </p>
            <div className="mt-5 flex flex-wrap gap-6 text-xs text-[#172233]">
              <span className="inline-flex items-center gap-1.5 tabular-nums">
                <Phone className="h-3.5 w-3.5 text-[#8C6B21]" aria-hidden="true" />
                {settings.phoneAdmissions}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#8C6B21]" aria-hidden="true" />
                {settings.cityStatePin}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              onClick={() => navigate('admissions')}
              className="min-h-[44px] bg-[#0B1F3A] px-7 py-3 text-sm font-medium text-white hover:bg-[#1A3B66] transition-colors whitespace-nowrap"
            >
              Apply for Admission
            </button>
            <button
              onClick={() => navigate('contact')}
              className="min-h-[44px] border border-[#0B1F3A] bg-white px-7 py-3 text-sm font-medium text-[#0B1F3A] hover:bg-[#FAF9F6] transition-colors whitespace-nowrap"
            >
              Contact Office
            </button>
          </div>
        </div>
      </section>

      <LightboxModal
        items={previewGallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
