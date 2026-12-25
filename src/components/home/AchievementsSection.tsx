import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Award, Medal, Sparkles, Trophy } from 'lucide-react';
import { achievementsData } from '../../data/schoolData';
import { RevealOnScroll } from '../RevealOnScroll';
import { SmartImage } from '../SmartImage';

type TabKey = 'cbse' | 'jee-neet' | 'nda-clat-cuet' | 'olympiad-sports';

export const AchievementsSection: React.FC = () => {
  const [tab, setTab] = useState<TabKey>('cbse');

  const tabs: { key: TabKey; label: string }[] = [
    { key: 'cbse', label: 'CBSE XII & X 2026' },
    { key: 'jee-neet', label: 'IIT JEE & NEET' },
    { key: 'nda-clat-cuet', label: 'NDA, CLAT & CUET' },
    { key: 'olympiad-sports', label: 'Olympiads, Sports & Culture' },
  ];

  return (
    <section className="py-20 lg:py-24 bg-[#102A43] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D6AD60]">
                Hall of Excellence
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-white">
                Verified Academic, Competitive &amp; Co-Curricular Distinction
              </h2>
              <p className="mt-3 text-base text-white/75">
                Celebrating RPS Dharuhera scholars across CBSE Board examinations, IIT JEE, NEET,
                NDA, CLAT, CUET, Olympiads, SGFI sports, and national cultural forums.
              </p>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D6AD60] px-5 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-[#e1ba70] transition shrink-0 self-start lg:self-auto"
            >
              <span>All Results &amp; Achievers</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealOnScroll>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                tab === t.key
                  ? 'bg-[#D6AD60] text-[#102A43]'
                  : 'bg-white/10 text-white/85 hover:bg-white/20'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {tab === 'cbse' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* CBSE XII 2026 */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#D6AD60] font-semibold">
                      Senior Secondary
                    </p>
                    <h3 className="font-display text-2xl font-bold text-white">
                      CBSE Class XII Result 2026
                    </h3>
                  </div>
                  <Link
                    to="/achievements#cbse"
                    className="text-xs font-semibold text-[#D6AD60] hover:underline"
                  >
                    View All &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {achievementsData.cbseXII2026.slice(0, 6).map((s) => (
                    <div
                      key={s.id}
                      className="rounded-xl bg-white/10 p-3 text-center border border-white/10"
                    >
                      <SmartImage
                        src={s.image}
                        alt={s.lines[0] || 'CBSE XII Topper'}
                        className="h-24 w-24 mx-auto rounded-full object-cover border-2 border-[#D6AD60]"
                      />
                      <p className="mt-2.5 text-xs font-semibold text-white truncate">
                        {s.lines[0]}
                      </p>
                      <p className="text-sm font-bold text-[#D6AD60]">{s.lines[1]}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CBSE X 2026 */}
              <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#D6AD60] font-semibold">
                      Secondary Board
                    </p>
                    <h3 className="font-display text-2xl font-bold text-white">
                      CBSE Class X Result 2026
                    </h3>
                  </div>
                  <Link
                    to="/achievements#cbse"
                    className="text-xs font-semibold text-[#D6AD60] hover:underline"
                  >
                    View All &rarr;
                  </Link>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {achievementsData.cbseX2026.slice(0, 6).map((s) => (
                    <div
                      key={s.id}
                      className="rounded-xl bg-white/10 p-3 text-center border border-white/10"
                    >
                      <SmartImage
                        src={s.image}
                        alt={s.lines[0] || 'CBSE X Topper'}
                        className="h-24 w-24 mx-auto rounded-full object-cover border-2 border-[#D6AD60]"
                      />
                      <p className="mt-2.5 text-xs font-semibold text-white truncate">
                        {s.lines[0]}
                      </p>
                      <p className="text-sm font-bold text-[#D6AD60]">{s.lines[1]}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {tab === 'jee-neet' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#D6AD60] font-semibold">
                    Engineering Entrance
                  </p>
                  <h3 className="font-display text-2xl font-bold">JEE Main Qualifiers (2025–26)</h3>
                </div>
                <Link
                  to="/achievements#jee-neet"
                  className="text-xs font-semibold text-[#D6AD60] hover:underline"
                >
                  All Qualifiers &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {achievementsData.iit2025_26.slice(0, 6).map((s) => (
                  <div key={s.id} className="rounded-xl bg-white/10 p-3 text-center border border-white/10">
                    <SmartImage
                      src={s.image}
                      alt={s.lines[0]}
                      className="h-20 w-20 mx-auto rounded-full object-cover border-2 border-[#D6AD60]"
                    />
                    <p className="mt-2 text-xs font-semibold truncate">{s.lines[0]}</p>
                    <p className="text-sm font-bold text-[#D6AD60]">{s.lines[s.lines.length - 1]}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#D6AD60] font-semibold">
                    Medical Entrance
                  </p>
                  <h3 className="font-display text-2xl font-bold">NEET UG Achievers (2025–26)</h3>
                </div>
                <Link
                  to="/achievements#jee-neet"
                  className="text-xs font-semibold text-[#D6AD60] hover:underline"
                >
                  AIIMS &amp; GMC Placements &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {achievementsData.neet2025_26.slice(0, 6).map((s) => (
                  <div key={s.id} className="rounded-xl bg-white/10 p-3 text-center border border-white/10">
                    <SmartImage
                      src={s.image}
                      alt={s.lines[0]}
                      className="h-20 w-20 mx-auto rounded-full object-cover border-2 border-[#D6AD60]"
                    />
                    <p className="mt-2 text-xs font-semibold truncate">{s.lines[0]}</p>
                    <p className="text-[11px] text-white/75 truncate">{s.lines[1]}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'nda-clat-cuet' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <div className="flex items-center gap-2 text-[#D6AD60] mb-2">
                <Award className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">Defence Services</span>
              </div>
              <h3 className="font-display text-xl font-bold mb-4">NDA-II Qualifiers (Oct 2026)</h3>
              <div className="grid grid-cols-3 gap-2.5">
                {achievementsData.nda2026_27.slice(0, 6).map((s) => (
                  <div key={s.id} className="text-center">
                    <SmartImage
                      src={s.image}
                      alt={s.lines[0] || 'NDA Qualifier'}
                      className="h-16 w-16 mx-auto rounded-lg object-cover border border-white/20"
                    />
                    <p className="text-[10px] text-white/85 mt-1 truncate">{s.lines[0]}</p>
                  </div>
                ))}
              </div>
              <Link
                to="/achievements#nda-cuet-clat"
                className="mt-5 inline-flex items-center gap-1 text-xs font-semibold text-[#D6AD60] hover:underline"
              >
                <span>View all {achievementsData.nda2026_27.length} qualifiers</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <div className="flex items-center gap-2 text-[#D6AD60] mb-2">
                <Medal className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">Central Universities</span>
              </div>
              <h3 className="font-display text-xl font-bold mb-4">CUET 2026 Top Scorers</h3>
              <div className="space-y-3">
                {achievementsData.cuet2026.slice(0, 4).map((s) => (
                  <div key={s.id} className="flex items-center gap-3 rounded-lg bg-white/10 p-2.5">
                    <SmartImage
                      src={s.image}
                      alt={s.lines[0]}
                      className="h-11 w-11 rounded-full object-cover border border-[#D6AD60]"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold truncate">{s.lines[0]}</p>
                      <p className="text-xs font-bold text-[#D6AD60]">{s.lines[1]}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <div className="flex items-center gap-2 text-[#D6AD60] mb-2">
                <Sparkles className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">National Law Schools</span>
              </div>
              <h3 className="font-display text-xl font-bold mb-4">CLAT 2026 Qualifiers</h3>
              <div className="space-y-3">
                {achievementsData.clat2026.slice(1, 5).map((s) => (
                  <div key={s.id} className="flex items-center gap-3 rounded-lg bg-white/10 p-2.5">
                    <SmartImage
                      src={s.image}
                      alt={s.lines[0]}
                      className="h-11 w-11 rounded-full object-cover border border-[#D6AD60]"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold truncate">{s.lines[0]}</p>
                      <p className="text-[11px] text-[#D6AD60] truncate">
                        {s.lines[s.lines.length - 1]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'olympiad-sports' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-white/5 border border-white/10 p-6 flex flex-col justify-between">
              <div>
                <Trophy className="h-6 w-6 text-[#D6AD60] mb-3" />
                <h3 className="font-display text-xl font-bold">Olympiads (RPS, SOF &amp; Silverzone)</h3>
                <p className="mt-2 text-sm text-white/75 leading-relaxed">
                  Dedicated Grade IV–VIII merit winners and Level-1 qualifiers across IEO, IMO,
                  NSO, IOEL, IOM, IOS, and the All India RPS Olympiad.
                </p>
              </div>
              <Link
                to="/achievements#olympiads"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6AD60] hover:underline"
              >
                <span>View Olympiad Merit Lists</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
              <SmartImage
                src={achievementsData.sports2026_27[0]}
                alt="RPS Dharuhera SGFI Sports Achievements 2026"
                className="h-44 w-full object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold">Sports &amp; SGFI 2026</h3>
                  <p className="mt-2 text-sm text-white/75">
                    Champions across SGFI 2026, Badminton, Cricket, Archery, Chess, Skating, and
                    Taekwondo.
                  </p>
                </div>
                <Link
                  to="/achievements#sports-cultural"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6AD60] hover:underline"
                >
                  <span>Explore Sports Honours</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
              <SmartImage
                src={achievementsData.cultural2026_27[0]}
                alt="Cultural and Science Quiz Achievements"
                className="h-44 w-full object-cover"
              />
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold">
                    Cultural, Science &amp; Quizzes
                  </h3>
                  <p className="mt-2 text-sm text-white/75">
                    1st Position at Kala Kumbh 2025 Varanasi, CBSE Regional Science Exhibition
                    2025 Winners, State Rank 1 Legal Literacy &amp; Bharat Ko Jano Quiz Winners.
                  </p>
                </div>
                <Link
                  to="/achievements#sports-cultural"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6AD60] hover:underline"
                >
                  <span>Explore Cultural &amp; Quiz Honours</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
