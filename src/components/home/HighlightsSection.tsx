import React from 'react';
import { VERIFIED_HIGHLIGHTS } from '../../data/schoolData';
import { AnimatedCounter } from '../AnimatedCounter';
import { RevealOnScroll } from '../RevealOnScroll';

export const HighlightsSection: React.FC = () => {
  return (
    <section id="highlights" className="relative z-20 -mt-10 sm:-mt-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <RevealOnScroll>
          <div className="rounded-2xl bg-white shadow-xl border border-slate-200/80 p-6 sm:p-8 lg:p-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 lg:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-slate-200/70">
              {VERIFIED_HIGHLIGHTS.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`pt-4 sm:pt-0 ${
                    idx > 0 ? 'sm:pl-6 lg:pl-8' : ''
                  } ${idx === VERIFIED_HIGHLIGHTS.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}
                >
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals ?? 0}
                    />
                  </p>
                  <p className="mt-1.5 text-sm font-semibold text-[#1769AA]">{stat.label}</p>
                  <p className="mt-1 text-xs text-[#263746]/75 leading-relaxed">{stat.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
