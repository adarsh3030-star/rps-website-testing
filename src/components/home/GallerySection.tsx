import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Expand, Play, Video } from 'lucide-react';
import { activitiesExtraData, mediaData } from '../../data/schoolData';
import { type LightboxItem, LightboxModal } from '../LightboxModal';
import { RevealOnScroll } from '../RevealOnScroll';
import { SmartImage } from '../SmartImage';

type GalleryFilter = 'All' | 'Cultural' | 'Academics' | 'Sports' | 'Excursions';

interface GalleryTile {
  src: string;
  title: string;
  category: Exclude<GalleryFilter, 'All'>;
  tall?: boolean;
}

export const GallerySection: React.FC = () => {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);

  const tiles: GalleryTile[] = useMemo(() => {
    const pick = (substr: string) =>
      mediaData.albums.find((a) => a.title.toLowerCase().includes(substr.toLowerCase()));

    const list: GalleryTile[] = [
      {
        src: mediaData.albums[0]?.coverUrl || '',
        title: mediaData.albums[0]?.title || 'Primary Sports Meets',
        category: 'Sports',
        tall: true,
      },
      {
        src: pick('UDBHAV')?.coverUrl || mediaData.albums[1]?.coverUrl || '',
        title: pick('UDBHAV')?.title || 'Annual Day UDBHAV',
        category: 'Cultural',
      },
      {
        src: pick('Olympiad Felicitation')?.coverUrl || mediaData.albums[10]?.coverUrl || '',
        title: pick('Olympiad Felicitation')?.title || '7th RPS Olympiad Felicitation',
        category: 'Academics',
      },
      {
        src: activitiesExtraData.jimCorbett[0] || mediaData.albums[3]?.coverUrl || '',
        title: 'Educational Excursion — Jim Corbett National Park',
        category: 'Excursions',
        tall: true,
      },
      {
        src: pick('NAVRUPA')?.coverUrl || mediaData.albums[2]?.coverUrl || '',
        title: pick('NAVRUPA')?.title || 'Primary Wing Event - Navrupa',
        category: 'Cultural',
      },
      {
        src: pick('Badminton')?.coverUrl || mediaData.albums[19]?.coverUrl || '',
        title: 'Inter-School Badminton Tournament',
        category: 'Sports',
      },
      {
        src: pick('Orahi')?.coverUrl || mediaData.albums[16]?.coverUrl || '',
        title: 'Founder Internships Programme with Orahi (Google)',
        category: 'Academics',
      },
      {
        src: activitiesExtraData.educationalTour[0] || mediaData.albums[5]?.coverUrl || '',
        title: 'Student Educational Excursion Tour',
        category: 'Excursions',
      },
      {
        src: pick('Investiture')?.coverUrl || mediaData.albums[18]?.coverUrl || '',
        title: 'Investiture Ceremony 2025',
        category: 'Cultural',
      },
    ];
    return list.filter((x) => Boolean(x.src));
  }, []);

  const visibleTiles =
    filter === 'All' ? tiles : tiles.filter((tile) => tile.category === filter);

  const lightboxItems: LightboxItem[] = visibleTiles.map((t) => ({
    src: t.src,
    title: t.title,
    subtitle: `Category: ${t.category}`,
    type: 'image',
  }));

  const videoItems: LightboxItem[] = mediaData.youtubeVideos.slice(0, 3).map((v, i) => ({
    src: v.embedUrl,
    title: `RPS Public School Dharuhera — Campus Highlight Film ${i + 1}`,
    type: 'youtube',
  }));

  return (
    <section className="py-20 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                Photo &amp; Video Archive
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
                Moments That Define RPS Dharuhera
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-lg border border-[#102A43] px-5 py-2.5 text-sm font-semibold text-[#102A43] hover:bg-[#102A43] hover:text-white transition shrink-0 self-start lg:self-auto"
            >
              <span>Browse All {mediaData.albums.length} Albums</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </RevealOnScroll>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(['All', 'Cultural', 'Academics', 'Sports', 'Excursions'] as GalleryFilter[]).map(
            (cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  filter === cat
                    ? 'bg-[#102A43] text-white'
                    : 'bg-[#F4F7FA] text-[#263746] hover:bg-slate-200/70'
                }`}
              >
                {cat}
              </button>
            )
          )}
        </div>

        {/* Masonry-style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {visibleTiles.map((item, idx) => (
            <button
              key={item.title + idx}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative block w-full break-inside-avoid rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70 text-left cursor-pointer shadow-sm hover:shadow-xl transition-shadow"
            >
              <SmartImage
                src={item.src}
                alt={item.title}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                  item.tall ? 'h-80 sm:h-96' : 'h-60'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/85 via-[#102A43]/15 to-transparent opacity-85 group-hover:opacity-95 transition-opacity" />
              <div className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/15 backdrop-blur-sm text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Expand className="h-4 w-4" />
              </div>
              <div className="absolute bottom-0 inset-x-0 p-4 text-white">
                <span className="inline-block text-[10px] font-semibold uppercase tracking-wider text-[#D6AD60]">
                  {item.category}
                </span>
                <p className="mt-0.5 text-sm font-semibold leading-snug">{item.title}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Video Gallery Preview Strip */}
        <RevealOnScroll delayMs={120}>
          <div className="mt-14 pt-12 border-t border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-2.5">
                <Video className="h-5 w-5 text-[#1769AA]" />
                <h3 className="font-display text-2xl font-bold text-[#102A43]">
                  Campus Video Highlights
                </h3>
              </div>
              <Link
                to="/gallery#videos"
                className="text-sm font-semibold text-[#1769AA] hover:text-[#102A43] inline-flex items-center gap-1"
              >
                <span>Open Full Video Gallery</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {mediaData.youtubeVideos.slice(0, 3).map((vid, idx) => (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideoIndex(idx)}
                  className="group relative rounded-2xl overflow-hidden aspect-video bg-[#102A43] border border-slate-200 shadow-sm hover:shadow-xl transition cursor-pointer text-left"
                >
                  <SmartImage
                    src={vid.thumbnailUrl}
                    alt={`RPS Dharuhera Video ${idx + 1}`}
                    className="h-full w-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-[#102A43]/35 group-hover:bg-[#102A43]/20 transition-colors flex items-center justify-center">
                    <span className="h-14 w-14 rounded-full bg-[#D6AD60] text-[#102A43] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="h-6 w-6 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </RevealOnScroll>
      </div>

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />

      <LightboxModal
        items={videoItems}
        activeIndex={activeVideoIndex}
        onClose={() => setActiveVideoIndex(null)}
        onChangeIndex={setActiveVideoIndex}
      />
    </section>
  );
};
