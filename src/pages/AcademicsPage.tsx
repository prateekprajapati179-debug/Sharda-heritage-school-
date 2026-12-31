import React, { useState } from 'react';
import { ArrowRight, BookOpen, Calendar, Check } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { ACADEMIC_CALENDAR_DEMO, ACADEMIC_STAGES } from '../data/seedData';
import { PageHeader } from '../components/PageHeader';

export const AcademicsPage: React.FC = () => {
  const { navigate, settings } = useSchool();
  const [selectedStageId, setSelectedStageId] = useState(ACADEMIC_STAGES[0].id);

  const stage =
    ACADEMIC_STAGES.find((s) => s.id === selectedStageId) || ACADEMIC_STAGES[0];

  const coCurricular = [
    {
      title: 'Literary & Debate Society',
      detail: 'Hindi and English elocution, parliamentary debate, creative writing, and the annual school chronicle.',
    },
    {
      title: 'Performing Arts & Music',
      detail: 'Indian classical vocal and instrumental training, western choir basics, theatre workshops, and folk dance.',
    },
    {
      title: 'Visual Arts & Craft Atelier',
      detail: 'Drawing, watercolour, printmaking, clay sculpture, and heritage architectural sketching.',
    },
    {
      title: 'Science, Robotics & Eco Clubs',
      detail: 'Model making, Olympiad preparation, campus gardening, composting, and energy conservation drives.',
    },
    {
      title: 'Athletics & Team Sports',
      detail: 'Cricket, football, basketball, badminton, track and field, chess, and morning yoga routines.',
    },
    {
      title: 'Community Service & Houses',
      detail: 'Four school houses fostering peer leadership, charity book drives, and civic responsibility.',
    },
  ];

  return (
    <div className="animate-page-in">
      <PageHeader
        kicker={`Curriculum Overview · ${settings.affiliationLabel}`}
        breadcrumb="Academics"
        title="Academics & Learning Wings"
        description="Structured educational pathways from joyful Pre-Primary foundations through university-preparatory Senior Secondary streams. All subjects and schedules are fully customizable."
        action={
          <button
            onClick={() => navigate('admissions')}
            className="inline-flex min-h-[44px] items-center gap-2 bg-[#C6A048] px-6 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#D9B65F] transition-colors whitespace-nowrap"
          >
            <span>Check Admission Eligibility</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        }
      />

      {/* Interactive Stage Explorer */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap gap-1 border border-[#E4DFD4] bg-[#FAF9F6] p-1">
            {ACADEMIC_STAGES.map((s) => {
              const active = s.id === stage.id;
              return (
                <button
                  key={s.id}
                  onClick={() => setSelectedStageId(s.id)}
                  className={`flex-1 min-w-[140px] px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#42526B] hover:bg-white hover:text-[#0B1F3A]'
                  }`}
                >
                  {s.index}. {s.name}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-12 border border-[#E4DFD4] bg-[#FAF9F6] p-8 lg:grid-cols-12 lg:p-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Wing {stage.index} · {stage.grades} · Age {stage.ageRange}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#0B1F3A]">
                {stage.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#334155]">
                {stage.summary}
              </p>

              <h3 className="mt-8 font-serif text-lg font-semibold text-[#0B1F3A]">
                Key Learning Priorities
              </h3>
              <ul className="mt-4 space-y-3">
                {stage.focusAreas.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-[#334155]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#8C6B21]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 border-t border-[#E4DFD4] pt-6">
                <p className="text-xs font-semibold tracking-[0.12em] text-[#8C6B21]">
                  Pedagogical Approach
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#42526B]">
                  {stage.approach}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="border border-[#E4DFD4] bg-white p-7">
                <div className="flex items-center gap-2 border-b border-[#E4DFD4] pb-4">
                  <BookOpen className="h-4 w-4 text-[#8C6B21]" aria-hidden="true" />
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A]">
                    Subjects Offered (Sample)
                  </h3>
                </div>
                <ul className="mt-4 divide-y divide-[#F0ECE2]">
                  {stage.subjects.map((sub, i) => (
                    <li
                      key={sub}
                      className="flex items-center justify-between py-2.5 text-sm text-[#172233]"
                    >
                      <span>{sub}</span>
                      <span className="font-mono text-xs text-[#64748B] tabular-nums">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 text-xs leading-relaxed text-[#64748B]">
                  Editable programme structure: Subject combinations and optional third languages can be updated to match the school’s official affiliation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Assessment & Examinations */}
      <section className="border-y border-[#E4DFD4] bg-[#F3F0E9] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
              Assessment Framework (Demo)
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
              Examination & Continuous Feedback Policy
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                label: 'Nursery – Class II',
                title: 'Observation & Portfolios',
                desc: 'Zero formal written exams. Progress is documented via teacher observations, oral readiness, art portfolios, and warm parent conversations.',
              },
              {
                label: 'Classes III – VIII',
                title: 'Periodic & Term Assessments',
                desc: 'Balanced weightage across periodic unit checks, notebooks, practical projects, oral tasks, Half-Yearly, and Final Term examinations.',
              },
              {
                label: 'Classes IX – XII',
                title: 'Board-Aligned Rigour',
                desc: 'Structured internal assessments, laboratory practical records, pre-board mock reviews, and individual academic feedback clinics.',
              },
            ].map((item) => (
              <div key={item.label} className="border border-[#E4DFD4] bg-white p-7">
                <p className="text-xs font-medium text-[#8C6B21]">{item.label}</p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#0B1F3A]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#526071]">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Calendar Table */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
                Session 2026–27 (Sample Dates)
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
                Academic Calendar Overview
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#526071]">
              <Calendar className="h-3.5 w-3.5 text-[#8C6B21]" aria-hidden="true" />
              All dates shown are editable demo entries
            </span>
          </div>

          <div className="mt-8 overflow-x-auto border border-[#E4DFD4]">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E4DFD4] bg-[#0B1F3A] text-xs font-medium text-[#E5C672]">
                  <th className="px-5 py-3.5">Academic Event / Milestone</th>
                  <th className="px-5 py-3.5">Tentative Dates (Demo)</th>
                  <th className="px-5 py-3.5">Applicable Wing</th>
                  <th className="px-5 py-3.5">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4DFD4]">
                {ACADEMIC_CALENDAR_DEMO.map((row) => (
                  <tr key={row.term} className="hover:bg-[#FAF9F6] transition-colors">
                    <td className="px-5 py-3.5 font-medium text-[#0B1F3A]">{row.term}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-[#42526B] tabular-nums">
                      {row.date}
                    </td>
                    <td className="px-5 py-3.5 text-[#526071]">{row.scope}</td>
                    <td className="px-5 py-3.5 text-xs text-[#8C6B21]">{row.type}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Co-Curricular Activities */}
      <section className="border-t border-[#E4DFD4] bg-[#FAF9F6] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#8C6B21]">
              Beyond the Textbook
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#0B1F3A]">
              Co-Curricular Societies & Clubs
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {coCurricular.map((c) => (
              <div key={c.title} className="border-t border-[#E4DFD4] pt-5">
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                  {c.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#526071]">{c.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
