import React, { useMemo, useState } from 'react';
import {
  Bus,
  Check,
  Laptop,
  Music,
  ShieldCheck,
} from 'lucide-react';
import { FACILITIES_DATA } from '../data/seedData';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { useSchool } from '../context/SchoolContext';

const CATEGORIES = ['All', 'Academic', 'Technology', 'Athletics', 'Arts', 'Operations', 'Campus'];

function facilityIcon(id: string) {
  if (id === 'fac-computer') return Laptop;
  if (id === 'fac-transport') return Bus;
  if (id === 'fac-activity') return Music;
  return ShieldCheck;
}

export const FacilitiesPage: React.FC = () => {
  const { navigate } = useSchool();
  const [filter, setFilter] = useState('All');

  const filtered = useMemo(() => {
    if (filter === 'All') return FACILITIES_DATA;
    return FACILITIES_DATA.filter((f) => f.category === filter);
  }, [filter]);

  return (
    <div className="animate-page-in">
      <PageHeader
        kicker="Campus Infrastructure · 9 Core Pillars"
        breadcrumb="Facilities"
        title="Campus Facilities"
        description="Thoughtfully planned academic wings, laboratories, reading halls, athletic fields, transport systems, and safety protocols supporting holistic learning."
        action={
          <button
            onClick={() => navigate('admissions')}
            className="min-h-[44px] bg-[#C6A048] px-6 py-2.5 text-sm font-semibold text-[#0B1F3A] hover:bg-[#D9B65F] transition-colors whitespace-nowrap"
          >
            Schedule Campus Tour
          </button>
        }
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Interactive Category Filter */}
          <div className="mb-12 flex flex-wrap gap-1 border border-[#E4DFD4] bg-[#FAF9F6] p-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  filter === cat
                    ? 'bg-[#0B1F3A] text-white'
                    : 'text-[#42526B] hover:bg-white hover:text-[#0B1F3A]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => {
              const Icon = facilityIcon(item.id);
              return (
                <article
                  key={item.id}
                  className="flex flex-col border border-[#E4DFD4] bg-[#FAF9F6]"
                >
                  {item.imageUrl ? (
                    <div className="overflow-hidden border-b border-[#E4DFD4]">
                      <SafeImage
                        src={item.imageUrl}
                        alt={item.title}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col justify-between border-b border-[#E4DFD4] bg-[#0B1F3A] p-7 text-white">
                      <div className="flex h-12 w-12 items-center justify-center border border-[#C6A048]/60 text-[#E5C672]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </div>
                      <div>
                        <p className="text-xs font-medium text-[#E5C672]">
                          {item.accentLabel}
                        </p>
                        <p className="mt-1 font-serif text-2xl font-medium text-white">
                          {item.title}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs text-[#8C6B21]">
                      {item.category} · {item.accentLabel}
                    </p>
                    <h2 className="mt-2 font-serif text-2xl font-semibold text-[#0B1F3A]">
                      {item.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#42526B]">
                      {item.summary}
                    </p>
                    <ul className="mt-5 space-y-2 border-t border-[#E4DFD4] pt-4">
                      {item.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2.5 text-xs text-[#334155]">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8C6B21]" aria-hidden="true" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
