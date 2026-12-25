import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { type LightboxItem, LightboxModal } from '../components/LightboxModal';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { facilitiesData } from '../data/schoolData';

const CATEGORIES = [
  'All',
  'Academics & Tech',
  'Science Labs',
  'Sports & Athletics',
  'Campus & Performing Arts',
  'Student Care & Wellness',
];

export const FacilitiesPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();
  const [category, setCategory] = useState('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  if (slug) {
    const facility = facilitiesData.find(
      (f) => f.slug.toLowerCase() === slug.toLowerCase()
    );

    if (!facility) {
      return (
        <main className="py-24 text-center max-w-2xl mx-auto px-4">
          <h1 className="font-display text-3xl font-bold text-[#102A43]">Facility Not Found</h1>
          <Link
            to="/facilities"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Facilities</span>
          </Link>
        </main>
      );
    }

    const lightboxItems: LightboxItem[] = facility.images.map((src, i) => ({
      src,
      title: `${facility.title} — Photo ${i + 1}`,
      type: 'image',
    }));

    return (
      <main className="bg-white">
        <PageHeader
          eyebrow={facility.category}
          title={facility.title}
          description="Authentic campus infrastructure at RPS Public School, Dharuhera."
          image={facility.images[0]}
        />

        <section className="py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/facilities"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1769AA] hover:text-[#102A43] mb-8"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Campus Facilities</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block rounded-full bg-[#F4F7FA] px-3 py-1 text-xs font-semibold text-[#1769AA]">
                  {facility.category}
                </span>
                <h2 className="font-display text-3xl font-bold text-[#102A43]">{facility.title}</h2>
                <p className="text-base text-[#263746] leading-relaxed whitespace-pre-line">
                  {facility.description ||
                    `${facility.title} is an integral part of our 5-acre campus infrastructure, supporting student excellence and holistic growth at RPS Public School, Dharuhera.`}
                </p>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {facility.images.map((img, i) => (
                    <button
                      key={img + i}
                      type="button"
                      onClick={() => setLightboxIdx(i)}
                      className="group relative rounded-xl overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-100 cursor-pointer"
                    >
                      <SmartImage
                        src={img}
                        alt={`${facility.title} ${i + 1}`}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-3 right-3 h-8 w-8 rounded-full bg-[#102A43]/70 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition">
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>
                  ))}
                </div>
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
  }

  const visible =
    category === 'All'
      ? facilitiesData
      : facilitiesData.filter((f) => f.category === category);

  return (
    <main className="bg-white">
      <PageHeader
        eyebrow="Campus Infrastructure"
        title="World-Class Facilities Across 5 Acres"
        description="Explore our specialized laboratories, smart classrooms, 300+ seat auditorium, dedicated sports academies, creative studios, medical care, and 100+ bus fleet."
        image={facilitiesData[0]?.images[0]}
      />

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 mb-10">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  category === cat
                    ? 'bg-[#102A43] text-white'
                    : 'bg-[#F4F7FA] text-[#263746] hover:bg-slate-200/70'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map((f) => (
              <Link
                key={f.slug}
                to={`/facilities/${f.slug}`}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative h-52 bg-slate-100 overflow-hidden">
                  <SmartImage
                    src={f.images[0]}
                    alt={f.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#102A43]">
                    {f.category}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="font-display text-xl font-bold text-[#102A43] group-hover:text-[#1769AA] transition-colors">
                    {f.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#263746]/80 line-clamp-3 flex-1">
                    {f.description ||
                      `Explore ${f.title} photography and student amenities at RPS Public School, Dharuhera.`}
                  </p>
                  <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-[#1769AA]">
                    <span>{f.images.length} Official Photo{f.images.length === 1 ? '' : 's'}</span>
                    <span className="inline-flex items-center gap-1">
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};
