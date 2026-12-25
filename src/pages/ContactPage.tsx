import React from 'react';
import { Clock, ExternalLink } from 'lucide-react';
import { ContactSection } from '../components/home/ContactSection';
import { PageHeader } from '../components/PageHeader';
import { SCHOOL_INFO } from '../data/schoolData';

export const ContactPage: React.FC = () => {
  return (
    <main className="bg-white">
      <PageHeader
        eyebrow="Contact Us"
        title="Connect With RPS Public School, Dharuhera"
        description="Reach our admissions office, campus administration, or parent helpdesk on the Dharuhera-Bhiwadi Expressway."
        image="https://webcp.enablesoft.in/WebsiteImages/56_1/FlashPhoto/638557732416309058.jpeg"
      />

      <section className="bg-[#F4F7FA] border-b border-slate-200 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#102A43]">
          <div className="flex items-center gap-2.5">
            <Clock className="h-4 w-4 text-[#1769AA]" />
            <span>
              <strong>Office &amp; Admission Hours:</strong> Monday – Saturday, 9:00 AM to 1:00 PM
            </span>
          </div>
          <a
            href={SCHOOL_INFO.portals.onlineAdmission}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1769AA] hover:text-[#102A43]"
          >
            <span>Open Official Student Enquiry Portal</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </section>

      <ContactSection />
    </main>
  );
};
