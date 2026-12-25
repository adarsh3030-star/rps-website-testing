import React, { useState } from 'react';

interface TeacherAvatarProps {
  src: string;
  name: string;
  className?: string;
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/\b(Mr|Ms|Mrs|Dr|Prof|Sh|Smt|Late)\.?\s+/gi, '')
    .trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (!parts.length) return 'RP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export const TeacherAvatar: React.FC<TeacherAvatarProps> = ({
  src,
  name,
  className = 'h-24 w-20',
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const resolvedSrc = src?.trim() || '';
  const showFallback = !resolvedSrc || failedSrc === resolvedSrc;

  if (showFallback) {
    return (
      <div
        role="img"
        aria-label={`${name} portrait unavailable`}
        className={`${className} shrink-0 rounded-xl bg-gradient-to-br from-[#102A43] to-[#1769AA] text-[#D6AD60] flex flex-col items-center justify-center border border-[#D6AD60]/40 select-none`}
      >
        <span className="font-display text-lg font-bold tracking-wide leading-none">
          {getInitials(name)}
        </span>
      </div>
    );
  }

  return (
    <div className={`${className} shrink-0 overflow-hidden rounded-xl bg-slate-100 border border-slate-200/80`}>
      <img
        key={resolvedSrc}
        src={resolvedSrc}
        alt={name}
        loading="lazy"
        onError={() => {
          if (failedSrc !== resolvedSrc) setFailedSrc(resolvedSrc);
        }}
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
};
