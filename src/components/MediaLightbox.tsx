import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { ResilientImage } from './ResilientImage';

export interface LightboxPayload {
  src: string;
  title: string;
  caption: string;
  specs: string;
}

interface MediaLightboxProps {
  item: LightboxPayload | null;
  onClose: () => void;
}

export const MediaLightbox: React.FC<MediaLightboxProps> = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#13221B]/90 backdrop-blur-sm p-4 md:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
    >
      <div
        className="relative w-full max-w-5xl bg-[#FAF7F2] text-[#181512] rounded-2xl overflow-hidden shadow-studio"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FAF7F2]/90 text-[#181512] hover:bg-[#1C3128] hover:text-[#F5F0E8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3128]"
          aria-label="Close media viewer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="aspect-[16/10] w-full bg-[#E8E1D5] overflow-hidden">
          <ResilientImage
            src={item.src}
            alt={item.title}
            title={item.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-6 py-5 border-t border-[#DFD5C7]">
          <div>
            <h3 className="text-lg font-medium text-[#181512]">{item.title}</h3>
            <p className="text-sm text-[#5A524A] mt-0.5">{item.caption}</p>
          </div>
          <p className="font-spec text-xs text-[#5A524A] whitespace-nowrap shrink-0">
            {item.specs}
          </p>
        </div>
      </div>
    </div>
  );
};
