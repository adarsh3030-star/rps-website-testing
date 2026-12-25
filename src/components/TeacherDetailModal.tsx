import React, { useEffect } from 'react';
import { Award, BookOpen, Building2, GraduationCap, X } from 'lucide-react';
import { type FacultyMember } from '../data/schoolData';
import { TeacherAvatar } from './TeacherAvatar';

interface TeacherDetailModalProps {
  teacher: FacultyMember | null;
  onClose: () => void;
}

export const TeacherDetailModal: React.FC<TeacherDetailModalProps> = ({ teacher, onClose }) => {
  useEffect(() => {
    if (!teacher) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [teacher, onClose]);

  if (!teacher) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Faculty profile: ${teacher.name}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl bg-white shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top navy band */}
        <div className="bg-[#102A43] px-6 py-5 flex items-center justify-between gap-4 text-white">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D6AD60]">
              Faculty Profile
            </p>
            <h2 className="font-display text-2xl font-bold truncate mt-0.5">{teacher.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close teacher profile"
            className="rounded-lg p-1.5 text-white/80 hover:bg-white/10 hover:text-white transition cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            <TeacherAvatar
              src={teacher.image}
              name={teacher.name}
              className="h-36 w-28 sm:h-40 sm:w-32 shadow-md"
            />
            <div className="flex-1 text-center sm:text-left space-y-3 min-w-0">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Full Name
                </p>
                <p className="font-display text-xl font-bold text-[#102A43]">{teacher.name}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Designation
                </p>
                <p className="text-sm font-semibold text-[#1769AA]">{teacher.designation}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Subject / Department
                </p>
                <span className="inline-flex items-center gap-1.5 mt-1 rounded-full bg-[#F4F7FA] border border-slate-200 px-3 py-1 text-xs font-semibold text-[#102A43]">
                  <BookOpen className="h-3.5 w-3.5 text-[#1769AA]" />
                  <span>{teacher.subject}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4 border-t border-slate-100">
            <div className="rounded-xl bg-[#F4F7FA] p-3.5 flex items-start gap-2.5">
              <Building2 className="h-4 w-4 text-[#1769AA] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Teaching Wing
                </p>
                <p className="text-xs font-semibold text-[#102A43] mt-0.5">{teacher.wingTitle}</p>
              </div>
            </div>

            <div className="rounded-xl bg-[#F4F7FA] p-3.5 flex items-start gap-2.5">
              <Award className="h-4 w-4 text-[#D6AD60] shrink-0 mt-0.5" />
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  Directory Record ID
                </p>
                <p className="text-xs font-semibold text-[#102A43] mt-0.5 font-mono truncate">
                  {teacher.id}
                </p>
              </div>
            </div>
          </div>

          {teacher.qualification ? (
            <div className="rounded-xl border border-[#D6AD60]/40 bg-[#D6AD60]/5 p-4 flex items-start gap-3">
              <GraduationCap className="h-5 w-5 text-[#102A43] shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#102A43]">
                  Verified Qualification
                </p>
                <p className="text-sm text-[#263746] mt-0.5">{teacher.qualification}</p>
              </div>
            </div>
          ) : (
            <div className="rounded-xl bg-[#F4F7FA]/70 border border-slate-200/80 p-3.5 text-xs text-[#263746]/80">
              Official profile from the RPS Public School, Dharuhera faculty directory. Additional
              academic qualification details are not published on the current school directory page.
            </div>
          )}

          {!teacher.image && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-800">
              Photograph pending upload on the official RPS Public School, Dharuhera directory.
            </div>
          )}

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg bg-[#102A43] px-5 py-2 text-xs font-semibold text-white hover:bg-[#1769AA] transition cursor-pointer"
            >
              Close Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
