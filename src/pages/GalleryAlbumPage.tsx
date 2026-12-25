import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Camera, Expand } from 'lucide-react';
import { type LightboxItem, LightboxModal } from '../components/LightboxModal';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';
import { type GalleryAlbum, galleryAlbumsData } from '../data/schoolData';

interface GalleryAlbumViewProps {
  album: GalleryAlbum;
  prevAlbum: GalleryAlbum | null;
  nextAlbum: GalleryAlbum | null;
}

const GalleryAlbumView: React.FC<GalleryAlbumViewProps> = ({
  album,
  prevAlbum,
  nextAlbum,
}) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const lightboxItems: LightboxItem[] = album.photos.map((photo, idx) => ({
    id: photo.id,
    src: photo.url,
    title: photo.caption || album.title,
    subtitle: `${album.category}${album.verifiedDate ? ` · ${album.verifiedDate}` : ''} · Photo ${idx + 1} of ${album.photoCount}`,
    type: 'image',
  }));

  return (
    <main className="bg-white">
      <PageHeader
        eyebrow={album.category}
        title={album.title}
        description={
          album.verifiedDate
            ? `Official RPS Public School, Dharuhera gallery album (${album.verifiedDate}) containing ${album.photoCount} verified ${album.photoCount === 1 ? 'photograph' : 'photographs'}.`
            : `Official RPS Public School, Dharuhera gallery album containing ${album.photoCount} verified ${album.photoCount === 1 ? 'photograph' : 'photographs'}.`
        }
        image={album.coverUrl}
      />

      <section className="py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Album Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-6">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#102A43] hover:bg-[#102A43] hover:text-white hover:border-[#102A43] transition self-start"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Gallery</span>
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span className="rounded-full bg-[#102A43] px-3 py-1 font-semibold text-[#D6AD60]">
                {album.category}
              </span>
              {album.verifiedDate && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F7FA] border border-slate-200 px-3 py-1 font-semibold text-[#102A43]">
                  <Calendar className="h-3.5 w-3.5 text-[#1769AA]" />
                  <span>{album.verifiedDate}</span>
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F4F7FA] border border-slate-200 px-3 py-1 font-semibold text-[#102A43]">
                <Camera className="h-3.5 w-3.5 text-[#1769AA]" />
                <span>
                  {album.photoCount} {album.photoCount === 1 ? 'Photograph' : 'Photographs'}
                </span>
              </span>
            </div>
          </div>

          {/* Responsive Photographs Grid */}
          <div
            data-album-photos={album.id}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
          >
            {album.photos.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative rounded-xl overflow-hidden bg-slate-100 border border-slate-200/90 aspect-[4/3] cursor-pointer shadow-sm hover:shadow-lg transition-all text-left"
                aria-label={`Open ${album.title} photo ${idx + 1} in full-screen viewer`}
              >
                <SmartImage
                  src={photo.thumbUrl || photo.url}
                  fallbackSrc={photo.url}
                  alt={photo.caption || `${album.title} — Photo ${idx + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-[#102A43]/0 group-hover:bg-[#102A43]/35 transition-colors flex items-center justify-center">
                  <span className="h-10 w-10 rounded-full bg-white/90 text-[#102A43] flex items-center justify-center opacity-0 group-hover:opacity-100 scale-90 group-hover:scale-100 transition-all shadow-md">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
                {photo.caption && (
                  <p className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#102A43]/85 to-transparent p-2.5 text-[11px] font-medium text-white line-clamp-1">
                    {photo.caption}
                  </p>
                )}
              </button>
            ))}
          </div>

          {/* Adjacent Albums Navigation */}
          {(prevAlbum || nextAlbum) && (
            <div className="pt-10 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevAlbum ? (
                <Link
                  to={`/gallery/${prevAlbum.id}`}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-[#F4F7FA]/60 hover:bg-white hover:shadow-md p-4 transition"
                >
                  <ArrowLeft className="h-5 w-5 text-[#1769AA] shrink-0 transition-transform group-hover:-translate-x-1" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Previous Album
                    </p>
                    <p className="font-display text-sm font-bold text-[#102A43] truncate">
                      {prevAlbum.title}
                    </p>
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextAlbum && (
                <Link
                  to={`/gallery/${nextAlbum.id}`}
                  className="group flex items-center justify-end gap-4 rounded-2xl border border-slate-200 bg-[#F4F7FA]/60 hover:bg-white hover:shadow-md p-4 transition text-right"
                >
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                      Next Album
                    </p>
                    <p className="font-display text-sm font-bold text-[#102A43] truncate">
                      {nextAlbum.title}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-[#1769AA] shrink-0 transition-transform group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          )}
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

export const GalleryAlbumPage: React.FC = () => {
  const { albumId } = useParams<{ albumId: string }>();

  const albumIndex = galleryAlbumsData.findIndex(
    (a) => a.id === albumId || a.albumId === albumId
  );

  if (albumIndex === -1) {
    return (
      <main className="py-24 text-center max-w-2xl mx-auto px-4">
        <h1 className="font-display text-3xl font-bold text-[#102A43]">Album Not Found</h1>
        <p className="mt-3 text-sm text-[#263746]/80">
          The requested gallery album could not be found in the official RPS Public School,
          Dharuhera archive.
        </p>
        <Link
          to="/gallery"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#102A43] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1769AA] transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Gallery</span>
        </Link>
      </main>
    );
  }

  const album = galleryAlbumsData[albumIndex];
  const prevAlbum = albumIndex > 0 ? galleryAlbumsData[albumIndex - 1] : null;
  const nextAlbum =
    albumIndex < galleryAlbumsData.length - 1 ? galleryAlbumsData[albumIndex + 1] : null;

  return (
    <GalleryAlbumView
      key={album.id}
      album={album}
      prevAlbum={prevAlbum}
      nextAlbum={nextAlbum}
    />
  );
};
