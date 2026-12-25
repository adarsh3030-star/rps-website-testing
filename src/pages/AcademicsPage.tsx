import React, { useState } from 'react';
import { Building2, CalendarDays, CheckCircle2, ExternalLink, FileText, GraduationCap } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import {
  ACADEMIC_WINGS,
  achievementsData,
  CORPORATE_PARTNERS,
  documentsData,
} from '../data/schoolData';

export const AcademicsPage: React.FC = () => {
  const [prodigyCount, setProdigyCount] = useState(16);

  return (
    <main className="bg-white">
      <PageHeader
        eyebrow="Academics"
        title="Academic Wings, Planners & Alumni Prodigies"
        description="A progressive CBSE curriculum spanning Primary, Middle, Secondary, and Senior Secondary streams with integrated Olympiad, JEE, NEET, NDA, CLAT & CUET preparation."
        image="https://webcp.enablesoft.in/WebsiteImages/56_1/FlashPhoto/639119303749395669.jpeg"
      />

      {/* Academic Wings */}
      <section id="wings" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Curriculum Architecture
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
              Academic Wings
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {ACADEMIC_WINGS.map((wing) => (
              <article
                key={wing.id}
                id={wing.id}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-lg transition"
              >
                <div className="h-56 overflow-hidden relative">
                  <SmartImage
                    src={wing.image}
                    alt={wing.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/80 via-transparent to-transparent" />
                  <span className="absolute bottom-4 left-4 rounded-full bg-[#D6AD60] px-3 py-1 text-xs font-bold text-[#102A43]">
                    {wing.grades}
                  </span>
                </div>
                <div className="p-6 sm:p-8 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-2xl font-bold text-[#102A43]">{wing.title}</h3>
                    <span className="text-xs font-medium text-[#1769AA]">Head: {wing.head}</span>
                  </div>
                  <p className="text-sm text-[#263746] leading-relaxed">{wing.description}</p>
                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {wing.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs font-medium text-[#102A43]">
                        <CheckCircle2 className="h-4 w-4 text-[#1769AA] shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Academic & Holistic Planners */}
      <section id="planners" className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              <CalendarDays className="h-4 w-4" />
              <span>Session 2026–27</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-6">
              Academic Planners (Grades IV–X)
            </h2>
            <div className="space-y-3">
              {documentsData.academicPlanners.map((p) => (
                <a
                  key={p.title}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl bg-white border border-slate-200 p-4 hover:shadow-md transition"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-[#1769AA] shrink-0" />
                    <span className="text-sm font-semibold text-[#102A43]">{p.title}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#1769AA] shrink-0">
                    <span>View PDF</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div id="holistic" className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Co-Curricular Roadmap
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-6">
              Holistic Planners (2026–27)
            </h2>
            <div className="space-y-3">
              {documentsData.holisticPlanners.map((p) => (
                <a
                  key={p.title}
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 rounded-xl bg-white border border-slate-200 p-4 hover:shadow-md transition"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-[#D6AD60] shrink-0" />
                    <span className="text-sm font-semibold text-[#102A43]">{p.title}</span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#1769AA] shrink-0" />
                </a>
              ))}
            </div>

            {/* Collaborations */}
            <div id="collaborations" className="mt-10 rounded-2xl bg-[#102A43] text-white p-6 sm:p-7">
              <div className="flex items-center gap-2 text-[#D6AD60] text-xs font-semibold uppercase tracking-wider mb-2">
                <Building2 className="h-4 w-4" />
                <span>Corporate Collaborations</span>
              </div>
              <h3 className="font-display text-2xl font-bold mb-4">
                Trusted by Leading Industry Partners
              </h3>
              <div className="space-y-4">
                {CORPORATE_PARTNERS.map((cp) => (
                  <div key={cp.name} className="border-t border-white/10 pt-3 first:border-t-0 first:pt-0">
                    <p className="text-sm font-semibold text-[#D6AD60]">{cp.name}</p>
                    <p className="text-xs text-white/80 mt-1 leading-relaxed">{cp.summary}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RPS Prodigies */}
      <section id="prodigies" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              <GraduationCap className="h-4 w-4" />
              <span>Alumni Network</span>
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
              RPS Prodigies Across the Globe
            </h2>
            <p className="mt-2 text-sm text-[#263746]/80">
              Alumni serving in international research institutes, IITs, medical institutions,
              civil &amp; legal services, global technology companies, and national athletics.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {achievementsData.prodigies.slice(0, prodigyCount).map((alumnus, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-[#F4F7FA]/50 p-4 text-center hover:bg-white hover:shadow-md transition"
              >
                <SmartImage
                  src={alumnus.image}
                  alt={alumnus.lines[0] || 'RPS Prodigy'}
                  className="h-24 w-24 mx-auto rounded-full object-cover border-2 border-[#D6AD60]"
                />
                <h3 className="mt-3 text-sm font-bold text-[#102A43]">{alumnus.lines[0]}</h3>
                <p className="mt-1 text-xs text-[#263746]/80 leading-snug">
                  {alumnus.lines.slice(1).join(' · ')}
                </p>
              </div>
            ))}
          </div>

          {prodigyCount < achievementsData.prodigies.length && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setProdigyCount((c) => c + 24)}
                className="rounded-lg bg-[#102A43] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1769AA] transition cursor-pointer"
              >
                Load More RPS Prodigies ({achievementsData.prodigies.length - prodigyCount} remaining)
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
};
