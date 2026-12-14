import React, { useState } from 'react';
import { ArrowUpRight, Maximize2, Printer } from 'lucide-react';
import { BRAND_PHOTOS, COFFEE_ORIGINS, CoffeeOrigin } from '../data/brandData';
import { LightboxPayload } from './MediaLightbox';
import {
  NordMonogram,
  NordHorizontalLogo,
  NordSealLogo,
  NordWordmark,
} from './NordMarks';
import { ResilientImage } from './ResilientImage';

type SocialTemplateKey = 'drop' | 'quote' | 'brew';

interface MockupsSectionProps {
  onOpenLightbox: (payload: LightboxPayload) => void;
}

export const MockupsSection: React.FC<MockupsSectionProps> = ({ onOpenLightbox }) => {
  const [activeOriginId, setActiveOriginId] = useState<string>(COFFEE_ORIGINS[0].id);
  const [activeTemplate, setActiveTemplate] = useState<SocialTemplateKey>('drop');

  const activeOrigin: CoffeeOrigin =
    COFFEE_ORIGINS.find((o) => o.id === activeOriginId) ?? COFFEE_ORIGINS[0];

  return (
    <>
      {/* 08. Packaging System & Mockups — Real Commercial Product Photography */}
      <section id="packaging" className="py-20 md:py-28 bg-[#F5F0E8] border-b border-[#DFD5C7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-spec text-xs text-[#4A3222] mb-3">
                08. Packaging System &amp; Mockups
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.025em] text-[#181512]">
                Real matte pouches &amp;{' '}
                <span className="font-editorial italic font-medium text-[#1C3128]">
                  everyday vessels.
                </span>
              </h2>
            </div>

            {/* Interactive Single-Origin Label Spec Switcher */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#FAF7F2] border border-[#DFD5C7] rounded-lg">
              {COFFEE_ORIGINS.map((origin) => (
                <button
                  key={origin.id}
                  type="button"
                  onClick={() => setActiveOriginId(origin.id)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activeOriginId === origin.id
                      ? 'bg-[#1C3128] text-[#F5F0E8]'
                      : 'text-[#4C453E] hover:bg-[#EAE3D7]'
                  }`}
                >
                  {origin.country} · {origin.name}
                </button>
              ))}
            </div>
          </div>

          {/* Real Coffee Bag Photo + Coffee Label Spec Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Real Studio Coffee Bag Photograph */}
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: BRAND_PHOTOS.realCoffeeBag,
                  title: '250g Matte Forest Coffee Bag',
                  caption:
                    'Flat-bottom gusset specialty coffee pouch in matte deep forest green with uncoated warm cream label.',
                  specs: '250g Whole Bean · Travertine Plinth · Natural Studio Light',
                })
              }
              className="group lg:col-span-6 text-left bg-[#FAF7F2] border border-[#DFD5C7] rounded-2xl overflow-hidden shadow-card-flat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3128]"
            >
              <div className="relative aspect-[4/3] w-full bg-[#E8E1D5] overflow-hidden">
                <ResilientImage
                  src={BRAND_PHOTOS.realCoffeeBag}
                  alt="NORD COFFEE real matte deep forest green 250g coffee bag on travertine stone"
                  title="250g Coffee Bag Packaging"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF7F2]/90 text-[#181512] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-spec text-[11px] text-[#5A524A]">
                    01 · Coffee Bag Packaging
                  </p>
                  <h3 className="text-lg font-bold text-[#181512] mt-0.5">
                    250g Matte Forest Gusset Pouch
                  </h3>
                </div>
                <span className="font-spec text-xs text-[#1C3128] whitespace-nowrap shrink-0">
                  Cotton Label · {activeOrigin.batchCode}
                </span>
              </div>
            </button>

            {/* Coffee Label Architectural Spec Card */}
            <div className="lg:col-span-6 bg-[#FAF7F2] border border-[#DFD5C7] rounded-2xl p-8 md:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="font-spec text-xs text-[#5A524A]">
                    Coffee Label Architecture · 105 × 135 mm
                  </span>
                  <span className="font-spec text-xs font-medium text-[#1C3128] tabular-nums">
                    {activeOrigin.harvest}
                  </span>
                </div>

                <div className="bg-[#F5F0E8] border border-[#DFD5C7] rounded-xl p-6 md:p-7">
                  <div className="flex items-center justify-between pb-5 border-b border-[#DFD5C7]">
                    <NordHorizontalLogo color="#1C3128" />
                    <span className="font-spec text-xs text-[#5A524A] tabular-nums">
                      {activeOrigin.batchCode}
                    </span>
                  </div>

                  <div className="py-6 border-b border-[#DFD5C7]">
                    <p className="font-spec text-xs text-[#5A524A] uppercase tracking-wider">
                      Single Origin · {activeOrigin.country}
                    </p>
                    <h3 className="text-3xl font-bold tracking-tight text-[#181512] mt-1">
                      {activeOrigin.name}
                    </h3>
                    <p className="font-editorial italic text-xl text-[#4A3222] mt-2">
                      Tasting Notes: {activeOrigin.notes.join(', ')}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-b border-[#DFD5C7] font-spec text-xs">
                    <div>
                      <span className="block text-[10px] text-[#5A524A]">Elevation</span>
                      <span className="text-[#181512] font-medium tabular-nums">
                        {activeOrigin.altitude}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#5A524A]">Varietal</span>
                      <span className="text-[#181512] font-medium">{activeOrigin.varietal}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#5A524A]">Process</span>
                      <span className="text-[#181512] font-medium">{activeOrigin.process}</span>
                    </div>
                    <div>
                      <span className="block text-[10px] text-[#5A524A]">Roast</span>
                      <span className="text-[#181512] font-medium">
                        {activeOrigin.roastLevel}
                      </span>
                    </div>
                  </div>

                  <div className="pt-5 flex items-center justify-between text-xs text-[#5A524A]">
                    <span>Roasted in small batches · Scandinavia</span>
                    <span className="font-spec font-medium tabular-nums">
                      {activeOrigin.weight}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-[#4C453E] mt-6 leading-relaxed">
                Modular cotton-paper labels adhere cleanly onto the master matte forest pouch,
                allowing seasonal single-origin harvests to swap specs effortlessly.
              </p>
            </div>
          </div>

          {/* Secondary Packaging: Real Takeaway Cup & Real Paper Carrier Bag */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: BRAND_PHOTOS.realTakeawayCup,
                  title: '12oz Takeaway Coffee Cup',
                  caption:
                    'Double-wall warm cream paper cup paired with a matte deep forest green snap lid.',
                  specs: '12 oz Double-Wall · Soy Ink · Plant-Fiber Lid',
                })
              }
              className="group text-left bg-[#FAF7F2] border border-[#DFD5C7] rounded-2xl overflow-hidden shadow-card-flat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3128]"
            >
              <div className="relative aspect-[4/3] w-full bg-[#E8E1D5] overflow-hidden">
                <ResilientImage
                  src={BRAND_PHOTOS.realTakeawayCup}
                  alt="NORD COFFEE real cream takeaway coffee cup with dark forest green lid on oak counter"
                  title="Takeaway Coffee Cup"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF7F2]/90 text-[#181512] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-spec text-[11px] text-[#5A524A]">
                    02 · Takeaway Vessel
                  </p>
                  <h3 className="text-lg font-bold text-[#181512] mt-0.5">
                    12 oz Cream Cup &amp; Forest Lid
                  </h3>
                </div>
                <span className="font-spec text-xs text-[#5A524A]">Compostable</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: BRAND_PHOTOS.realPaperBag,
                  title: 'Retail Kraft Paper Carrier Bag',
                  caption:
                    'Unbleached natural sand carrier bag with twisted handles and deep forest roastery stamp.',
                  specs: '140gsm Recycled Kraft · Soy Ink Screen Print',
                })
              }
              className="group text-left bg-[#FAF7F2] border border-[#DFD5C7] rounded-2xl overflow-hidden shadow-card-flat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3128]"
            >
              <div className="relative aspect-[4/3] w-full bg-[#E8E1D5] overflow-hidden">
                <ResilientImage
                  src={BRAND_PHOTOS.realPaperBag}
                  alt="NORD COFFEE real kraft paper carrier bag with circular roastery stamp"
                  title="Paper Carrier Bag"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF7F2]/90 text-[#181512] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-spec text-[11px] text-[#5A524A]">
                    03 · Retail Carrier Bag
                  </p>
                  <h3 className="text-lg font-bold text-[#181512] mt-0.5">
                    Unbleached Kraft Paper Bag
                  </h3>
                </div>
                <span className="font-spec text-xs text-[#5A524A]">140gsm Kraft</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 09. Stationery Mockups — Real Print Flat-Lay Photography */}
      <section id="stationery" className="py-20 md:py-28 bg-[#FAF7F2] border-b border-[#DFD5C7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-spec text-xs text-[#4A3222] mb-3">
                09. Stationery System &amp; Print
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.025em] text-[#181512]">
                Uncoated cotton &amp;{' '}
                <span className="font-editorial italic font-medium text-[#1C3128]">
                  tactile print.
                </span>
              </h2>
            </div>
            <p className="text-sm text-[#5A524A] max-w-md">
              Real tactile photography of the 600gsm cotton business cards, uncoated A4
              letterhead, forest envelope, and sand thank-you enclosure cards.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Business Cards Real Photography */}
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: BRAND_PHOTOS.realBusinessCards,
                  title: 'Business Cards · 600gsm Cotton Stock',
                  caption:
                    'Duplex deep forest green and warm cream cotton business cards photographed on raw travertine.',
                  specs: '85 × 55 mm · Blind Deboss & Foil · 600gsm Colorplan',
                })
              }
              className="group lg:col-span-6 text-left bg-[#F5F0E8] border border-[#DFD5C7] rounded-2xl overflow-hidden shadow-card-flat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3128]"
            >
              <div className="relative aspect-[4/3] w-full bg-[#E8E1D5] overflow-hidden">
                <ResilientImage
                  src={BRAND_PHOTOS.realBusinessCards}
                  alt="NORD COFFEE real embossed cotton business cards on travertine stone with brass pen"
                  title="NORD COFFEE Business Cards"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF7F2]/90 text-[#181512] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-spec text-[11px] text-[#5A524A]">
                    01 · Business Card System
                  </p>
                  <h3 className="text-lg font-bold text-[#181512] mt-0.5">
                    600gsm Forest &amp; Cream Cotton Cards
                  </h3>
                </div>
                <span className="font-spec text-xs text-[#1C3128]">85 × 55 mm</span>
              </div>
            </button>

            {/* Letterhead + Thank-You Card Real Photography */}
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  src: BRAND_PHOTOS.realStationerySuite,
                  title: 'Letterhead, Envelope & Thank-You Card Suite',
                  caption:
                    'Uncoated cream A4 letterhead, deep forest envelope, and sand thank-you cards printed with Slow Mornings. Better Coffee.',
                  specs: 'A4 120gsm Munken · 148 × 105 mm Sand Cardstock',
                })
              }
              className="group lg:col-span-6 text-left bg-[#F5F0E8] border border-[#DFD5C7] rounded-2xl overflow-hidden shadow-card-flat focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3128]"
            >
              <div className="relative aspect-[4/3] w-full bg-[#E8E1D5] overflow-hidden">
                <ResilientImage
                  src={BRAND_PHOTOS.realStationerySuite}
                  alt="NORD COFFEE real letterhead, deep forest envelope, and thank-you card flat-lay"
                  title="Letterhead & Thank-You Card"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#FAF7F2]/90 text-[#181512] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="p-6 flex items-center justify-between gap-4">
                <div>
                  <p className="font-spec text-[11px] text-[#5A524A]">
                    02 · Correspondence &amp; Enclosure
                  </p>
                  <h3 className="text-lg font-bold text-[#181512] mt-0.5">
                    A4 Letterhead &amp; Thank-You Cards
                  </h3>
                </div>
                <span className="font-spec text-xs text-[#1C3128]">120gsm · 350gsm</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 10. Digital Branding & Brand Guideline Overview */}
      <section id="digital" className="py-20 md:py-28 bg-[#F5F0E8] border-b border-[#DFD5C7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-12">
            <p className="font-spec text-xs text-[#4A3222] mb-3">
              10. Digital Branding &amp; Guideline Overview
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.025em] text-[#181512]">
              Cohesive presence from{' '}
              <span className="font-editorial italic font-medium text-[#1C3128]">
                feed to flagship.
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Instagram Profile Mockup */}
            <div className="lg:col-span-5 bg-[#FAF7F2] border border-[#DFD5C7] rounded-2xl p-6 md:p-8">
              <div className="flex items-center justify-between font-spec text-xs text-[#5A524A] mb-5">
                <span>Instagram Profile Design</span>
                <span>@nordcoffee.roasters</span>
              </div>

              <div className="bg-white border border-[#DFD5C7] rounded-2xl p-5 shadow-card-flat max-w-sm mx-auto">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-[#1C3128] flex items-center justify-center shrink-0">
                    <NordMonogram className="w-9 h-9" color="#F5F0E8" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-[#181512]">nordcoffee.roasters</p>
                    <div className="flex items-center gap-4 text-xs text-[#4C453E] mt-1 tabular-nums">
                      <span>148 posts</span>
                      <span>42.6k followers</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 text-xs text-[#3E3832] space-y-0.5">
                  <p className="font-semibold text-[#181512]">NORD COFFEE</p>
                  <p className="font-editorial italic text-sm text-[#1C3128]">
                    Slow Mornings. Better Coffee.
                  </p>
                  <p className="text-[#5A524A]">
                    Scandinavian specialty roastery · Copenhagen &amp; Worldwide
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-3 my-4 pt-3 border-t border-[#E8E1D5] text-center text-[10px] text-[#5A524A]">
                  {[
                    ['Origins', '#1C3128', '#F5F0E8'],
                    ['Brewing', '#C9B9A3', '#181512'],
                    ['Roastery', '#4A3222', '#F5F0E8'],
                    ['Journal', '#F5F0E8', '#1C3128'],
                  ].map(([title, bg, fg]) => (
                    <div key={title} className="flex flex-col items-center gap-1">
                      <div
                        className="w-11 h-11 rounded-full border border-[#DFD5C7] flex items-center justify-center font-spec text-[9px] font-medium"
                        style={{ backgroundColor: bg, color: fg }}
                      >
                        {title.slice(0, 2).toUpperCase()}
                      </div>
                      <span>{title}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-3 gap-1.5">
                  <div className="aspect-square overflow-hidden rounded-sm">
                    <ResilientImage
                      src={BRAND_PHOTOS.realCoffeeBag}
                      alt="NORD COFFEE 250g bag"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square bg-[#1C3128] text-[#F5F0E8] p-2 flex items-center justify-center text-center rounded-sm">
                    <span className="font-editorial italic text-[11px] leading-tight">
                      Slow Mornings.
                    </span>
                  </div>
                  <div className="aspect-square overflow-hidden rounded-sm">
                    <ResilientImage
                      src={BRAND_PHOTOS.realTakeawayCup}
                      alt="Takeaway cup"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square overflow-hidden rounded-sm">
                    <ResilientImage
                      src={BRAND_PHOTOS.morningRitual}
                      alt="Morning pour-over"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square overflow-hidden rounded-sm">
                    <ResilientImage
                      src={BRAND_PHOTOS.realBusinessCards}
                      alt="NORD COFFEE business cards"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square bg-[#C9B9A3] text-[#181512] p-2 flex flex-col justify-between rounded-sm">
                    <span className="font-spec text-[8px]">RATIO</span>
                    <span className="font-bold text-xs tabular-nums">1 : 16</span>
                  </div>
                  <div className="aspect-square overflow-hidden rounded-sm">
                    <ResilientImage
                      src={BRAND_PHOTOS.beansMacro}
                      alt="Roasted coffee beans"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-square bg-[#FAF7F2] border border-[#DFD5C7] flex items-center justify-center rounded-sm">
                    <NordSealLogo className="w-12 h-12" color="#1C3128" idSuffix="ig" />
                  </div>
                  <div className="aspect-square overflow-hidden rounded-sm">
                    <ResilientImage
                      src={BRAND_PHOTOS.cafeLifestyle}
                      alt="Café lifestyle"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Social Media Templates + Website Hero */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <div className="bg-[#FAF7F2] border border-[#DFD5C7] rounded-2xl p-6 md:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="font-spec text-xs text-[#5A524A]">
                    3 Social Media Templates · 4:5 Feed Format
                  </span>
                  <div className="flex items-center gap-1 bg-[#F5F0E8] border border-[#DFD5C7] p-1 rounded-lg">
                    {(
                      [
                        ['drop', '01. Origin Drop'],
                        ['quote', '02. Brand Quote'],
                        ['brew', '03. Brew Guide'],
                      ] as [SocialTemplateKey, string][]
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setActiveTemplate(key)}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          activeTemplate === key
                            ? 'bg-[#1C3128] text-[#F5F0E8]'
                            : 'text-[#4C453E] hover:bg-[#EAE3D7]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <button
                    type="button"
                    onClick={() => setActiveTemplate('drop')}
                    className={`text-left aspect-[4/5] rounded-xl overflow-hidden bg-[#1C3128] text-[#F5F0E8] p-4 flex flex-col justify-between transition-all ${
                      activeTemplate === 'drop'
                        ? 'ring-2 ring-[#1C3128] ring-offset-2 ring-offset-[#FAF7F2]'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[10px] font-spec text-[#C9B9A3]">
                      <span>NEW HARVEST</span>
                      <span>250G</span>
                    </div>
                    <div className="aspect-[4/3] rounded-md overflow-hidden my-2">
                      <ResilientImage
                        src={BRAND_PHOTOS.realCoffeeBag}
                        alt="NORD COFFEE single origin bag"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold">Guji Uraga, Ethiopia</p>
                      <p className="font-editorial italic text-xs text-[#C9B9A3]">
                        Bergamot · White Peach
                      </p>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTemplate('quote')}
                    className={`text-left aspect-[4/5] rounded-xl overflow-hidden bg-[#F5F0E8] border border-[#DFD5C7] text-[#1C3128] p-5 flex flex-col justify-between transition-all ${
                      activeTemplate === 'quote'
                        ? 'ring-2 ring-[#1C3128] ring-offset-2 ring-offset-[#FAF7F2]'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <NordMonogram className="w-7 h-7" color="#1C3128" />
                    <p className="font-editorial italic font-medium text-2xl leading-tight">
                      Slow Mornings. Better Coffee.
                    </p>
                    <span className="font-spec text-[9px] text-[#5A524A]">
                      NORD COFFEE · COPENHAGEN
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTemplate('brew')}
                    className={`text-left aspect-[4/5] rounded-xl overflow-hidden texture-kraft border border-[#B5A38A] text-[#181512] p-5 flex flex-col justify-between transition-all ${
                      activeTemplate === 'brew'
                        ? 'ring-2 ring-[#1C3128] ring-offset-2 ring-offset-[#FAF7F2]'
                        : 'opacity-85 hover:opacity-100'
                    }`}
                  >
                    <span className="font-spec text-[10px] font-medium text-[#4A3222]">
                      V60 BREW GUIDE
                    </span>
                    <div className="space-y-2 font-spec text-xs">
                      <div className="flex justify-between border-b border-[#4A3222]/20 pb-1">
                        <span>Dose</span>
                        <span className="tabular-nums font-semibold">18 g</span>
                      </div>
                      <div className="flex justify-between border-b border-[#4A3222]/20 pb-1">
                        <span>Water</span>
                        <span className="tabular-nums font-semibold">300 ml</span>
                      </div>
                      <div className="flex justify-between border-b border-[#4A3222]/20 pb-1">
                        <span>Temp</span>
                        <span className="tabular-nums font-semibold">93 °C</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Time</span>
                        <span className="tabular-nums font-semibold">02:45</span>
                      </div>
                    </div>
                    <NordWordmark className="h-3 w-auto" color="#1C3128" />
                  </button>
                </div>
              </div>

              {/* Website Hero Visual */}
              <div className="bg-[#FAF7F2] border border-[#DFD5C7] rounded-2xl p-6 md:p-8">
                <div className="flex items-center justify-between font-spec text-xs text-[#5A524A] mb-4">
                  <span>Website Hero Visual · Desktop Flagship</span>
                  <span>nordcoffee.com</span>
                </div>

                <div className="rounded-xl overflow-hidden border border-[#DFD5C7] bg-[#F5F0E8] shadow-card-flat">
                  <div className="flex items-center justify-between px-4 py-2.5 bg-[#EAE3D7] border-b border-[#DFD5C7] text-[10px] font-spec text-[#5A524A]">
                    <span>NORD COFFEE STOREFRONT</span>
                    <span>1440 × 900</span>
                  </div>

                  <div className="flex items-center justify-between px-6 py-3.5 border-b border-[#DFD5C7] text-xs">
                    <NordWordmark className="h-3.5 w-auto" color="#1C3128" />
                    <div className="hidden sm:flex items-center gap-5 text-[#4C453E] font-medium">
                      <span>Single Origins</span>
                      <span>Subscriptions</span>
                      <span>Brew Guides</span>
                    </div>
                    <span className="px-3 py-1 bg-[#1C3128] text-[#F5F0E8] rounded text-[11px] font-medium">
                      Shop Beans
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 items-stretch">
                    <div className="sm:col-span-6 p-6 flex flex-col justify-center">
                      <p className="font-editorial italic font-medium text-2xl md:text-3xl text-[#181512] leading-tight">
                        Slow Mornings.
                        <br />
                        Better Coffee.
                      </p>
                      <p className="text-xs text-[#5A524A] mt-2.5 leading-relaxed">
                        Light-roasted seasonal harvests shipped fresh from Copenhagen every
                        Tuesday morning.
                      </p>
                      <div className="mt-4">
                        <span className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1C3128] text-[#F5F0E8] text-[11px] font-semibold rounded-md">
                          Explore Winter Harvest
                          <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
                    <div className="sm:col-span-6 min-h-[190px] bg-[#E8E1D5]">
                      <ResilientImage
                        src={BRAND_PHOTOS.realPackagingHero}
                        alt="NORD COFFEE packaging suite storefront banner"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Brand Guideline Overview Executive Summary */}
          <div className="mt-12 bg-[#13221B] text-[#F5F0E8] rounded-2xl p-8 md:p-10 shadow-studio">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#F5F0E8]/15">
              <div>
                <p className="font-spec text-xs text-[#C9B9A3] mb-2">
                  Brand Guideline Overview
                </p>
                <h3 className="text-2xl md:text-3xl font-bold tracking-tight">
                  Ready for global roll-out across print, packaging &amp; digital.
                </h3>
              </div>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#F5F0E8] text-[#13221B] text-xs font-semibold rounded-lg hover:bg-[#FAF7F2] transition-colors whitespace-nowrap shrink-0"
              >
                <Printer className="w-4 h-4" />
                Print / Export Guideline PDF
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-8 text-sm">
              <div>
                <p className="font-spec text-xs text-[#C9B9A3] mb-1.5">01 · Logo System</p>
                <p className="text-[#FAF7F2]/90 leading-relaxed">
                  5 modular lockups (Primary, Seal, Monogram, Horizontal, Vertical) with 1×
                  clear-space grid.
                </p>
              </div>
              <div>
                <p className="font-spec text-xs text-[#C9B9A3] mb-1.5">02 · Color &amp; Type</p>
                <p className="text-[#FAF7F2]/90 leading-relaxed">
                  Deep Forest (#1C3128), Warm Cream (#F5F0E8), Coffee Brown (#4A3222), Muted
                  Sand (#C9B9A3) + Plus Jakarta Sans &amp; Fraunces.
                </p>
              </div>
              <div>
                <p className="font-spec text-xs text-[#C9B9A3] mb-1.5">
                  03 · Print &amp; Packaging
                </p>
                <p className="text-[#FAF7F2]/90 leading-relaxed">
                  250g gusset bags, 12oz takeaway cups, kraft retail bags, cotton business
                  cards, A4 letterhead &amp; enclosures.
                </p>
              </div>
              <div>
                <p className="font-spec text-xs text-[#C9B9A3] mb-1.5">04 · Digital &amp; Photo</p>
                <p className="text-[#FAF7F2]/90 leading-relaxed">
                  Instagram grid system, 3 feed templates, web storefront hero, and morning
                  daylight art direction.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
