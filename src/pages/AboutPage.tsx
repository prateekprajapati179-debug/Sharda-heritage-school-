import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { SCHOOL_IMAGES } from '../data/assets';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const AboutPage: React.FC = () => {
  const { navigate, settings, faculty } = useSchool();
  const leaders = faculty.filter((f) => f.isLeadership);

  const milestones = [
    {
      year: '1994',
      title: 'Foundation Year (Demo History)',
      text: 'Established with a modest founding cohort, a single academic block, and a clear dedication to foundational literacy and moral discipline.',
    },
    {
      year: '2003',
      title: 'Middle & Secondary Expansion',
      text: 'Commissioned dedicated science laboratories, the central reading library, and structured house mentoring systems.',
    },
    {
      year: '2012',
      title: 'Senior Secondary & Sports Pavilion',
      text: 'Opened Science, Commerce, and Humanities streams alongside the athletics oval, cricket pitch, and performing arts studios.',
    },
    {
      year: '2026',
      title: 'Modern Digital Campus Integration',
      text: 'Smart interactive classrooms paired with eco-conscious campus upkeep and transparent parent-school communication portals.',
    },
  ];

  const values = [
    {
      num: '01',
      title: 'Intellectual Honesty',
      desc: 'Asking clear questions, verifying evidence, and valuing steady effort over shortcuts.',
    },
    {
      num: '02',
      title: 'Respect & Inclusion',
      desc: 'Welcoming students of varied backgrounds into a calm, courteous, and empathetic school culture.',
    },
    {
      num: '03',
      title: 'Cultural Grounding',
      desc: 'Honouring Indian heritage, languages, and classical arts while embracing global scientific literacy.',
    },
    {
      num: '04',
      title: 'Service & Responsibility',
      desc: 'Encouraging environmental stewardship, community outreach, and personal accountability.',
    },
  ];

  return (
    <div className="animate-page-in">
      <PageHeader
        kicker="Our Institution · Est. 1994 (Demo)"
        breadcrumb="About Our School"
        title="About Our School"
        description={`A fictional demonstration profile showcasing how ${settings.schoolName} presents its founding story, educational philosophy, vision, and academic leadership.`}
        action={
          <button
            onClick={() => navigate('admissions')}
            className="inline-flex min-h-[44px] items-center gap-2 bg-[#C6A048] px-6 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#D9B65F] transition-colors whitespace-nowrap"
          >
            <span>Admissions Enquiry</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        }
      />

      {/* Vision & Mission */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="border-t border-[#C6A048] pt-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Institutional Vision
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A]">
                To shape principled, curious, and resilient citizens.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#42526B]">
                We envision a school where young learners acquire rigorous academic foundations alongside humility, emotional steadiness, and the courage to contribute thoughtfully to Indian society and an interconnected world.
              </p>
            </div>
            <div className="border-t border-[#0B1F3A] pt-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Institutional Mission
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A]">
                Teaching every child with clarity, patience, and purpose.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#42526B]">
                Through attentive mentorship, well-equipped laboratories, rich reading cultures, and balanced co-curricular programmes, our faculty nurture each student’s individual strengths without compromising human kindness.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Principal's Full Message */}
      <section className="border-y border-[#E4DFD4] bg-[#FAF9F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <div className="overflow-hidden border border-[#E4DFD4] bg-white">
                <SafeImage
                  src={SCHOOL_IMAGES.principalPortrait}
                  alt={settings.principalName}
                  objectPosition="top center"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <div className="mt-4">
                <p className="font-serif text-lg font-semibold text-[#0B1F3A]">
                  {settings.principalName}
                </p>
                <p className="text-xs text-[#526071]">{settings.principalTitle}</p>
              </div>
            </div>

            <div className="max-w-2xl lg:col-span-8">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                From the Principal’s Desk
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A]">
                Partnering with families to educate the whole child
              </h2>
              <div className="mt-6 space-y-5 text-base leading-[1.78] text-[#334155]">
                <p className="first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#0B1F3A]">
                  Welcome to {settings.schoolName}. Choosing a school is among the most thoughtful decisions a family makes, and we deeply honour the trust parents place in our classrooms, playgrounds, and mentoring spaces.
                </p>
                <p>
                  {settings.principalMessageExcerpt} We believe lasting excellence never emerges from frantic pressure or mechanical memorisation. Instead, it grows quietly inside calm classrooms where teachers listen carefully, reading is celebrated daily, and curiosity is welcomed across science, literature, mathematics, and the arts.
                </p>
                <p>
                  As students progress from our joyful Pre-Primary wing to the reflective responsibility of Senior Secondary, we encourage them to discover resilience on the sports field, grace on the cultural stage, and integrity in everyday conduct.
                </p>
                <p className="pt-2 text-sm text-[#526071]">
                  Note: This editorial message and profile represent fictional demonstration content designed to be replaced with your school Principal’s verified message upon onboarding.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* School History Timeline */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
              Illustrative Timeline
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
              Three decades of institutional evolution (demo)
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {milestones.map((m) => (
              <div key={m.year} className="border-t border-[#E4DFD4] pt-6">
                <p className="font-mono text-2xl font-medium text-[#8C6B21] tabular-nums">
                  {m.year}
                </p>
                <h3 className="mt-3 font-serif text-xl font-semibold text-[#0B1F3A]">
                  {m.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526071]">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values & Educational Philosophy */}
      <section className="border-y border-[#E4DFD4] bg-[#F3F0E9] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Educational Philosophy
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A]">
                Core values that guide daily school life
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#42526B]">
                Every morning assembly, laboratory rule, sports fixture, and library period reinforces four enduring habits of mind and character.
              </p>
              <div className="mt-8 overflow-hidden border border-[#E4DFD4]">
                <SafeImage
                  src={SCHOOL_IMAGES.library}
                  alt="Central school library"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7 lg:content-center">
              {values.map((v) => (
                <div key={v.num} className="border border-[#E4DFD4] bg-white p-7">
                  <p className="font-mono text-xs text-[#8C6B21] tabular-nums">{v.num}</p>
                  <h3 className="mt-3 font-serif text-xl font-semibold text-[#0B1F3A]">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526071]">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* School Leadership & Infrastructure Snapshot */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Academic Governance (Demo Profiles)
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
                School Leadership
              </h2>
            </div>
            <button
              onClick={() => navigate('faculty')}
              className="text-sm font-semibold text-[#0B1F3A] hover:text-[#8C6B21] transition-colors whitespace-nowrap"
            >
              Full Faculty Directory →
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {leaders.map((leader) => (
              <div
                key={leader.id}
                className="flex flex-col gap-6 border border-[#E4DFD4] bg-[#FAF9F6] p-7 sm:flex-row sm:items-center"
              >
                <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden border border-[#C6A048]/50 bg-[#0B1F3A] text-[#E5C672]">
                  {leader.photoUrl ? (
                    <SafeImage
                      src={leader.photoUrl}
                      alt={leader.name}
                      objectPosition="top center"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <span className="font-serif text-2xl font-semibold">
                      {leader.name
                        .split(' ')
                        .filter((p) => !p.endsWith('.'))
                        .slice(0, 2)
                        .map((p) => p[0])
                        .join('')}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-xs text-[#8C6B21]">{leader.designation}</p>
                  <h3 className="mt-1 font-serif text-xl font-semibold text-[#0B1F3A]">
                    {leader.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#526071]">{leader.qualification}</p>
                  <p className="mt-2 text-sm leading-relaxed text-[#42526B]">
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Infrastructure Callout */}
          <div className="mt-16 grid grid-cols-1 items-center gap-8 border-t border-[#E4DFD4] pt-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Campus Environment
              </p>
              <h3 className="mt-2 font-serif text-2xl font-semibold text-[#0B1F3A]">
                Purpose-built spaces spanning {settings.demoStats.campusAcres} (demo)
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#42526B]">
                Ventilated brick-and-stone corridors, dedicated science laboratories, a serene central library, full-sized sports fields, and monitored safety infrastructure create a calm daily environment for learners.
              </p>
              <button
                onClick={() => navigate('facilities')}
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] underline decoration-[#C6A048] underline-offset-4 hover:text-[#8C6B21]"
              >
                <span>Explore All Facilities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="lg:col-span-5">
              <SafeImage
                src={SCHOOL_IMAGES.campusHero}
                alt="School campus architecture"
                className="aspect-[16/10] w-full border border-[#E4DFD4] object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
