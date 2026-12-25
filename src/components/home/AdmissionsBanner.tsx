import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, ExternalLink } from 'lucide-react';
import { SCHOOL_INFO } from '../../data/schoolData';
import { RevealOnScroll } from '../RevealOnScroll';

interface AdmissionsBannerProps {
  onOpenEnquiry: () => void;
}

export const AdmissionsBanner: React.FC<AdmissionsBannerProps> = ({ onOpenEnquiry }) => {
  return (
    <section className="relative py-20 lg:py-24 bg-[#102A43] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <img
          src={SCHOOL_INFO.heroCampusImages[2]}
          alt="RPS Dharuhera Admissions"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-[#102A43] via-[#102A43]/95 to-[#1769AA]/85" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#D6AD60]">
              Admissions Open &middot; Session 2027–28
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              YOUR CHILD&apos;S JOURNEY TO EXCELLENCE STARTS HERE.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
              Admissions open from Pre-Nursery to Grade XII. Visit our campus Monday to Saturday,
              9:00 AM – 1:00 PM, or begin your application online.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={onOpenEnquiry}
                className="inline-flex items-center gap-2 rounded-lg bg-[#D6AD60] px-6 py-3.5 text-sm font-semibold text-[#102A43] hover:bg-[#e3bd75] transition shadow-lg cursor-pointer"
              >
                <span>Admission Enquiry</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <a
                href={SCHOOL_INFO.portals.onlineAdmission}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-white text-[#102A43] px-6 py-3.5 text-sm font-semibold hover:bg-[#F4F7FA] transition shadow-lg"
              >
                <span>Online Admission</span>
                <ExternalLink className="h-4 w-4 text-[#1769AA]" />
              </a>

              <a
                href={SCHOOL_INFO.portals.prospectusPdfs[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/20 transition"
              >
                <Download className="h-4 w-4 text-[#D6AD60]" />
                <span>Download Prospectus</span>
              </a>
            </div>

            <div className="mt-6">
              <Link
                to="/admissions"
                className="text-xs font-medium text-white/75 hover:text-[#D6AD60] underline underline-offset-4 transition"
              >
                Review Admission Instructions, Required Documents &amp; Fee Structure 2027–28
              </Link>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
