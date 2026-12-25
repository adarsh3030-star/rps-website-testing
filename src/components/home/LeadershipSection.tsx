import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Quote } from 'lucide-react';
import { FOUNDER_TRIBUTE, LEADERSHIP } from '../../data/schoolData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SmartImage } from '../SmartImage';

export const LeadershipSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-24 bg-[#F4F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Guiding Vision &amp; Governance
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
              School Leadership
            </h2>
            <p className="mt-3 text-base text-[#263746]/80">
              Guided by the enduring legacy of Founder Director{' '}
              <strong className="text-[#102A43]">{FOUNDER_TRIBUTE.name}</strong>, our leadership
              team champions academic rigour, character, and care.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {LEADERSHIP.map((leader, idx) => (
            <RevealOnScroll key={leader.id} delayMs={idx * 80}>
              <article className="h-full flex flex-col rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative pt-6 px-6 flex justify-center bg-gradient-to-b from-[#102A43]/5 to-transparent">
                  <div className="h-36 w-36 rounded-full overflow-hidden border-4 border-white shadow-lg bg-slate-100">
                    <SmartImage
                      src={leader.image}
                      alt={`${leader.name} - ${leader.role}`}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col text-center">
                  <span className="text-[11px] font-semibold uppercase tracking-widest text-[#1769AA]">
                    {leader.role}
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#102A43]">
                    {leader.name}
                  </h3>
                  <div className="mt-3 flex-1">
                    <Quote className="h-4 w-4 text-[#D6AD60] mx-auto mb-1.5" />
                    <p className="text-xs text-[#263746]/85 leading-relaxed line-clamp-4">
                      {leader.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/about#${leader.id}`}
                    className="mt-5 inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#102A43] hover:text-[#1769AA] transition pt-4 border-t border-slate-100"
                  >
                    <span>Read Full Message</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
};
