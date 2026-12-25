import React, { useEffect, useState } from 'react';
import { CheckCircle2, ExternalLink, Info, Mail, Phone, X } from 'lucide-react';
import { SCHOOL_INFO } from '../data/schoolData';

interface AdmissionEnquiryModalProps {
  open: boolean;
  onClose: () => void;
}

export const AdmissionEnquiryModal: React.FC<AdmissionEnquiryModalProps> = ({ open, onClose }) => {
  const [studentName, setStudentName] = useState('');
  const [parentName, setParentName] = useState('');
  const [grade, setGrade] = useState('Grade VI');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SCHOOL_INFO.email}?subject=${encodeURIComponent(
    `Admission Enquiry (${grade}) - ${studentName}`
  )}&body=${encodeURIComponent(
    `Student Name: ${studentName}\nParent/Guardian Name: ${parentName}\nClass/Grade Applying For: ${grade}\nPhone: ${phone}\nEmail: ${email}\nNotes: ${notes}`
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/75 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Admission Enquiry"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-[#102A43] px-6 py-5 text-white flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-[#D6AD60]">
              Session 2027–28 Admissions
            </p>
            <h2 className="font-display text-2xl font-bold mt-1">Admission Enquiry</h2>
            <p className="text-xs text-white/75 mt-1">
              Open Mon–Sat, 9:00 AM to 1:00 PM &middot; Call {SCHOOL_INFO.admissionPhone}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white transition cursor-pointer"
            aria-label="Close enquiry modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Official Online Portal Banner */}
          <div className="rounded-xl bg-[#F4F7FA] border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#102A43]">
                Official CampusPro Admission Portal
              </p>
              <p className="text-xs text-[#263746]/80">
                Submit directly to RPS Dharuhera&apos;s live admission desk.
              </p>
            </div>
            <a
              href={SCHOOL_INFO.portals.onlineAdmission}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1769AA] px-4 py-2 text-xs font-semibold text-white hover:bg-[#102A43] transition shrink-0"
            >
              <span>Open Official Portal</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          {submitted ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-5 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-[#102A43]">Enquiry Prepared</h3>
                  <p className="text-sm text-[#263746] mt-1">
                    Thank you, <strong>{parentName}</strong>. Because this website runs as a static
                    frontend without a direct backend database, please choose one of the verified
                    delivery options below to transmit your enquiry to RPS Public School, Dharuhera:
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#102A43] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1769AA] transition"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send via Email App</span>
                </a>
                <a
                  href={SCHOOL_INFO.portals.onlineAdmission}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#D6AD60] px-4 py-2.5 text-xs font-semibold text-[#102A43] hover:bg-[#c99e4e] transition"
                >
                  <span>Submit on Official RPS Portal</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-xs font-medium text-[#1769AA] underline cursor-pointer px-2"
                >
                  Edit Details
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#102A43] mb-1">
                    Student Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="Full name of student"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#102A43] mb-1">
                    Parent / Guardian Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    placeholder="Parent full name"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#102A43] mb-1">
                    Applying For *
                  </label>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                  >
                    {[
                      'Pre-Nursery / KG',
                      'Grade I – III',
                      'Grade IV – V',
                      'Grade VI',
                      'Grade VII',
                      'Grade VIII',
                      'Grade IX',
                      'Grade X',
                      'Grade XI (Science)',
                      'Grade XI (Commerce)',
                      'Grade XI (Humanities)',
                      'Grade XII',
                    ].map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#102A43] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    pattern="[0-9+\-\s]{10,15}"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#102A43] mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="parent@example.com"
                    className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#102A43] mb-1">
                  Questions / Transport / Stream Details
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional message for the admissions office"
                  className="w-full rounded-lg border border-slate-300 px-3.5 py-2 text-sm focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
                />
              </div>

              <div className="flex items-start gap-2 text-[11px] text-slate-500 bg-slate-50 rounded-lg p-2.5">
                <Info className="h-4 w-4 text-[#1769AA] shrink-0 mt-0.5" />
                <span>
                  Form prepares an email to <strong>{SCHOOL_INFO.email}</strong> or directs you to
                  the live CampusPro portal (requires backend API integration for direct CRM storage).
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
                <a
                  href={`tel:${SCHOOL_INFO.admissionPhone}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1769AA] hover:text-[#102A43]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Admission Desk: {SCHOOL_INFO.admissionPhone}</span>
                </a>
                <button
                  type="submit"
                  className="w-full sm:w-auto rounded-lg bg-[#102A43] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#1769AA] transition cursor-pointer"
                >
                  Continue Enquiry
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
