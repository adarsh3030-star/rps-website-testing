import React, { useState } from 'react';
import { Award, ExternalLink, FileText, Trophy } from 'lucide-react';
import { type LightboxItem, LightboxModal } from '../components/LightboxModal';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { achievementsData } from '../data/schoolData';

export const AchievementsPage: React.FC = () => {
  const [cbseYear, setCbseYear] = useState<'xii2026' | 'x2026' | 'x2025' | 'xii2024'>('xii2026');
  const [showAllToppers, setShowAllToppers] = useState(false);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const cbseSets = {
    xii2026: { label: 'CBSE XII (2026)', items: achievementsData.cbseXII2026 },
    x2026: { label: 'CBSE X (2026)', items: achievementsData.cbseX2026 },
    x2025: { label: 'CBSE X (2025)', items: achievementsData.cbseX2025 },
    xii2024: { label: 'CBSE XII (2024)', items: achievementsData.cbseXII2024 },
  };

  const activeCbse = cbseSets[cbseYear];
  const visibleCbse = showAllToppers ? activeCbse.items : activeCbse.items.slice(0, 18);

  const openImgLightbox = (imgs: string[], startIndex: number, label: string) => {
    setLightboxItems(imgs.map((src, i) => ({ src, title: `${label} #${i + 1}`, type: 'image' })));
    setLightboxIdx(startIndex);
  };

  return (
    <main className="bg-white">
      <PageHeader
        eyebrow="Achievements & Results"
        title="A Tradition of Academic & Co-Curricular Brilliance"
        description="Verified student accomplishments across CBSE Board Examinations, IIT JEE, NEET, NDA, CUET, CLAT, Olympiads, Sports, and Cultural Competitions."
        image="https://webcp.enablesoft.in/WebsiteImages/56_1/FlashPhoto/639134940674187106.jpeg"
      />

      {/* CBSE Results */}
      <section id="cbse" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                Board Examinations
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
                CBSE Class XII &amp; X Toppers
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(cbseSets) as (keyof typeof cbseSets)[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => {
                    setCbseYear(k);
                    setShowAllToppers(false);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    cbseYear === k
                      ? 'bg-[#102A43] text-white'
                      : 'bg-[#F4F7FA] text-[#263746] hover:bg-slate-200'
                  }`}
                >
                  {cbseSets[k].label} ({cbseSets[k].items.length})
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {visibleCbse.map((s) => (
              <div
                key={s.id}
                className="rounded-xl border border-slate-200 bg-[#F4F7FA]/50 p-3.5 text-center"
              >
                <SmartImage
                  src={s.image}
                  alt={s.lines[0]}
                  className="h-24 w-24 mx-auto rounded-full object-cover border-2 border-[#D6AD60]"
                />
                <p className="mt-2.5 text-xs font-bold text-[#102A43] line-clamp-1">
                  {s.lines[0]}
                </p>
                <p className="text-sm font-extrabold text-[#1769AA]">{s.lines[1]}</p>
              </div>
            ))}
          </div>

          {!showAllToppers && activeCbse.items.length > 18 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAllToppers(true)}
                className="rounded-lg bg-[#102A43] px-6 py-2.5 text-xs font-semibold text-white hover:bg-[#1769AA] transition cursor-pointer"
              >
                Show All {activeCbse.items.length} Achievers
              </button>
            </div>
          )}
        </div>
      </section>

      {/* IIT JEE & NEET */}
      <section id="jee-neet" className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Engineering Entrance
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-6">
              IIT JEE Main Qualifiers (2025–26) &amp; IIT/NIT Placements (2025)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {achievementsData.iit2025_26.slice(0, 12).map((s) => (
                <div key={s.id} className="rounded-xl bg-white border border-slate-200 p-3.5 text-center">
                  <SmartImage
                    src={s.image}
                    alt={s.lines[0]}
                    className="h-20 w-20 mx-auto rounded-full object-cover border-2 border-[#D6AD60]"
                  />
                  <p className="mt-2 text-xs font-bold text-[#102A43] truncate">{s.lines[0]}</p>
                  <p className="text-xs font-semibold text-[#1769AA]">
                    {s.lines[s.lines.length - 1]}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {achievementsData.iit2025.slice(0, 12).map((s) => (
                <div key={s.id} className="rounded-xl bg-white border border-slate-200 p-3.5 text-center">
                  <SmartImage
                    src={s.image}
                    alt={s.lines[0]}
                    className="h-20 w-20 mx-auto rounded-full object-cover border border-slate-300"
                  />
                  <p className="mt-2 text-xs font-bold text-[#102A43] truncate">{s.lines[0]}</p>
                  <p className="text-[11px] font-medium text-[#1769AA] truncate">
                    {s.lines[s.lines.length - 1]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Medical Entrance
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-6">
              NEET UG 2025–26 &amp; AIIMS / Medical College Selections
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {achievementsData.neet2025_26.map((s) => (
                <div key={s.id} className="rounded-xl bg-white border border-slate-200 p-3.5 text-center">
                  <SmartImage
                    src={s.image}
                    alt={s.lines[0]}
                    className="h-20 w-20 mx-auto rounded-full object-cover border-2 border-[#D6AD60]"
                  />
                  <p className="mt-2 text-xs font-bold text-[#102A43] truncate">{s.lines[0]}</p>
                  <p className="text-[11px] text-slate-500 truncate">{s.lines[1]}</p>
                </div>
              ))}
              {achievementsData.neet2024_25.map((s) => (
                <div key={s.id} className="rounded-xl bg-white border border-slate-200 p-3.5 text-center">
                  <SmartImage
                    src={s.image}
                    alt={s.lines[0]}
                    className="h-20 w-20 mx-auto rounded-full object-cover border border-slate-300"
                  />
                  <p className="mt-2 text-xs font-bold text-[#102A43] truncate">{s.lines[0]}</p>
                  <p className="text-[11px] font-semibold text-[#1769AA] truncate">
                    {s.lines[1]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* NDA, CUET & CLAT */}
      <section id="nda-cuet-clat" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div>
            <h2 className="font-display text-3xl font-bold text-[#102A43] mb-6">
              NDA-II Qualifiers (October 2026)
            </h2>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
              {achievementsData.nda2026_27.map((s) => (
                <div key={s.id} className="rounded-xl bg-[#F4F7FA] p-2.5 text-center">
                  <SmartImage
                    src={s.image}
                    alt={s.lines[0]}
                    className="h-16 w-16 mx-auto rounded-full object-cover border border-[#D6AD60]"
                  />
                  <p className="mt-1.5 text-[11px] font-semibold text-[#102A43] truncate">
                    {s.lines[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#102A43] mb-4">
                CUET 2026 Top Scorers
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {achievementsData.cuet2026.slice(0, 9).map((s) => (
                  <div key={s.id} className="rounded-xl border border-slate-200 p-3 text-center">
                    <SmartImage
                      src={s.image}
                      alt={s.lines[0]}
                      className="h-16 w-16 mx-auto rounded-full object-cover"
                    />
                    <p className="mt-2 text-xs font-bold text-[#102A43] truncate">{s.lines[0]}</p>
                    <p className="text-xs font-semibold text-[#1769AA]">{s.lines[1]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-display text-2xl font-bold text-[#102A43] mb-4">
                CLAT 2026 Qualifiers (NLSIU &amp; NLUs)
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {achievementsData.clat2026.slice(1).map((s) => (
                  <div key={s.id} className="rounded-xl border border-slate-200 p-3 text-center">
                    <SmartImage
                      src={s.image}
                      alt={s.lines[0]}
                      className="h-16 w-16 mx-auto rounded-full object-cover"
                    />
                    <p className="mt-2 text-xs font-bold text-[#102A43] truncate">{s.lines[0]}</p>
                    <p className="text-[11px] font-semibold text-[#1769AA] truncate">
                      {s.lines[s.lines.length - 1]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Olympiads */}
      <section id="olympiads" className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
            <Award className="h-4 w-4" />
            <span>Olympiads 2025–26 &amp; 2026–27</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-8">
            RPS Olympiad, SOF &amp; Silverzone Qualifiers
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'All India RPS Olympiad (2025–26)', list: achievementsData.olympiadPdfs.rps },
              { title: 'SOF Level-1 Qualifiers (2025–26)', list: achievementsData.olympiadPdfs.sof },
              {
                title: 'Silverzone Level-1 Qualifiers (2025–26)',
                list: achievementsData.olympiadPdfs.silverzone,
              },
            ].map((group) => (
              <div key={group.title} className="rounded-2xl bg-white border border-slate-200 p-6">
                <h3 className="font-display text-xl font-bold text-[#102A43] mb-4">{group.title}</h3>
                <div className="space-y-2.5">
                  {group.list.map((pdf) => (
                    <a
                      key={pdf.title}
                      href={pdf.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 rounded-lg bg-[#F4F7FA] px-3 py-2.5 text-xs font-semibold text-[#102A43] hover:bg-[#102A43] hover:text-white transition"
                    >
                      <span className="inline-flex items-center gap-2 truncate">
                        <FileText className="h-4 w-4 shrink-0 text-[#D6AD60]" />
                        <span className="truncate">{pdf.title}</span>
                      </span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sports, Cultural & Quizzes */}
      <section id="sports-cultural" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              <Trophy className="h-4 w-4" />
              <span>Sports, Cultural &amp; Academic Quizzes</span>
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-6">
              SGFI Sports, Kala Kumbh National Dance &amp; Science Exhibitions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievementsData.sports2026_27.slice(0, 4).map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => openImgLightbox(achievementsData.sports2026_27, i, 'SGFI Sports 2026')}
                  className="rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] cursor-pointer"
                >
                  <SmartImage src={img} alt="SGFI Sports 2026" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[#F4F7FA] p-6 border border-slate-200">
              <h3 className="font-display text-xl font-bold text-[#102A43]">
                Kala Kumbh 2025 (Varanasi)
              </h3>
              <p className="mt-2 text-sm text-[#263746] leading-relaxed">
                1st Position in Live Kathak Duet (Junior Category) by Prisha Tanwar &amp; Aahana
                Sardana (Class V).
              </p>
            </div>
            <div className="rounded-2xl bg-[#F4F7FA] p-6 border border-slate-200">
              <h3 className="font-display text-xl font-bold text-[#102A43]">
                CBSE Regional Science Exhibition 2025
              </h3>
              <p className="mt-2 text-sm text-[#263746] leading-relaxed">
                National Level Qualifiers: Hridhan &amp; Koina (Senior Team, Grade XI) and Devansh
                &amp; Soham (Junior Team, Grade VIII).
              </p>
            </div>
            <div className="rounded-2xl bg-[#F4F7FA] p-6 border border-slate-200">
              <h3 className="font-display text-xl font-bold text-[#102A43]">
                Haryana Science Quiz &amp; Legal Literacy
              </h3>
              <p className="mt-2 text-sm text-[#263746] leading-relaxed">
                State Rank 1 in Legal Literacy Competition, 1st Position in Bharat Ko Jano Quiz, and
                Zonal Qualifiers in Haryana Science Quiz 2025–26.
              </p>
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
