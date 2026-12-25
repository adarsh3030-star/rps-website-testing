import React, { useMemo, useState } from 'react';
import { BookOpen, Search, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { TeacherAvatar } from '../components/TeacherAvatar';
import { TeacherDetailModal } from '../components/TeacherDetailModal';
import {
  type FacultyMember,
  type FacultyWingData,
  facultyStructuredData,
  MANAGING_COMMITTEE,
} from '../data/schoolData';

interface FacultyCardProps {
  teacher: FacultyMember;
  onSelect: (teacher: FacultyMember) => void;
}

const FacultyCard: React.FC<FacultyCardProps> = ({ teacher, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(teacher)}
    className="group h-full w-full text-left rounded-2xl border border-slate-200/90 bg-white p-4 shadow-sm hover:shadow-md hover:border-[#1769AA]/40 transition-all duration-200 flex items-center gap-4 cursor-pointer"
  >
    <TeacherAvatar
      src={teacher.image}
      name={teacher.name}
      className="h-24 w-20 sm:h-28 sm:w-22"
    />
    <div className="min-w-0 flex-1 flex flex-col justify-center gap-1.5">
      <h4 className="font-display text-base font-bold text-[#102A43] group-hover:text-[#1769AA] transition-colors leading-snug line-clamp-2">
        {teacher.name}
      </h4>
      <p className="text-xs font-medium text-[#1769AA] leading-snug line-clamp-2">
        {teacher.designation}
      </p>
      <div className="pt-1 flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 rounded-md bg-[#F4F7FA] border border-slate-200/80 px-2 py-0.5 text-[11px] font-medium text-[#263746] max-w-full">
          <BookOpen className="h-3 w-3 text-[#D6AD60] shrink-0" />
          <span className="truncate">{teacher.subject}</span>
        </span>
        {teacher.qualification && (
          <span className="inline-block rounded-md bg-[#D6AD60]/15 px-2 py-0.5 text-[10px] font-semibold text-[#102A43]">
            {teacher.qualification}
          </span>
        )}
      </div>
    </div>
  </button>
);

interface WingSubjectBrowserProps {
  wing: FacultyWingData;
  selectedSubject: string;
  onSelectSubject: (subjectId: string) => void;
  searchQuery?: string;
  onSelectTeacher: (teacher: FacultyMember) => void;
}

const WingSubjectBrowser: React.FC<WingSubjectBrowserProps> = ({
  wing,
  selectedSubject,
  onSelectSubject,
  searchQuery = '',
  onSelectTeacher,
}) => {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibleGroups = useMemo(() => {
    const bySubject =
      selectedSubject === 'all'
        ? wing.groups
        : wing.groups.filter((g) => g.id === selectedSubject);

    if (!normalizedQuery) return bySubject;

    return bySubject
      .map((g) => ({
        ...g,
        teachers: g.teachers.filter(
          (t) =>
            t.name.toLowerCase().includes(normalizedQuery) ||
            t.subject.toLowerCase().includes(normalizedQuery) ||
            t.designation.toLowerCase().includes(normalizedQuery)
        ),
      }))
      .filter((g) => g.teachers.length > 0);
  }, [wing.groups, selectedSubject, normalizedQuery]);

  const totalVisible = visibleGroups.reduce((sum, g) => sum + g.teachers.length, 0);

  return (
    <div className="space-y-8">
      {/* Subject Filter Bar */}
      <div className="flex flex-wrap gap-2" role="group" aria-label={`Filter ${wing.shortLabel} by subject`}>
        <button
          type="button"
          onClick={() => onSelectSubject('all')}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
            selectedSubject === 'all'
              ? 'bg-[#1769AA] text-white shadow-sm'
              : 'bg-[#F4F7FA] text-[#263746] border border-slate-200/80 hover:bg-slate-200/70'
          }`}
        >
          All Subjects ({wing.totalRecords})
        </button>
        {wing.groups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => onSelectSubject(group.id)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              selectedSubject === group.id
                ? 'bg-[#1769AA] text-white shadow-sm'
                : 'bg-[#F4F7FA] text-[#263746] border border-slate-200/80 hover:bg-slate-200/70'
            }`}
          >
            {group.subject} ({group.teachers.length})
          </button>
        ))}
      </div>

      {/* Subject-wise Groups */}
      {totalVisible === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F4F7FA]/60 p-10 text-center">
          <p className="font-display text-xl font-bold text-[#102A43]">No matching faculty found</p>
          <p className="mt-1 text-sm text-[#263746]/75">
            Try clearing your search term or selecting &ldquo;All Subjects&rdquo;.
          </p>
        </div>
      ) : (
        <div className="space-y-10">
          {visibleGroups.map((group) => (
            <div
              key={group.id}
              data-subject-group={group.id}
              className="rounded-2xl border border-slate-200/80 bg-[#F4F7FA]/55 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-[#102A43]/15 pb-3 mb-5">
                <div className="flex items-center gap-3">
                  <span className="h-6 w-1 rounded-full bg-[#D6AD60]" aria-hidden="true" />
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#102A43]">
                    {group.subject}
                  </h3>
                </div>
                <span className="rounded-full bg-white border border-slate-200 px-3 py-1 text-xs font-semibold text-[#1769AA]">
                  {group.teachers.length} {group.teachers.length === 1 ? 'Educator' : 'Educators'}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.teachers.map((teacher) => (
                  <FacultyCard
                    key={teacher.id}
                    teacher={teacher}
                    onSelect={onSelectTeacher}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export const FacultyPage: React.FC = () => {
  const { academicHeads, subjectExperts, wings } = facultyStructuredData;

  const [activeWingId, setActiveWingId] = useState<string>(wings[0]?.id ?? 'pgt');
  const [wingSubject, setWingSubject] = useState<string>('all');
  const [expertSubject, setExpertSubject] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTeacher, setSelectedTeacher] = useState<FacultyMember | null>(null);

  const activeWing = wings.find((w) => w.id === activeWingId) ?? wings[0];

  const handleWingChange = (wingId: string) => {
    setActiveWingId(wingId);
    setWingSubject('all');
    setSearchQuery('');
  };

  return (
    <main className="bg-white">
      <PageHeader
        eyebrow="Faculty & Governance"
        title="83+ Scholars & Mentors Dedicated to Student Growth"
        description="Explore our Academic Heads, Subject Experts, and subject-wise faculty departments across PGT, Secondary (TGT-II), Middle (TGT-I), and Primary Wings."
        image="https://webcp.enablesoft.in/WebsiteImages/56_1/FlashPhoto/638557719297221308.jpeg"
      />

      {/* Academic Heads */}
      <section id="heads" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Academic Leadership
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43]">Academic Heads</h2>
            <p className="mt-2 text-sm text-[#263746]/80">
              Click any profile card to view full verified faculty details.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {academicHeads.map((head) => (
              <button
                key={head.id}
                type="button"
                onClick={() => setSelectedTeacher(head)}
                className="group h-full rounded-2xl border border-slate-200 bg-[#F4F7FA]/60 hover:bg-white hover:shadow-md hover:border-[#1769AA]/40 p-6 text-center transition-all cursor-pointer flex flex-col items-center"
              >
                <TeacherAvatar
                  src={head.image}
                  name={head.name}
                  className="h-32 w-28 shadow-md border-2 border-white"
                />
                <h3 className="mt-4 font-display text-lg font-bold text-[#102A43] group-hover:text-[#1769AA] transition-colors">
                  {head.name}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[#1769AA]">{head.designation}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Subject Experts (Subject-wise) */}
      <section id="experts" className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
              Foundation &amp; Competitive Wing
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43]">
              Subject Experts (Physics, Chemistry, Biology &amp; Mathematics)
            </h2>
          </div>

          <WingSubjectBrowser
            wing={subjectExperts}
            selectedSubject={expertSubject}
            onSelectSubject={setExpertSubject}
            onSelectTeacher={setSelectedTeacher}
          />
        </div>
      </section>

      {/* Teaching Faculty Directory by Wing (Subject-wise) */}
      <section id="teaching" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                Departmental Educators
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43]">
                Faculty Directory by Wing
              </h2>
              <p className="mt-2 text-sm text-[#263746]/80">
                Organised by teaching wing and subject department, preserving the official RPS
                Dharuhera faculty structure.
              </p>
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={`Search in ${activeWing.shortLabel}...`}
                aria-label={`Search faculty in ${activeWing.shortLabel}`}
                className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-[#263746] focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
              />
            </div>
          </div>

          {/* Wing Category Tabs */}
          <div
            className="flex flex-wrap gap-2 border-b border-slate-200 pb-4"
            role="tablist"
            aria-label="Faculty teaching wings"
          >
            {wings.map((wing) => {
              const isActive = wing.id === activeWing.id;
              return (
                <button
                  key={wing.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleWingChange(wing.id)}
                  className={`rounded-full px-4 py-2.5 text-xs font-semibold transition cursor-pointer ${
                    isActive
                      ? 'bg-[#102A43] text-white shadow-sm'
                      : 'bg-[#F4F7FA] text-[#263746] hover:bg-slate-200/80'
                  }`}
                >
                  {wing.title} ({wing.totalRecords})
                </button>
              );
            })}
          </div>

          {/* Active Wing Subject-wise Browser */}
          <WingSubjectBrowser
            key={activeWing.id}
            wing={activeWing}
            selectedSubject={wingSubject}
            onSelectSubject={setWingSubject}
            searchQuery={searchQuery}
            onSelectTeacher={setSelectedTeacher}
          />
        </div>
      </section>

      {/* Managing Committee */}
      <section id="committee" className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
            <Users className="h-4 w-4" />
            <span>Governance</span>
          </div>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-8">
            School Managing Committee
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {MANAGING_COMMITTEE.map((m) => (
              <div
                key={m.name + m.designation}
                className="rounded-xl bg-white border border-slate-200 p-5 text-center shadow-sm"
              >
                <p className="text-sm font-bold text-[#102A43]">{m.name}</p>
                <p className="mt-1 text-xs font-medium text-[#1769AA]">{m.designation}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TeacherDetailModal
        teacher={selectedTeacher}
        onClose={() => setSelectedTeacher(null)}
      />
    </main>
  );
};
