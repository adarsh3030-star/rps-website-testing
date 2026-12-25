import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { ABOUT_CONTENT } from '../../data/schoolData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SmartImage } from '../SmartImage';

export const AboutSection: React.FC = () => {
  return (
    <section id="about-rps" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                About RPS Public School, Dharuhera
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#102A43] leading-[1.15]">
                {ABOUT_CONTENT.headline}
              </h2>
            </RevealOnScroll>

            <RevealOnScroll delayMs={100}>
              <div className="space-y-4 text-base text-[#263746] leading-relaxed">
                <p>{ABOUT_CONTENT.paragraphs[0]}</p>
                <p>{ABOUT_CONTENT.paragraphs[1]}</p>
                <p>{ABOUT_CONTENT.paragraphs[3]}</p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={180}>
              <div className="rounded-xl bg-[#F4F7FA] border-l-4 border-[#D6AD60] p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#102A43] mb-1.5">
                  Our Educational Philosophy
                </p>
                <p className="text-sm text-[#263746] leading-relaxed italic">
                  &ldquo;We are committed to achieving excellence through a curriculum that blends
                  the richness of traditional values with the innovation of progressive education,
                  nurturing upright global citizens.&rdquo;
                </p>
              </div>
            </RevealOnScroll>

            <RevealOnScroll delayMs={240}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {[
                  '5-acre serene campus in nature',
                  'CBSE Senior Secondary Curriculum',
                  '27-year RPS Group legacy (Est. 1998)',
                  'Value-based & digital-first learning',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm font-medium text-[#102A43]">
                    <CheckCircle2 className="h-4 w-4 text-[#1769AA] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#102A43] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1769AA] transition-colors"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/about#disclosure"
                  className="text-sm font-semibold text-[#1769AA] hover:text-[#102A43] underline underline-offset-4 transition"
                >
                  View CBSE Mandatory Disclosure
                </Link>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Asymmetrical Photography Composition */}
          <div className="lg:col-span-6">
            <RevealOnScroll delayMs={120}>
              <div className="relative">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200/70 aspect-[4/3]">
                  <SmartImage
                    src={ABOUT_CONTENT.images.campusPrimary}
                    alt="RPS Public School Dharuhera Campus"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Inset Secondary Image */}
                <div className="hidden sm:block absolute -bottom-8 -left-8 w-56 rounded-xl overflow-hidden shadow-xl border-4 border-white">
                  <SmartImage
                    src={ABOUT_CONTENT.images.campusSecondary}
                    alt="RPS Students Learning"
                    className="h-36 w-full object-cover"
                  />
                </div>

                {/* Subtle Crest Badge */}
                <div className="hidden md:flex absolute -top-5 -right-5 rounded-xl bg-[#102A43] text-white p-4 shadow-xl border border-[#D6AD60]/40 flex-col">
                  <span className="text-[11px] uppercase tracking-widest text-[#D6AD60]">
                    Founded By
                  </span>
                  <span className="font-display text-base font-bold mt-0.5">
                    (Late) Dr. O.P. Yadav
                  </span>
                  <span className="text-xs text-white/75">RPS Education Society, 1998</span>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
};
