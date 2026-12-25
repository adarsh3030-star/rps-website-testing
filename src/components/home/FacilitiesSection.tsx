import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { facilitiesData } from '../../data/schoolData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SmartImage } from '../SmartImage';

const CATEGORIES = [
  'All',
  'Academics & Tech',
  'Science Labs',
  'Sports & Athletics',
  'Campus & Performing Arts',
  'Student Care & Wellness',
];

export const FacilitiesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? facilitiesData.slice(0, 8)
      : facilitiesData.filter((f) => f.category === activeCategory);

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                World-Class Campus Infrastructure
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
                Facilities Designed for Holistic Discovery
              </h2>
              <p className="mt-3 text-base text-[#263746]/85">
                From interactive smart classrooms, specialized Physics, Chemistry, Biology and
                Computer labs to an air-conditioned 300+ seat auditorium, dedicated archery range,
                cricket academy, indoor badminton, and 100+ bus fleet.
              </p>
            </div>
            <Link
              to="/facilities"
              className="inline-flex items-center gap-2 rounded-lg border border-[#102A43] px-5 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-[#102A43] hover:text-white transition shrink-0 self-start lg:self-auto"
            >
              <span>Explore All 20 Facilities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealOnScroll>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                activeCategory === cat
                  ? 'bg-[#102A43] text-white shadow-sm'
                  : 'bg-[#F4F7FA] text-[#263746] hover:bg-slate-200/70'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Facility Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((facility, idx) => (
            <RevealOnScroll key={facility.slug} delayMs={(idx % 4) * 60}>
              <Link
                to={`/facilities/${facility.slug}`}
                className="group block h-full rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <SmartImage
                    src={facility.images[0]}
                    alt={facility.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/70 via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#102A43]">
                    {facility.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-bold text-[#102A43] group-hover:text-[#1769AA] transition-colors">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#263746]/80 line-clamp-3 leading-relaxed">
                    {facility.description ||
                      `Explore ${facility.title} photography and student resources at RPS Public School, Dharuhera.`}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1769AA]">
                    <span>View Facility</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
