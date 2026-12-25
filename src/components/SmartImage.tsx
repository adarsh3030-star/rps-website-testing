import React, { useState } from 'react';
import { SCHOOL_INFO } from '../data/schoolData';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  fallbackSrc = SCHOOL_INFO.heroCampusImages[1],
  alt = 'RPS Public School, Dharuhera',
  className = '',
  ...props
}) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const normalizedSrc = src?.trim() || '';
  const resolvedSrc = normalizedSrc || fallbackSrc;
  const imgSrc = failedSrc === resolvedSrc ? fallbackSrc : resolvedSrc;

  return (
    <img
      key={resolvedSrc}
      src={imgSrc}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (resolvedSrc !== fallbackSrc && failedSrc !== resolvedSrc) {
          setFailedSrc(resolvedSrc);
        }
      }}
      className={className}
      {...props}
    />
  );
};
