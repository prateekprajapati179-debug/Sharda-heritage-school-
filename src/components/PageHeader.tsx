import React from 'react';
import { ChevronRight } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

interface PageHeaderProps {
  kicker: string;
  title: string;
  description: string;
  breadcrumb: string;
  action?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  kicker,
  title,
  description,
  breadcrumb,
  action,
}) => {
  const { navigate } = useSchool();

  return (
    <section className="border-b border-[#1E3B63] bg-[#0B1F3A] text-[#FAF9F6]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-[#CBD5E1]"
        >
          <button
            onClick={() => navigate('home')}
            className="hover:text-[#E5C672] transition-colors whitespace-nowrap shrink-0"
          >
            Home
          </button>
          <ChevronRight className="h-3.5 w-3.5 text-[#C6A048]" aria-hidden="true" />
          <span className="text-[#E5C672]">{breadcrumb}</span>
        </nav>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 text-xs font-medium tracking-[0.14em] text-[#E5C672]">
              {kicker}
            </p>
            <h1 className="font-serif text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#CBD5E1]">
              {description}
            </p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
};
