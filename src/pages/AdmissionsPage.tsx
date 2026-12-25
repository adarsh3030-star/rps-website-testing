import React, { useState } from 'react';
import {
  BookOpen,
  Clock,
  Download,
  Expand,
  ExternalLink,
  FileCheck,
  GraduationCap,
} from 'lucide-react';
import { LightboxModal } from '../components/LightboxModal';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import {
  activitiesExtraData,
  ADMISSION_DOCUMENTS,
  SCHOOL_INFO,
} from '../data/schoolData';

interface AdmissionsPageProps {
  onOpenEnquiry: () => void;
}

export const AdmissionsPage: React.FC<AdmissionsPageProps> = ({ onOpenEnquiry }) => {
  const [feeZoom, setFeeZoom] = useState(false);

  return (
    <main className="bg-white">
      <PageHeader
        eyebrow="Admissions"
        title="Begin Your Journey at RPS Dharuhera"
        description="Admissions open for Session 2027–28. Explore admission instructions, required documents, fee structure, prospectus, and Scholarship Cum Admission Test (SCAT) papers."
        image="https://webcp.enablesoft.in/WebsiteImages/56_1/FlashPhoto/638557722664857676.jpeg"
      />

      {/* Quick Action Bar */}
      <section className="bg-[#F4F7FA] border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm text-[#102A43]">
            <Clock className="h-5 w-5 text-[#1769AA] shrink-0" />
            <span>
              <strong>Admission Desk Hours:</strong> Monday to Saturday, 9:00 AM to 1:00 PM &middot;
              Helpline: <strong>{SCHOOL_INFO.admissionPhone}</strong>
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onOpenEnquiry}
              className="rounded-lg bg-[#102A43] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#1769AA] transition cursor-pointer"
            >
              Submit Enquiry
            </button>
            <a
              href={SCHOOL_INFO.portals.onlineAdmission}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D6AD60] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#102A43] hover:bg-[#e1ba70] transition"
            >
              <span>Online Admission Portal</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Instructions & Document Checklist */}
      <section id="instructions" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Admission Guidelines
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
              Documents Required &amp; General Instructions
            </h2>
            <p className="mt-3 text-sm text-[#263746]/85 leading-relaxed">
              Based on the admission test and other criteria, the school reserves the right to admit
              students who are found fit for admission. In all matters related to admission, the
              management&apos;s decision is final.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ADMISSION_DOCUMENTS.map((grp) => (
              <div
                key={grp.level}
                className="rounded-2xl border border-slate-200 bg-[#F4F7FA]/60 p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-[#102A43]">
                  <FileCheck className="h-5 w-5 text-[#1769AA]" />
                  <h3 className="font-display text-xl font-bold">{grp.level}</h3>
                </div>
                <ul className="space-y-2 text-sm text-[#263746]">
                  {grp.docs.map((doc) => (
                    <li key={doc} className="flex items-start gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D6AD60] mt-2 shrink-0" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Terms */}
            <div className="rounded-2xl bg-[#102A43] text-white p-6 space-y-3">
              <h3 className="font-display text-xl font-bold text-[#D6AD60]">
                Other Terms &amp; Conditions
              </h3>
              <ul className="space-y-2.5 text-sm text-white/85">
                <li>&bull; No refund of fees or withdrawal during term.</li>
                <li>
                  &bull; Parents may meet teachers on scheduled PTA days or during school recess (not
                  during class hours).
                </li>
                <li>&bull; Children when unwell should not be sent to school.</li>
                <li>
                  &bull; Parents should sign and return the progress report to the school within
                  three days.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Fee Structure & Prospectus */}
      <section id="fees" className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Transparent Fee Policy
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-4">
              Fee Structure (2027–28)
            </h2>
            <button
              type="button"
              onClick={() => setFeeZoom(true)}
              className="group relative block w-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-md cursor-pointer text-left"
            >
              <SmartImage
                src={SCHOOL_INFO.portals.feeStructureImg}
                alt="RPS Public School Dharuhera Fee Structure 2027-28"
                className="w-full h-auto object-contain"
              />
              <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-[#102A43]/90 px-3 py-1.5 text-xs font-semibold text-white">
                <Expand className="h-3.5 w-3.5 text-[#D6AD60]" />
                <span>Click to Enlarge</span>
              </span>
            </button>
          </div>

          <div id="prospectus" className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                Downloads &amp; Publications
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43]">
                Prospectus &amp; School Almanac
              </h2>
            </div>

            <div className="space-y-3">
              {SCHOOL_INFO.portals.prospectusPdfs.map((pdf) => (
                <a
                  key={pdf.label}
                  href={pdf.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-200 p-4 hover:shadow-md transition"
                >
                  <div className="flex items-center gap-3">
                    <Download className="h-5 w-5 text-[#1769AA]" />
                    <span className="text-sm font-semibold text-[#102A43]">{pdf.label}</span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              ))}

              {SCHOOL_INFO.portals.almanacFlipbooks.map((fb) => (
                <a
                  key={fb.label}
                  href={fb.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-200 p-4 hover:shadow-md transition"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="h-5 w-5 text-[#D6AD60]" />
                    <span className="text-sm font-semibold text-[#102A43]">{fb.label}</span>
                  </div>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              ))}
            </div>

            {/* SCAT Question Papers */}
            <div id="scat" className="rounded-2xl bg-white border border-slate-200 p-6">
              <div className="flex items-center gap-2 text-[#1769AA] text-xs font-semibold uppercase tracking-wider mb-1">
                <GraduationCap className="h-4 w-4" />
                <span>06th December 2026</span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#102A43] mb-3">
                Scholarship Cum Admission Test (SCAT 2027–28)
              </h3>
              <p className="text-xs text-[#263746]/80 mb-4">
                Official question papers &amp; answer keys for Grades IV to XI:
              </p>
              <div className="flex flex-wrap gap-2">
                {activitiesExtraData.scatPapers.map((paper) => (
                  <a
                    key={paper.label}
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#F4F7FA] border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#102A43] hover:bg-[#102A43] hover:text-white transition"
                  >
                    <span>{paper.label}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={[
          {
            src: SCHOOL_INFO.portals.feeStructureImg,
            title: 'RPS Public School Dharuhera — Fee Structure 2027–28',
            type: 'image',
          },
        ]}
        activeIndex={feeZoom ? 0 : null}
        onClose={() => setFeeZoom(false)}
        onChangeIndex={() => {}}
      />
    </main>
  );
};
