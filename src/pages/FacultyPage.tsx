import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';

export const FacultyPage: React.FC = () => {
  const { faculty } = useSchool();
  const [query, setQuery] = useState('');
  const [dept, setDept] = useState('All');

  const departments = useMemo(() => {
    const set = new Set(faculty.map((f) => f.department));
    return ['All', ...Array.from(set)];
  }, [faculty]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faculty.filter((f) => {
      const matchDept = dept === 'All' || f.department === dept;
      const matchQ =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.designation.toLowerCase().includes(q) ||
        f.subject.toLowerCase().includes(q) ||
        f.department.toLowerCase().includes(q);
      return matchDept && matchQ;
    });
  }, [faculty, query, dept]);

  const getInitials = (name: string) =>
    name
      .split(' ')
      .filter((p) => !p.endsWith('.'))
      .slice(0, 2)
      .map((p) => p[0])
      .join('')
      .toUpperCase();

  return (
    <div className="animate-page-in">
      <PageHeader
        kicker="Academic Community · Fictional Demo Profiles"
        breadcrumb="Faculty & Staff"
        title="Faculty & Staff Directory"
        description="Meet our illustrative teaching faculty and academic leaders. Every profile below is fictional demonstration data that can be edited or expanded via the Admin Dashboard."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Controls */}
          <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1 border border-[#E4DFD4] bg-[#FAF9F6] p-1">
              {departments.map((d) => (
                <button
                  key={d}
                  onClick={() => setDept(d)}
                  className={`px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    dept === d
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#42526B] hover:bg-white hover:text-[#0B1F3A]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search name or subject..."
                className="w-full border border-[#CBD5E1] bg-white py-2.5 pl-10 pr-4 text-sm text-[#172233] placeholder:text-[#94A3B8]"
              />
            </div>
          </div>

          <p className="mb-6 text-xs text-[#526071] tabular-nums">
            Showing {filtered.length} fictional demo profile{filtered.length === 1 ? '' : 's'}
          </p>

          {filtered.length === 0 ? (
            <div className="border border-[#E4DFD4] bg-[#FAF9F6] px-6 py-16 text-center">
              <p className="font-serif text-xl text-[#0B1F3A]">No matching faculty profiles</p>
              <p className="mt-2 text-sm text-[#526071]">
                Clear your search or select a different department filter.
              </p>
              <button
                onClick={() => {
                  setQuery('');
                  setDept('All');
                }}
                className="mt-5 border border-[#0B1F3A] px-5 py-2 text-xs font-medium text-[#0B1F3A] hover:bg-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((member) => (
                <article
                  key={member.id}
                  className="flex flex-col border border-[#E4DFD4] bg-[#FAF9F6] p-6 transition-shadow hover:shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden border border-[#C6A048]/60 bg-[#0B1F3A] text-[#E5C672]">
                      {member.photoUrl ? (
                        <SafeImage
                          src={member.photoUrl}
                          alt={member.name}
                          objectPosition="top center"
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="font-serif text-2xl font-semibold">
                          {getInitials(member.name)}
                        </span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-[#8C6B21]">{member.department}</p>
                      <h2 className="mt-1 font-serif text-xl font-semibold leading-snug text-[#0B1F3A]">
                        {member.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-medium text-[#42526B]">
                        {member.designation}
                      </p>
                    </div>
                  </div>

                  <dl className="mt-5 space-y-1.5 border-y border-[#E4DFD4] py-3.5 text-xs">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#64748B]">Subject</dt>
                      <dd className="font-medium text-[#0B1F3A] text-right">{member.subject}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#64748B]">Qualification</dt>
                      <dd className="text-[#334155] text-right">{member.qualification}</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[#64748B]">Experience</dt>
                      <dd className="font-mono text-[#334155] tabular-nums">
                        {member.experienceYears} Years (Demo)
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-4 flex-1 text-sm leading-relaxed text-[#526071]">
                    {member.bio}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
