import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Camera, Play, Search } from 'lucide-react';
import { type LightboxItem, LightboxModal } from '../components/LightboxModal';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { galleryAlbumsData, mediaData } from '../data/schoolData';

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [visibleCount, setVisibleCount] = useState(24);
  const [videoIdx, setVideoIdx] = useState<number | null>(null);

  const totalPhotos = useMemo(
    () => galleryAlbumsData.reduce((sum, album) => sum + album.photoCount, 0),
    []
  );

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    galleryAlbumsData.forEach((album) => {
      counts.set(album.category, (counts.get(album.category) ?? 0) + 1);
    });
    return [
      { name: 'All', count: galleryAlbumsData.length },
      ...[...counts.entries()]
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({ name, count })),
    ];
  }, []);

  const filteredAlbums = useMemo(() => {
    const q = search.trim().toLowerCase();
    return galleryAlbumsData.filter((album) => {
      const matchCat = selectedCategory === 'All' || album.category === selectedCategory;
      if (!matchCat) return false;
      if (!q) return true;
      return (
        album.title.toLowerCase().includes(q) ||
        album.category.toLowerCase().includes(q) ||
        (album.verifiedDate ?? '').toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, search]);

  const visibleAlbums = filteredAlbums.slice(0, visibleCount);

  const videoItems: LightboxItem[] = mediaData.youtubeVideos.map((v, i) => ({
    id: v.id,
    src: v.embedUrl,
    title: `RPS Public School Dharuhera — Campus Video ${i + 1}`,
    type: 'youtube',
  }));

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    setVisibleCount(24);
  };

  return (
    <main className="bg-white">
      <PageHeader
        eyebrow="Photo & Video Gallery"
        title="Campus Memories & Official Album Archive"
        description={`Explore ${galleryAlbumsData.length} official photo albums (${totalPhotos.toLocaleString()} authentic photographs) and campus films from RPS Public School, Dharuhera.`}
        image={galleryAlbumsData[0]?.coverUrl}
      />

      {/* Photo Albums */}
      <section id="photos" className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
                Album-Based Archive
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-[#102A43]">
                Photo Albums ({filteredAlbums.length})
              </h2>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setVisibleCount(24);
                }}
                placeholder="Search albums, events, or year..."
                aria-label="Search gallery albums"
                className="w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 py-2.5 text-sm text-[#263746] focus:border-[#1769AA] focus:outline-none focus:ring-2 focus:ring-[#1769AA]/20"
              />
            </div>
          </div>

          {/* Category Filter Pills */}
          <div
            className="flex flex-wrap gap-2 border-b border-slate-200 pb-5"
            role="group"
            aria-label="Filter albums by category"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat.name;
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleCategorySelect(cat.name)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    active
                      ? 'bg-[#102A43] text-white shadow-sm'
                      : 'bg-[#F4F7FA] text-[#263746] border border-slate-200/80 hover:bg-slate-200/70'
                  }`}
                >
                  {cat.name === 'All' ? 'All Albums' : cat.name} ({cat.count})
                </button>
              );
            })}
          </div>

          {/* Responsive Album Cards Grid */}
          {visibleAlbums.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-[#F4F7FA]/60 p-12 text-center">
              <p className="font-display text-xl font-bold text-[#102A43]">No matching albums found</p>
              <p className="mt-1 text-sm text-[#263746]/75">
                Try clearing your search query or choosing another category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleAlbums.map((album) => (
                <article
                  key={album.id}
                  data-album-id={album.id}
                  className="group h-full flex flex-col rounded-2xl bg-white border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl hover:border-[#1769AA]/40 transition-all duration-300"
                >
                  <Link
                    to={`/gallery/${album.id}`}
                    className="relative aspect-[16/10] overflow-hidden bg-slate-100 block"
                  >
                    <SmartImage
                      src={album.coverThumb || album.coverUrl}
                      fallbackSrc={album.coverUrl}
                      alt={album.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#102A43]/70 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#102A43]/90 backdrop-blur-sm border border-[#D6AD60]/40 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#D6AD60]">
                      {album.category}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[#102A43] shadow-sm">
                      <Camera className="h-3.5 w-3.5 text-[#1769AA]" />
                      <span>
                        {album.photoCount} {album.photoCount === 1 ? 'Photo' : 'Photos'}
                      </span>
                    </span>
                  </Link>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      {album.verifiedDate && (
                        <p className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500 mb-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#D6AD60]" />
                          <span>{album.verifiedDate}</span>
                        </p>
                      )}
                      <h3 className="font-display text-lg font-bold text-[#102A43] group-hover:text-[#1769AA] transition-colors leading-snug line-clamp-2">
                        <Link to={`/gallery/${album.id}`}>{album.title}</Link>
                      </h3>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[11px] font-mono text-slate-400">
                        ID: {album.albumId}
                      </span>
                      <Link
                        to={`/gallery/${album.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#102A43] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1769AA] transition-colors"
                      >
                        <span>View Album</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {visibleCount < filteredAlbums.length && (
            <div className="pt-4 text-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 24)}
                className="rounded-lg bg-[#102A43] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1769AA] transition cursor-pointer"
              >
                Load More Albums ({filteredAlbums.length - visibleCount} remaining)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Video Gallery */}
      <section id="videos" className="py-16 lg:py-20 bg-[#F4F7FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#1769AA]">
            Campus Films
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#102A43] mb-8">
            Video Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mediaData.youtubeVideos.map((vid, idx) => (
              <button
                key={vid.id}
                type="button"
                onClick={() => setVideoIdx(idx)}
                className="group relative rounded-2xl overflow-hidden aspect-video bg-[#102A43] border border-slate-200 cursor-pointer shadow-sm hover:shadow-xl transition"
              >
                <SmartImage
                  src={vid.thumbnailUrl}
                  alt={`RPS Video ${idx + 1}`}
                  className="h-full w-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#102A43]/30 flex items-center justify-center">
                  <span className="h-14 w-14 rounded-full bg-[#D6AD60] text-[#102A43] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="h-6 w-6 fill-current ml-0.5" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        items={videoItems}
        activeIndex={videoIdx}
        onClose={() => setVideoIdx(null)}
        onChangeIndex={setVideoIdx}
      />
    </main>
  );
};
