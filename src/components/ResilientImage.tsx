import React, { useState } from 'react';
import { NordMonogram } from './NordMarks';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  title,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E8E1D5] text-[#1C3128] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <NordMonogram className="w-12 h-12 opacity-60 mb-3" color="#1C3128" />
        <p className="text-sm font-medium tracking-wide">{title || alt}</p>
        <p className="text-xs text-[#5A524A] mt-1 font-spec">NORD COFFEE ARCHIVE</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};
