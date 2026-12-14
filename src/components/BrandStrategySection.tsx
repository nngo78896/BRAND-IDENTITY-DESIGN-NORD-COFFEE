import React from 'react';
import { ArrowDownRight, Maximize2 } from 'lucide-react';
import { BRAND_PHOTOS, MOODBOARD_ITEMS, STRATEGY_PILLARS } from '../data/brandData';
import { ResilientImage } from './ResilientImage';
import { LightboxPayload } from './MediaLightbox';

interface BrandStrategySectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export const BrandStrategySection: React.FC<BrandStrategySectionProps> = ({
  onOpenLightbox,
}) => {
  return (
    <>
      {/* 01. Brand Introduction — High-Contrast Deep Forest Opening */}
      <section
        id="introduction"
        className="bg-[#13221B] text-[#F5F0E8] pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[#253D32]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Left Column: Bold Editorial Typographic Hierarchy */}
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="font-spec text-xs tracking-[0.16em] uppercase text-[#C9B9A3] mb-6">
                  Brand Identity Case Study · Copenhagen · Specialty Coffee
                </p>

                <h1 className="text-[clamp(2.85rem,5.4vw,4.9rem)] font-bold tracking-[-0.03em] leading-[0.98] text-[#FAF7F2]">
                  Slow Mornings.
                  <span className="block font-editorial italic font-medium text-[#DFD5C7] mt-2">
                    Better Coffee.
                  </span>
                </h1>

                <p className="mt-7 text-[16.5px] leading-[1.68] text-[#DFD5C7]/90 max-w-xl">
                  NORD COFFEE is an international specialty roaster anchored in Scandinavian
                  architectural clarity. Crafted for urban creatives aged 22–38, the system
                  unites matte forest packaging, expressive editorial typography, and warm
                  everyday ritual.
                </p>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#identity"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#F5F0E8] text-[#13221B] text-sm font-semibold rounded-lg hover:bg-[#FAF7F2] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5F0E8]"
                >
                  Explore Identity System
                  <ArrowDownRight className="w-4 h-4" />
                </a>
                <a
                  href="#packaging"
                  className="inline-flex items-center gap-2 px-5 py-3.5 border border-[#C9B9A3]/45 text-[#FAF7F2] text-sm font-medium rounded-lg hover:bg-[#1C3128] transition-colors whitespace-nowrap shrink-0"
                >
                  View Packaging &amp; Mockups
                </a>
              </div>
            </div>

            {/* Right Column: Real Studio Product Suite Hero */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[400px] lg:min-h-[520px] rounded-2xl overflow-hidden border border-[#F5F0E8]/15 bg-[#1C3128] shadow-studio">
                <ResilientImage
                  src={BRAND_PHOTOS.realPackagingHero}
                  alt="NORD COFFEE real studio packaging suite: coffee pouch, takeaway cup, kraft bag, and ceramic dripper"
                  title="NORD COFFEE Packaging Suite"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#111F19]/75 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-spec text-[11px] text-[#C9B9A3] uppercase tracking-wider">
                      Physical Brand Suite
                    </p>
                    <p className="text-sm font-medium text-[#FAF7F2] mt-0.5">
                      250g Matte Pouch · 12oz Cup · Kraft Carrier
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        src: BRAND_PHOTOS.realPackagingHero,
                        title: '01. NORD COFFEE Physical Product Suite',
                        caption:
                          'Studio product photography of the 250g matte forest coffee pouch, cream takeaway cup, kraft carrier bag, and stoneware pour-over dripper.',
                        specs: 'Travertine Plinth · Natural Morning Light · Commercial Studio',
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FAF7F2] text-[#181512] text-xs font-semibold hover:bg-[#DFD5C7] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    Inspect Photo
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Case Study Metadata Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-14 pt-8 border-t border-[#F5F0E8]/15">
            <div>
              <p className="font-spec text-[11px] text-[#C9B9A3] mb-1">Brand &amp; Sector</p>
              <p className="text-sm font-semibold text-[#FAF7F2]">
                NORD COFFEE · Specialty Roaster
              </p>
            </div>
            <div>
              <p className="font-spec text-[11px] text-[#C9B9A3] mb-1">Core Audience</p>
              <p className="text-sm font-semibold text-[#FAF7F2] tabular-nums">
                Urban Creatives, Ages 22–38
              </p>
            </div>
            <div>
              <p className="font-spec text-[11px] text-[#C9B9A3] mb-1">Deliverables</p>
              <p className="text-sm font-semibold text-[#FAF7F2]">
                Logo, Guidelines, Print, Digital
              </p>
            </div>
            <div>
              <p className="font-spec text-[11px] text-[#C9B9A3] mb-1">Brand Voice</p>
              <p className="font-editorial italic text-lg text-[#FAF7F2]">
                Minimal, Warm, Authentic
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Marquee Divider */}
      <div className="border-b border-[#DFD5C7] bg-[#C9B9A3] py-3.5 overflow-hidden select-none">
        <div className="animate-nord-marquee text-xs font-spec font-medium tracking-[0.2em] uppercase text-[#181512]">
          <span className="mx-6">NORD COFFEE BRAND SYSTEM</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">SLOW MORNINGS. BETTER COFFEE.</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">SCANDINAVIAN SPECIALTY ROASTERS</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">DEEP FOREST · WARM CREAM · COFFEE BROWN · MUTED SAND</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">NORD COFFEE BRAND SYSTEM</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">SLOW MORNINGS. BETTER COFFEE.</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">SCANDINAVIAN SPECIALTY ROASTERS</span>
          <span aria-hidden="true">·</span>
          <span className="mx-6">DEEP FOREST · WARM CREAM · COFFEE BROWN · MUTED SAND</span>
          <span aria-hidden="true">·</span>
        </div>
      </div>

      {/* 02. Brand Strategy & Positioning — Crisp Warm Cream */}
      <section id="strategy" className="py-20 md:py-28 border-b border-[#DFD5C7] bg-[#F5F0E8]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5">
              <p className="font-spec text-xs text-[#4A3222] mb-3">02. Brand Strategy</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-[#181512]">
                Positioning built on{' '}
                <span className="font-editorial italic font-medium text-[#1C3128]">
                  calm ritual,
                </span>{' '}
                not café noise.
              </h2>
            </div>
            <div className="lg:col-span-7 flex flex-col justify-end">
              <p className="text-[16px] leading-[1.7] text-[#4C453E]">
                International urban coffee culture is saturated with either cold
                hyper-industrial minimalism or loud craft-hipster clutter. NORD COFFEE
                claims the serene middle ground: modern specialty coffee guided by
                Scandinavian functional clarity, honest materiality, and approachable warmth.
              </p>
            </div>
          </div>

          {/* 4 Strategy Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {STRATEGY_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl p-6 flex flex-col justify-between shadow-card-flat"
              >
                <div>
                  <span className="font-editorial italic text-3xl font-medium text-[#1C3128]">
                    {pillar.index}
                  </span>
                  <h3 className="text-lg font-bold tracking-tight text-[#181512] mt-3 mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4C453E]">{pillar.summary}</p>
                </div>
                <p className="font-spec text-[11px] text-[#5A524A] mt-6 pt-4 border-t border-[#E8E1D5]">
                  {pillar.detail}
                </p>
              </article>
            ))}
          </div>

          {/* Personality Traits & Audience Profile */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 bg-[#4A3222] text-[#F5F0E8] rounded-xl p-8 md:p-10 flex flex-col justify-between">
              <div>
                <p className="font-spec text-xs text-[#DFD5C7] mb-4">
                  Brand Personality Matrix
                </p>
                <p className="font-editorial italic text-2xl md:text-3xl leading-snug text-[#FAF7F2]">
                  “Minimal without feeling sterile. Warm without becoming rustic.
                  Refined, authentic, and effortlessly approachable.”
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-8 pt-6 border-t border-[#F5F0E8]/20 text-sm">
                <div>
                  <p className="font-semibold text-[#FAF7F2]">Minimal</p>
                  <p className="text-xs text-[#DFD5C7]/80 mt-0.5">Clear grids</p>
                </div>
                <div>
                  <p className="font-semibold text-[#FAF7F2]">Warm</p>
                  <p className="text-xs text-[#DFD5C7]/80 mt-0.5">Cream &amp; oak</p>
                </div>
                <div>
                  <p className="font-semibold text-[#FAF7F2]">Authentic</p>
                  <p className="text-xs text-[#DFD5C7]/80 mt-0.5">Origin truth</p>
                </div>
                <div>
                  <p className="font-semibold text-[#FAF7F2]">Refined</p>
                  <p className="text-xs text-[#DFD5C7]/80 mt-0.5">Tailored type</p>
                </div>
                <div>
                  <p className="font-semibold text-[#FAF7F2]">Approachable</p>
                  <p className="text-xs text-[#DFD5C7]/80 mt-0.5">Plain notes</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl p-8 md:p-10 flex flex-col justify-between">
              <div>
                <p className="font-spec text-xs text-[#1C3128] mb-3">
                  Target Audience · Ages 22–38
                </p>
                <h3 className="text-2xl font-bold tracking-tight text-[#181512] mb-3">
                  Design-Literate Urban Ritualists
                </h3>
                <p className="text-sm leading-relaxed text-[#4C453E]">
                  Architects, independent founders, creative directors, and specialty coffee
                  enthusiasts across international urban hubs. They value tactile print
                  craft, responsible sourcing, and an unhurried morning pause.
                </p>
              </div>
              <div className="mt-6 pt-5 border-t border-[#E8E1D5] flex items-center justify-between text-xs text-[#5A524A] font-spec">
                <span>Channels: Retail · D2C · Café</span>
                <span className="tabular-nums">250g Whole Bean</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03. Moodboard & Photography Direction — Gallery Charcoal Canvas */}
      <section
        id="moodboard"
        className="py-20 md:py-28 bg-[#181512] text-[#F5F0E8] border-b border-[#2D2722]"
      >
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-spec text-xs text-[#C9B9A3] mb-3">
                03. Moodboard &amp; Photography Direction
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.025em] text-[#FAF7F2]">
                Tactile mornings,{' '}
                <span className="font-editorial italic font-medium text-[#C9B9A3]">
                  natural shadow.
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#C9B9A3] max-w-md leading-relaxed">
              Click any moodboard plate for full-screen inspection. Art direction pairs soft
              Nordic window daylight with pale oak, porous travertine, and raw linen.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {MOODBOARD_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    src: item.imageSrc,
                    title: item.title,
                    caption: item.caption,
                    specs: item.specs,
                  })
                }
                className={`group text-left bg-[#231E1A] border border-[#362E28] rounded-2xl overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9B9A3] ${
                  idx === 0 ? 'md:col-span-12 lg:col-span-6' : 'md:col-span-6 lg:col-span-3'
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#2D2722] ${
                    idx === 0 ? 'aspect-[16/11] lg:aspect-[4/3]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={item.imageSrc}
                    alt={item.title}
                    title={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-3.5 right-3.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#181512]/80 text-[#FAF7F2] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                </div>
                <div className="p-5">
                  <p className="font-spec text-[11px] text-[#C9B9A3]">{item.category}</p>
                  <h3 className="text-base font-semibold text-[#FAF7F2] mt-1">{item.title}</h3>
                  <p className="text-sm text-[#DFD5C7]/80 mt-1.5 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Photography Direction Rules Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 bg-[#231E1A] border border-[#362E28] rounded-xl p-7">
            <div>
              <p className="text-sm font-semibold text-[#FAF7F2]">01. Lighting &amp; Mood</p>
              <p className="text-sm text-[#C9B9A3] mt-1.5 leading-relaxed">
                Directional 8:00 AM window sunlight with gentle architectural shadows. Never
                harsh flash, neon grading, or artificial studio gloss.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FAF7F2]">02. Surface Palette</p>
              <p className="text-sm text-[#C9B9A3] mt-1.5 leading-relaxed">
                Raw pale oak, porous travertine stone, unbleached oatmeal linen, and matte
                speckled ceramics echoing Warm Cream and Muted Sand.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-[#FAF7F2]">03. Framing &amp; Lens</p>
              <p className="text-sm text-[#C9B9A3] mt-1.5 leading-relaxed">
                35mm and 50mm prime perspectives with natural depth of field, calm negative
                space for typography, and authentic hand gestures.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
