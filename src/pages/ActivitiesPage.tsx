import React, { useState } from 'react';
import { Calendar, ExternalLink, FileText, Newspaper } from 'lucide-react';
import { type LightboxItem, LightboxModal } from '../components/LightboxModal';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import {
  activitiesExtraData,
  documentsData,
  newsAndCalendarData,
} from '../data/schoolData';

export const ActivitiesPage: React.FC = () => {
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const openImgs = (imgs: string[], idx: number, title: string) => {
    setLightboxItems(imgs.map((src, i) => ({ src, title: `${title} #${i + 1}`, type: 'image' })));
    setLightboxIdx(idx);
  };

  return (
    <main className="bg-white">
      <PageHeader
        eyebrow="Activities & Student Life"
        title="Excursions, Wing Blogs, Newsletters & Calendar"
        description="Discover co-curricular enrichment across Primary and Middle Wings, educational excursions, monthly newsletters, and live school notices."
        image={activitiesExtraData.jimCorbett[0]}
      />

      {/* Wing Activity Portals */}
      <section id="wings" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#102A43] mb-8">
            Official Wing Activity Chronicles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Primary Wing Activities (2026–27)',
                url: 'https://activity2026-27primarywing.blogspot.com/',
              },
              {
                title: 'Primary Wing Activities (2025–26)',
                url: 'https://activity2025-26primary.blogspot.com/',
              },
              {
                title: 'Middle Wing Activities (2026–27)',
                url: 'https://activitymw2627.blogspot.com/',
              },
              {
                title: 'Middle Wing Activities (2025–26)',
                url: 'https://middlewing25-26.blogspot.com/',
              },
            ].map((blog) => (
              <a
                key={blog.title}
                href={blog.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-[#F4F7FA] p-5 hover:bg-white hover:shadow-md transition"
              >
                <span className="text-sm font-semibold text-[#102A43]">{blog.title}</span>
                <ExternalLink className="h-4 w-4 text-[#1769AA] shrink-0" />
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Educational Excursions */}
      <section id="excursions" className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Learning Beyond Walls
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-6">
              Educational Excursions &amp; Jim Corbett National Park Tour
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {activitiesExtraData.jimCorbett.slice(0, 8).map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() =>
                    openImgs(activitiesExtraData.jimCorbett, i, 'Jim Corbett Educational Tour')
                  }
                  className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] cursor-pointer"
                >
                  <SmartImage src={img} alt="Jim Corbett Tour" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-display text-2xl font-bold text-[#102A43] mb-4">
              Middle Wing Educational &amp; Excursion Tours
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {activitiesExtraData.educationalTour.slice(0, 8).map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() =>
                    openImgs(activitiesExtraData.educationalTour, i, 'Educational Excursion Tour')
                  }
                  className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] cursor-pointer"
                >
                  <SmartImage src={img} alt="Excursion Tour" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletters */}
      <section id="newsletters" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              <Newspaper className="h-4 w-4" />
              <span>Middle Wing</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-6">
              Monthly Newsletters (2026–27)
            </h2>
            <div className="space-y-2.5">
              {documentsData.newsletters.map((nl) => (
                <a
                  key={nl.title}
                  href={nl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F4F7FA]/60 px-4 py-3 hover:bg-white hover:shadow-sm transition"
                >
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#102A43]">
                    <FileText className="h-4 w-4 text-[#1769AA]" />
                    <span>{nl.title}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              <Newspaper className="h-4 w-4" />
              <span>Primary Wing (Grades IV &amp; V)</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-6">
              Grades IV–V Newsletters (2026)
            </h2>
            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
              {documentsData.primaryNewsletters.map((nl) => (
                <a
                  key={nl.url}
                  href={nl.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-[#F4F7FA]/60 px-4 py-3 hover:bg-white hover:shadow-sm transition"
                >
                  <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#102A43]">
                    <FileText className="h-4 w-4 text-[#D6AD60]" />
                    <span>{nl.title}</span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-slate-400" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full News & Calendar */}
      <section id="news" className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <h2 className="font-display text-3xl font-bold text-[#102A43] mb-6">
              Latest School Notices
            </h2>
            <div className="space-y-3">
              {newsAndCalendarData.notices.map((n) => (
                <div key={n.id} className="rounded-xl bg-white border border-slate-200 p-4">
                  <p className="text-[11px] font-semibold text-[#1769AA]">
                    {new Date(n.date).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#102A43]">{n.title}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="h-6 w-6 text-[#1769AA]" />
              <h2 className="font-display text-3xl font-bold text-[#102A43]">
                Academic Calendar Events
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[600px] overflow-y-auto pr-1">
              {newsAndCalendarData.calendarEvents.map((ev) => (
                <div key={ev.id} className="rounded-xl bg-white border border-slate-200 p-4">
                  <p className="text-xs font-bold text-[#1769AA]">{ev.date}</p>
                  <p className="mt-1 text-sm font-semibold text-[#102A43]">{ev.title}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </main>
  );
};
