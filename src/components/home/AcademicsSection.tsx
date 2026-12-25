import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CalendarDays, Compass, GraduationCap } from 'lucide-react';
import { ACADEMIC_WINGS } from '../../data/schoolData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SmartImage } from '../SmartImage';

const WING_ICONS = [Compass, BookOpen, GraduationCap, GraduationCap];

export const AcademicsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#F4F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                Academic Programmes
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
                Structured Pathways from Foundation to Senior Secondary
              </h2>
            </div>
            <Link
              to="/academics"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1769AA] hover:text-[#102A43] transition shrink-0"
            >
              <span>View Academic Planners &amp; Curriculum</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ACADEMIC_WINGS.map((wing, idx) => {
            const Icon = WING_ICONS[idx % WING_ICONS.length];
            return (
              <RevealOnScroll key={wing.id} delayMs={idx * 80}>
                <article className="group h-full flex flex-col rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                  <div className="relative h-44 overflow-hidden bg-[#102A43]">
                    <SmartImage
                      src={wing.image}
                      alt={wing.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/80 via-[#102A43]/20 to-transparent" />
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#102A43]">
                      <Icon className="h-3.5 w-3.5 text-[#1769AA]" />
                      {wing.grades}
                    </span>
                  </div>

                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="font-display text-xl font-bold text-[#102A43] group-hover:text-[#1769AA] transition-colors">
                      {wing.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#263746]/85 leading-relaxed flex-1">
                      {wing.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">Head: {wing.head}</span>
                      <Link
                        to={`/academics#${wing.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#1769AA] hover:text-[#102A43] transition"
                      >
                        <span>Explore More</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        {/* Academic Planners Quick Strip */}
        <RevealOnScroll delayMs={180}>
          <div className="mt-10 rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="h-12 w-12 rounded-xl bg-[#102A43] text-[#D6AD60] flex items-center justify-center shrink-0">
                <CalendarDays className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-[#102A43]">
                  Academic &amp; Holistic Planners (2026–27)
                </h3>
                <p className="text-sm text-[#263746]/80 mt-1">
                  Download official grade-wise Academic Planners (Grades IV–X Academic &amp;
                  Foundation) and Holistic Planners directly.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/academics#planners"
                className="inline-flex items-center gap-2 rounded-lg bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1769AA] transition"
              >
                <span>Access Planners</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/academics#collaborations"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-[#F4F7FA] transition"
              >
                <span>Corporate Tie-Ups</span>
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
