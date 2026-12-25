import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, MessageSquareQuote } from 'lucide-react';
import { mediaData } from '../../data/schoolData';
import { type LightboxItem, LightboxModal } from '../LightboxModal';
import { RevealOnScroll } from '../RevealOnScroll';
import { SmartImage } from '../SmartImage';

export const TestimonialsSection: React.FC = () => {
  const [audience, setAudience] = useState<'parents' | 'students'>('parents');
  const [startIdx, setStartIdx] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const items =
    audience === 'parents'
      ? mediaData.parentTestimonials.slice(0, 12)
      : mediaData.studentTestimonials;

  const visibleCount = audience === 'parents' ? 3 : 3;
  const visibleItems = items.slice(startIdx, startIdx + visibleCount);

  const handleNext = () => {
    setStartIdx((prev) => (prev + visibleCount >= items.length ? 0 : prev + visibleCount));
  };

  const handlePrev = () => {
    setStartIdx((prev) =>
      prev - visibleCount < 0 ? Math.max(0, items.length - visibleCount) : prev - visibleCount
    );
  };

  const lightboxItems: LightboxItem[] = items.map((src, i) => ({
    src,
    title:
      audience === 'parents'
        ? `Parent Testimonial #${i + 1} — RPS Public School, Dharuhera`
        : `Student Testimonial #${i + 1} — RPS Public School, Dharuhera`,
    type: 'image',
  }));

  return (
    <section className="py-20 lg:py-24 bg-[#F4F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                Community Voices
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
                Authentic Parent &amp; Student Testimonials
              </h2>
              <p className="mt-2 text-sm text-[#263746]/80">
                Genuine handwritten notes, appreciation letters, and verified reflections shared by
                RPS Dharuhera parents and students. Click any card to read in full resolution.
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="inline-flex rounded-lg bg-white p-1 border border-slate-200">
                <button
                  type="button"
                  onClick={() => {
                    setAudience('parents');
                    setStartIdx(0);
                  }}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    audience === 'parents'
                      ? 'bg-[#102A43] text-white'
                      : 'text-[#263746] hover:text-[#102A43]'
                  }`}
                >
                  Parents ({mediaData.parentTestimonials.length})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAudience('students');
                    setStartIdx(0);
                  }}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    audience === 'students'
                      ? 'bg-[#102A43] text-white'
                      : 'text-[#263746] hover:text-[#102A43]'
                  }`}
                >
                  Students ({mediaData.studentTestimonials.length})
                </button>
              </div>

              {items.length > visibleCount && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonials"
                    className="h-9 w-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#102A43] hover:bg-[#102A43] hover:text-white transition cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonials"
                    className="h-9 w-9 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-[#102A43] hover:bg-[#102A43] hover:text-white transition cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visibleItems.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setLightboxIdx(startIdx + idx)}
              className="group relative rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all text-left cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <SmartImage
                  src={src}
                  alt={`RPS Dharuhera ${audience} testimonial`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-4 flex items-center justify-between border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#102A43]">
                  <MessageSquareQuote className="h-4 w-4 text-[#D6AD60]" />
                  <span>
                    {audience === 'parents'
                      ? `Parent Appreciation #${startIdx + idx + 1}`
                      : `Student Reflection #${startIdx + idx + 1}`}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#1769AA]">
                  <Expand className="h-3.5 w-3.5" />
                  <span>Enlarge</span>
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </section>
  );
};
