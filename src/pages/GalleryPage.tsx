import React, { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { GalleryCategory } from '../types/school';
import { formatDisplayDate } from '../services/schoolRepository';
import { PageHeader } from '../components/PageHeader';
import { SafeImage } from '../components/SafeImage';
import { LightboxModal } from '../components/LightboxModal';

const CATEGORIES: ('All' | GalleryCategory)[] = [
  'All',
  'Campus',
  'Classrooms',
  'Annual Functions',
  'Sports',
  'Cultural',
  'Educational',
  'Celebrations',
];

export const GalleryPage: React.FC = () => {
  const { gallery } = useSchool();
  const [category, setCategory] = useState<'All' | GalleryCategory>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (category === 'All') return gallery;
    return gallery.filter((g) => g.category === category);
  }, [gallery, category]);

  return (
    <div className="animate-page-in">
      <PageHeader
        kicker="Campus Archive · Photo Viewer"
        breadcrumb="Gallery"
        title="Photo Gallery"
        description="Curated campus spaces, academic wings, and celebration album placeholders. Administrators can add, categorize, or remove images directly inside the Admin Dashboard."
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap gap-1 border border-[#E4DFD4] bg-[#FAF9F6] p-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setCategory(cat);
                  setLightboxIdx(null);
                }}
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

          {filtered.length === 0 ? (
            <div className="border border-[#E4DFD4] bg-[#FAF9F6] px-6 py-16 text-center">
              <p className="font-serif text-xl text-[#0B1F3A]">
                No photos in this category yet
              </p>
              <p className="mt-2 text-sm text-[#526071]">
                Select another album category or upload new photos via Gallery Management in the Admin Dashboard.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => setLightboxIdx(idx)}
                  className="group flex flex-col overflow-hidden border border-[#E4DFD4] bg-[#FAF9F6] text-left transition-shadow hover:shadow-md"
                >
                  <div className="relative overflow-hidden bg-[#0B1F3A]">
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      fallbackTitle={item.title}
                      fallbackSubtitle={item.category}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center bg-[#0B1F3A]/80 text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs text-[#8C6B21] tabular-nums">
                      {item.category} · {formatDisplayDate(item.date)}
                    </p>
                    <h2 className="mt-1.5 font-serif text-xl font-semibold text-[#0B1F3A]">
                      {item.title}
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#526071]">
                      {item.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        items={filtered}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
};
