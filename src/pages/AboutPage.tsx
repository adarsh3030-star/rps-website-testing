import React from 'react';
import { ExternalLink, FileText, ShieldCheck } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import {
  ABOUT_CONTENT,
  documentsData,
  FOUNDER_TRIBUTE,
  LEADERSHIP,
  SCHOOL_INFO,
} from '../data/schoolData';

export const AboutPage: React.FC = () => {
  const allLeaders = [FOUNDER_TRIBUTE, ...LEADERSHIP];

  return (
    <main className="bg-white">
      <PageHeader
        eyebrow="About Us"
        title="Legacy of Values, Vision & Academic Excellence"
        description="Founded under the aegis of RPS Education Society (Est. 1998), RPS Public School, Dharuhera nurtures confident, compassionate global citizens across a 5-acre campus."
        image={ABOUT_CONTENT.images.campusPrimary}
      />

      {/* Overview & Vision */}
      <section id="overview" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              School Introduction
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
              {ABOUT_CONTENT.headline}
            </h2>
            {ABOUT_CONTENT.paragraphs.map((p, i) => (
              <p key={i} className="text-base text-[#263746] leading-relaxed">
                {p}
              </p>
            ))}

            <div id="vision" className="pt-6">
              <div className="rounded-2xl bg-[#F4F7FA] border-l-4 border-[#D6AD60] p-6 sm:p-8">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#1769AA] mb-2">
                  Our Vision &amp; Philosophy
                </p>
                <p className="text-base text-[#102A43] leading-relaxed">{ABOUT_CONTENT.vision}</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200">
              <SmartImage
                src={ABOUT_CONTENT.images.campusPrimary}
                alt="RPS Public School Dharuhera Campus"
                className="w-full h-72 object-cover"
              />
            </div>
            <div className="rounded-2xl bg-[#102A43] text-white p-6 space-y-3">
              <h3 className="font-display text-xl font-bold text-[#D6AD60]">
                Institutional Identification
              </h3>
              <dl className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-white/60 text-xs">CBSE Affiliation Code</dt>
                  <dd className="font-semibold">{SCHOOL_INFO.cbseAffiliationCode}</dd>
                </div>
                <div>
                  <dt className="text-white/60 text-xs">School Code</dt>
                  <dd className="font-semibold">{SCHOOL_INFO.cbseSchoolCode}</dd>
                </div>
                <div className="col-span-2">
                  <dt className="text-white/60 text-xs">Campus Area</dt>
                  <dd className="font-semibold">5 Acres (Dharuhera-Bhiwadi Expressway)</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Messages */}
      <section className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              From the Desk of Our Mentors
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
              Visionary &amp; Leadership Messages
            </h2>
          </div>

          <div className="space-y-8">
            {allLeaders.map((leader) => (
              <article
                key={leader.id}
                id={leader.id}
                className="rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8 lg:p-10 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-start"
              >
                <div className="md:col-span-3 flex flex-col items-center text-center">
                  <div className="h-44 w-44 rounded-2xl overflow-hidden border-2 border-[#D6AD60]/50 shadow-md bg-slate-100">
                    <SmartImage
                      src={leader.image}
                      alt={leader.name}
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-[#1769AA]">
                    {leader.role}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#102A43]">
                    {leader.name}
                  </h3>
                </div>

                <div className="md:col-span-9 space-y-4">
                  {leader.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={`text-sm sm:text-base leading-relaxed text-[#263746] ${
                        idx === 0 && para.startsWith('"')
                          ? 'font-display italic text-lg text-[#102A43] border-l-2 border-[#D6AD60] pl-4'
                          : ''
                      }`}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CBSE Mandatory Disclosure */}
      <section id="disclosure" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                <ShieldCheck className="h-4 w-4" />
                <span>Statutory Compliance</span>
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43]">
                CBSE Mandatory Public Disclosure
              </h2>
              <p className="mt-1 text-sm text-[#263746]/80">
                Official certificates, affiliation records, safety NOCs, and statutory documents.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {documentsData.cbseDocs.map((doc, idx) => (
              <a
                key={doc.name + idx}
                href={doc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F4F7FA]/60 hover:bg-white hover:shadow-md p-4 transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="h-10 w-10 rounded-lg bg-[#102A43]/10 text-[#102A43] group-hover:bg-[#102A43] group-hover:text-white flex items-center justify-center shrink-0 transition">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#102A43] truncate">{doc.name}</p>
                    <p className="text-[11px] text-slate-500">Official PDF Document</p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 text-[#1769AA] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
