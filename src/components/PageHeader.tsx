import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: string;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  description,
  image = SCHOOL_INFO.heroCampusImages[0],
}) => {
  return (
    <section className="relative bg-[#102A43] text-white overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#102A43] via-[#102A43]/90 to-[#102A43]/75" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-white/70 mb-4">
          <Link to="/" className="hover:text-[#D6AD60] transition">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5 text-[#D6AD60]" />
          <span className="text-white font-medium">{eyebrow}</span>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6AD60] mb-2">
          {eyebrow}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white max-w-3xl">
          {title}
        </h1>
        <p className="mt-4 text-base sm:text-lg text-white/80 max-w-2xl leading-relaxed">
          {description}
        </p>
      </div>
    </section>
  );
};
