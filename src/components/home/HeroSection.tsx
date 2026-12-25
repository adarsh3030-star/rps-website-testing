import React, { useState } from 'react';
import { ArrowDown, ArrowRight, Play } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolData';
import { LightboxModal } from '../LightboxModal';

interface HeroSectionProps {
  onOpenEnquiry: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenEnquiry }) => {
  const [videoOpen, setVideoOpen] = useState(false);

  return (
    <>
      <section className="relative min-h-[82vh] lg:min-h-[88vh] flex items-center bg-[#102A43] text-white overflow-hidden">
        {/* Background Campus Photography */}
        <div className="absolute inset-0">
          <img
            src={SCHOOL_INFO.heroCampusImages[0]}
            alt="RPS Public School Dharuhera Campus"
            className="h-full w-full object-cover object-center scale-[1.03]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#102A43]/92 via-[#102A43]/78 to-[#102A43]/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/80 via-transparent to-[#102A43]/30" />
        </div>

        {/* Hero Foreground */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-3xl">
            <div className="animate-fade-up inline-flex items-center gap-2.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-[#D6AD60] mb-6">
              <span className="h-2 w-2 rounded-full bg-[#D6AD60]" />
              <span>CBSE Affiliated Senior Secondary School &middot; Dharuhera, Haryana</span>
            </div>

            <h1 className="animate-fade-up-delay-1 font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.06] text-white">
              INSPIRING MINDS.
              <br />
              <span className="text-[#D6AD60]">SHAPING FUTURES.</span>
            </h1>

            <p className="animate-fade-up-delay-2 mt-6 text-lg sm:text-xl text-white/85 leading-relaxed max-w-2xl font-light">
              Empowering students with knowledge, values, creativity and confidence to build a better
              tomorrow.
            </p>

            <div className="animate-fade-up-delay-3 mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#about-rps"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#D6AD60] px-6 py-3.5 text-sm font-semibold text-[#102A43] shadow-lg hover:bg-[#e1ba70] transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>Explore Our School</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center gap-2.5 rounded-lg bg-white/10 backdrop-blur-sm border border-white/30 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-[#102A43] transition-all duration-200 cursor-pointer"
              >
                <span>Admission Enquiry</span>
              </button>

              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="inline-flex items-center gap-2.5 rounded-lg px-4 py-3 text-sm font-medium text-white/90 hover:text-[#D6AD60] transition cursor-pointer"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 border border-white/30">
                  <Play className="h-4 w-4 fill-current ml-0.5" />
                </span>
                <span>Watch Campus Film</span>
              </button>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#highlights"
          aria-label="Scroll to school highlights"
          className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-white/70 hover:text-[#D6AD60] transition"
        >
          <span>Scroll</span>
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </section>

      <LightboxModal
        items={[
          {
            type: 'youtube',
            src: SCHOOL_INFO.campusTourVideoEmbed,
            title: 'RPS Public School, Dharuhera — Campus Overview',
          },
        ]}
        activeIndex={videoOpen ? 0 : null}
        onClose={() => setVideoOpen(false)}
        onChangeIndex={() => {}}
      />
    </>
  );
};
