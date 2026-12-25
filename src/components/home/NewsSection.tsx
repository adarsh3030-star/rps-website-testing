import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bell, Calendar, X } from 'lucide-react';
import { newsAndCalendarData } from '../../data/schoolData';
import { RevealOnScroll } from '../RevealOnScroll';

function categorizeNotice(title: string): string {
  const lower = title.toLowerCase();
  if (lower.includes('exam') || lower.includes('pt-')) return 'Examinations';
  if (lower.includes('olympiad') || lower.includes('rpso')) return 'Olympiad';
  if (lower.includes('holiday') || lower.includes('christmas')) return 'Holiday';
  return 'Campus Event';
}

function formatIsoDate(iso: string): string {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export const NewsSection: React.FC = () => {
  const [selectedNotice, setSelectedNotice] = useState<(typeof newsAndCalendarData.notices)[0] | null>(
    null
  );

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                Circulars &amp; Upcoming Schedule
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
                Latest News &amp; Announcements
              </h2>
            </div>
            <Link
              to="/activities#news"
              className="inline-flex items-center gap-2 rounded-lg border border-[#102A43] px-5 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-[#102A43] hover:text-white transition shrink-0 self-start md:self-auto"
            >
              <span>View All News &amp; Calendar</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Official Notices Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {newsAndCalendarData.notices.slice(0, 6).map((notice, idx) => {
              const category = categorizeNotice(notice.title);
              return (
                <RevealOnScroll key={notice.id} delayMs={idx * 50}>
                  <article className="h-full flex flex-col justify-between rounded-2xl bg-[#F4F7FA] border border-slate-200/80 p-5 hover:bg-white hover:shadow-lg transition-all">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="rounded-full bg-[#102A43] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#D6AD60]">
                          {category}
                        </span>
                        <span className="text-[11px] font-medium text-slate-500">
                          {formatIsoDate(notice.date)}
                        </span>
                      </div>
                      <h3 className="text-sm font-semibold text-[#102A43] leading-snug">
                        {notice.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#263746]/75">
                        Official circular published by RPS Public School, Dharuhera.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedNotice(notice)}
                      className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1769AA] hover:text-[#102A43] cursor-pointer self-start"
                    >
                      <span>Read More</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>

          {/* Academic Calendar Highlights */}
          <div className="lg:col-span-5">
            <RevealOnScroll delayMs={120}>
              <div className="h-full rounded-2xl bg-[#102A43] text-white p-6 sm:p-7 shadow-xl">
                <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-5">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="h-5 w-5 text-[#D6AD60]" />
                    <h3 className="font-display text-xl font-bold">School Calendar</h3>
                  </div>
                  <span className="text-xs text-[#D6AD60] font-medium">Official Schedule</span>
                </div>

                <div className="space-y-3.5">
                  {newsAndCalendarData.calendarEvents.slice(0, 6).map((ev) => (
                    <div
                      key={ev.id}
                      className="flex items-start gap-3.5 rounded-xl bg-white/5 border border-white/10 p-3.5"
                    >
                      <div className="rounded-lg bg-[#D6AD60] text-[#102A43] px-2.5 py-1.5 text-center shrink-0 min-w-[58px]">
                        <p className="text-[10px] font-bold uppercase">
                          {ev.date ? formatIsoDate(ev.date).split(' ')[1] : ''}
                        </p>
                        <p className="text-sm font-bold leading-none mt-0.5">
                          {ev.date ? formatIsoDate(ev.date).split(' ')[0] : ''}
                        </p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white leading-snug">{ev.title}</p>
                        <p className="text-[11px] text-white/65 mt-0.5">
                          {ev.date ? formatIsoDate(ev.date) : ''}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <Link
                  to="/activities#news"
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6AD60] hover:underline"
                >
                  <span>See Complete Calendar Events</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      {/* Notice Detail Modal */}
      {selectedNotice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#102A43]/75 backdrop-blur-sm p-4"
          onClick={() => setSelectedNotice(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#1769AA]">
                <Bell className="h-4 w-4" />
                <span>{categorizeNotice(selectedNotice.title)}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="p-1 text-slate-400 hover:text-[#102A43] cursor-pointer"
                aria-label="Close announcement"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h3 className="mt-3 font-display text-2xl font-bold text-[#102A43]">
              {selectedNotice.title}
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              Published on {formatIsoDate(selectedNotice.date)} &middot; RPS Public School, Dharuhera
            </p>
            <p className="mt-4 text-sm text-[#263746] leading-relaxed">
              Parents and students are requested to note this official schedule update from the
              academic office. For grade-specific circulars or timings, please check the CampusPro
              Parent App or contact the school office.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedNotice(null)}
                className="rounded-lg bg-[#102A43] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1769AA] transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
