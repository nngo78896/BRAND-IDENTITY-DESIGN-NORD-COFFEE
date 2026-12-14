import { useState } from 'react';
import { Printer } from 'lucide-react';
import { BrandStrategySection } from './components/BrandStrategySection';
import { IdentitySystemSection } from './components/IdentitySystemSection';
import { LightboxPayload, MediaLightbox } from './components/MediaLightbox';
import { MockupsSection } from './components/MockupsSection';
import { NordHorizontalLogo, NordWordmark } from './components/NordMarks';

export default function App() {
  const [lightboxItem, setLightboxItem] = useState<LightboxPayload | null>(null);

  return (
    <div className="min-h-screen bg-[#F5F0E8] text-[#181512]">
      {/* 3-Zone Top Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#13221B]/95 backdrop-blur-md border-b border-[#253D32]">
        <div className="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#introduction"
            className="inline-flex items-center gap-2 text-[#FAF7F2] whitespace-nowrap shrink-0"
            aria-label="NORD COFFEE"
          >
            <NordWordmark className="h-[18px] w-auto" color="#FAF7F2" />
            <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#C9B9A3] uppercase">
              COFFEE
            </span>
          </a>

          {/* Zone 2: 5 Single-Line Navigation Links */}
          <nav
            aria-label="Case study sections"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#DFD5C7]"
          >
            <a
              href="#strategy"
              className="hover:text-[#FAF7F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Strategy
            </a>
            <a
              href="#moodboard"
              className="hover:text-[#FAF7F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Moodboard
            </a>
            <a
              href="#identity"
              className="hover:text-[#FAF7F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Identity
            </a>
            <a
              href="#packaging"
              className="hover:text-[#FAF7F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Packaging
            </a>
            <a
              href="#digital"
              className="hover:text-[#FAF7F2] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Digital
            </a>
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-[#13221B] bg-[#F5F0E8] rounded-lg hover:bg-[#FAF7F2] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F0E8]"
            >
              <Printer className="w-3.5 h-3.5" />
              Brand Guidelines PDF
            </button>
          </div>
        </div>
      </header>

      <main>
        <BrandStrategySection onOpenLightbox={setLightboxItem} />
        <IdentitySystemSection />
        <MockupsSection onOpenLightbox={setLightboxItem} />
      </main>

      {/* Editorial Footer */}
      <footer className="bg-[#FAF7F2] py-14 border-t border-[#DFD5C7]">
        <div className="max-w-[1200px] mx-auto px-6 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <NordHorizontalLogo color="#1C3128" />

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#5A524A]">
            <a href="#introduction" className="hover:text-[#1C3128] transition-colors">
              01. Introduction
            </a>
            <a href="#strategy" className="hover:text-[#1C3128] transition-colors">
              02. Strategy
            </a>
            <a href="#guidelines" className="hover:text-[#1C3128] transition-colors">
              05. Logo System
            </a>
            <a href="#stationery" className="hover:text-[#1C3128] transition-colors">
              09. Stationery
            </a>
            <a href="#digital" className="hover:text-[#1C3128] transition-colors">
              10. Digital
            </a>
          </div>

          <p className="font-spec text-xs text-[#5A524A]">
            NORD COFFEE Brand Identity Case Study · 2026
          </p>
        </div>
      </footer>

      <MediaLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
