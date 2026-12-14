import React, { useState } from 'react';
import { Check, Copy, Grid } from 'lucide-react';
import { BRAND_COLORS, LOGO_USAGE_RULES } from '../data/brandData';
import {
  BrandPatternCanvas,
  LogoExplorationSketch,
  NordHorizontalLogo,
  NordMonogram,
  NordPrimaryLogo,
  NordSealLogo,
  NordVerticalLogo,
} from './NordMarks';

type LogoVariantKey = 'primary' | 'secondary' | 'monogram' | 'horizontal' | 'vertical';
type ColorwayKey = 'forest-cream' | 'cream-forest' | 'brown-sand' | 'mono-black' | 'mono-white';
type PatternKey = 'contours' | 'botanical' | 'portal';

const EXPLORATIONS: {
  id: 1 | 2 | 3 | 4;
  code: string;
  title: string;
  note: string;
  selected?: boolean;
}[] = [
  {
    id: 1,
    code: 'Sketch 01',
    title: 'Horizon Cup',
    note: 'Early study merging a filter cup silhouette with a rising Nordic sun arc.',
  },
  {
    id: 2,
    code: 'Sketch 02',
    title: 'Split Bean Monolith',
    note: 'Pure bean geometry; memorable but lacked architectural Nord character.',
  },
  {
    id: 3,
    code: 'Sketch 03',
    title: 'Compass N',
    note: 'Directional North compass mark; crisp at small sizes yet too rigid.',
  },
  {
    id: 4,
    code: 'Selected · 04',
    title: 'Nordic Portal & Bean',
    note: 'Harmonizes the architectural window arch, rising sun point, and organic N cleft.',
    selected: true,
  },
];

const COLORWAYS: Record<
  ColorwayKey,
  { label: string; bg: string; fg: string; border: string }
> = {
  'forest-cream': {
    label: 'Forest on Cream',
    bg: '#F5F0E8',
    fg: '#1C3128',
    border: '#DFD5C7',
  },
  'cream-forest': {
    label: 'Cream on Forest',
    bg: '#1C3128',
    fg: '#F5F0E8',
    border: '#111F19',
  },
  'brown-sand': {
    label: 'Brown on Sand',
    bg: '#C9B9A3',
    fg: '#4A3222',
    border: '#B8A68E',
  },
  'mono-black': {
    label: 'Black Monochrome',
    bg: '#FFFFFF',
    fg: '#111111',
    border: '#E5E5E5',
  },
  'mono-white': {
    label: 'White Monochrome',
    bg: '#111111',
    fg: '#FFFFFF',
    border: '#2A2A2A',
  },
};

export const IdentitySystemSection: React.FC = () => {
  const [selectedExploration, setSelectedExploration] = useState<1 | 2 | 3 | 4>(4);
  const [logoVariant, setLogoVariant] = useState<LogoVariantKey>('primary');
  const [colorway, setColorway] = useState<ColorwayKey>('cream-forest');
  const [showClearSpace, setShowClearSpace] = useState(true);

  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [typePreviewText, setTypePreviewText] = useState(
    'Slow Mornings. Better Coffee.'
  );
  const [typeScalePreset, setTypeScalePreset] = useState<'editorial' | 'display' | 'label'>(
    'editorial'
  );
  const [activePattern, setActivePattern] = useState<PatternKey>('contours');

  const activePalette = COLORWAYS[colorway];

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1800);
  };

  return (
    <>
      {/* 04. Logo Exploration */}
      <section id="identity" className="py-20 md:py-28 bg-[#F5F0E8] border-b border-[#DFD5C7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
            <div className="lg:col-span-5">
              <p className="font-spec text-xs text-[#4A3222] mb-3">04. Logo Exploration</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.025em] leading-[1.08] text-[#181512]">
                Distilling Nordic light into{' '}
                <span className="font-editorial italic font-medium text-[#1C3128]">
                  one enduring mark.
                </span>
              </h2>
            </div>
            <div className="lg:col-span-7 flex items-end">
              <p className="text-[16px] leading-[1.7] text-[#4C453E]">
                Four structural geometry studies explored how Scandinavian architectural form
                can carry the organic warmth of specialty coffee. The final mark unites a
                morning window portal, a rising sun point, and a sculpted N diagonal.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPLORATIONS.map((item) => {
              const active = selectedExploration === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedExploration(item.id)}
                  className={`text-left rounded-xl p-6 border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3128] ${
                    active
                      ? 'bg-[#1C3128] text-[#F5F0E8] border-[#1C3128] shadow-studio'
                      : 'bg-[#FAF7F2] text-[#181512] border-[#DFD5C7] hover:border-[#C9B9A3]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`font-spec text-xs ${
                        active ? 'text-[#C9B9A3]' : 'text-[#5A524A]'
                      }`}
                    >
                      {item.code}
                    </span>
                    {item.selected && (
                      <span
                        className={`font-spec text-[11px] font-medium ${
                          active ? 'text-[#FAF7F2]' : 'text-[#1C3128]'
                        }`}
                      >
                        Selected
                      </span>
                    )}
                  </div>

                  <div
                    className={`h-32 rounded-lg flex items-center justify-center mb-5 ${
                      active ? 'bg-[#111F19]' : 'bg-[#F5F0E8]'
                    }`}
                  >
                    <LogoExplorationSketch
                      variant={item.id}
                      color={active ? '#F5F0E8' : '#1C3128'}
                    />
                  </div>

                  <h3 className="text-base font-bold tracking-tight">{item.title}</h3>
                  <p
                    className={`text-sm mt-1.5 leading-relaxed ${
                      active ? 'text-[#DFD5C7]' : 'text-[#5A524A]'
                    }`}
                  >
                    {item.note}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05. Final Logo System */}
      <section id="guidelines" className="py-20 md:py-28 bg-[#FAF7F2] border-b border-[#DFD5C7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-spec text-xs text-[#4A3222] mb-3">05. Final Logo System</p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.025em] text-[#181512]">
                Modular lockups across{' '}
                <span className="font-editorial italic font-medium text-[#1C3128]">
                  every vessel.
                </span>
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowClearSpace((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                showClearSpace
                  ? 'bg-[#1C3128] text-[#F5F0E8] border-[#1C3128]'
                  : 'bg-[#F5F0E8] text-[#181512] border-[#C9B9A3] hover:bg-[#EAE3D7]'
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              {showClearSpace ? 'Hide Clear-Space Grid' : 'Show Clear-Space Grid'}
            </button>
          </div>

          {/* Interactive Logo Controls */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-[#F5F0E8] border border-[#DFD5C7] rounded-xl p-3">
            <div className="flex flex-wrap items-center gap-1">
              {(
                [
                  ['primary', 'Primary Lockup'],
                  ['secondary', 'Secondary Seal'],
                  ['monogram', 'Monogram'],
                  ['horizontal', 'Horizontal'],
                  ['vertical', 'Vertical'],
                ] as [LogoVariantKey, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLogoVariant(key)}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    logoVariant === key
                      ? 'bg-[#1C3128] text-[#F5F0E8]'
                      : 'text-[#4C453E] hover:bg-[#EAE3D7]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(Object.keys(COLORWAYS) as ColorwayKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setColorway(key)}
                  className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    colorway === key
                      ? 'border-[#1C3128] bg-[#FAF7F2] text-[#181512]'
                      : 'border-transparent text-[#5A524A] hover:bg-[#EAE3D7]'
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-black/20 shrink-0"
                    style={{ backgroundColor: COLORWAYS[key].bg }}
                    aria-hidden="true"
                  />
                  {COLORWAYS[key].label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Main Stage */}
          <div
            className="relative rounded-2xl border p-14 md:p-24 min-h-[360px] flex items-center justify-center transition-colors duration-200 overflow-hidden shadow-studio"
            style={{
              backgroundColor: activePalette.bg,
              color: activePalette.fg,
              borderColor: activePalette.border,
            }}
          >
            {showClearSpace && (
              <div
                className="absolute inset-6 md:inset-10 border border-dashed pointer-events-none flex items-start justify-between p-3"
                style={{ borderColor: `${activePalette.fg}40` }}
                aria-hidden="true"
              >
                <span className="font-spec text-[10px] opacity-70">
                  1X CLEAR SPACE · MIN HEIGHT 24PX DIGITAL / 12MM PRINT
                </span>
                <span className="font-spec text-[10px] opacity-70 uppercase">
                  {logoVariant} · {activePalette.label}
                </span>
              </div>
            )}

            <div
              className={`relative z-10 p-8 ${
                showClearSpace ? 'border border-dotted' : ''
              }`}
              style={
                showClearSpace ? { borderColor: `${activePalette.fg}50` } : undefined
              }
            >
              {logoVariant === 'primary' && (
                <NordPrimaryLogo className="scale-110" color={activePalette.fg} />
              )}
              {logoVariant === 'secondary' && (
                <NordSealLogo
                  className="w-48 h-48"
                  color={activePalette.fg}
                  idSuffix="stage"
                />
              )}
              {logoVariant === 'monogram' && (
                <NordMonogram className="w-32 h-32" color={activePalette.fg} />
              )}
              {logoVariant === 'horizontal' && (
                <NordHorizontalLogo className="scale-110" color={activePalette.fg} />
              )}
              {logoVariant === 'vertical' && (
                <NordVerticalLogo className="scale-110" color={activePalette.fg} />
              )}
            </div>
          </div>

          {/* Black & White + Variations Matrix */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
            <div className="bg-[#FFFFFF] text-[#111111] border border-[#E5E5E5] rounded-xl p-6 flex flex-col items-center justify-between min-h-[200px]">
              <span className="font-spec text-[11px] text-[#555555] self-start">
                Monochrome Positive
              </span>
              <NordPrimaryLogo className="scale-90" color="#111111" />
              <span className="font-spec text-[10px] text-[#555555] self-end">
                #111111 ON #FFFFFF
              </span>
            </div>

            <div className="bg-[#111111] text-[#FFFFFF] border border-[#2A2A2A] rounded-xl p-6 flex flex-col items-center justify-between min-h-[200px]">
              <span className="font-spec text-[11px] text-[#B0B0B0] self-start">
                Monochrome Reversed
              </span>
              <NordPrimaryLogo className="scale-90" color="#FFFFFF" />
              <span className="font-spec text-[10px] text-[#B0B0B0] self-end">
                #FFFFFF ON #111111
              </span>
            </div>

            <div className="bg-[#F5F0E8] text-[#1C3128] border border-[#DFD5C7] rounded-xl p-6 flex flex-col items-center justify-between min-h-[200px]">
              <span className="font-spec text-[11px] text-[#5A524A] self-start">
                Secondary Roastery Seal
              </span>
              <NordSealLogo className="w-28 h-28" color="#1C3128" idSuffix="card" />
              <span className="font-spec text-[10px] text-[#5A524A] self-end">
                STAMPS &amp; CARRIER BAGS
              </span>
            </div>

            <div className="bg-[#4A3222] text-[#F5F0E8] border border-[#3B271A] rounded-xl p-6 flex flex-col items-center justify-between min-h-[200px]">
              <span className="font-spec text-[11px] text-[#C9B9A3] self-start">
                Horizontal Lockup
              </span>
              <NordHorizontalLogo className="scale-90" color="#F5F0E8" />
              <span className="font-spec text-[10px] text-[#C9B9A3] self-end">
                CUPS &amp; DIGITAL NAV
              </span>
            </div>
          </div>

          {/* Usage Rules */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="bg-[#F5F0E8] border border-[#DFD5C7] rounded-xl p-7">
              <p className="font-spec text-xs font-medium text-[#1C3128] mb-3">
                Approved Usage · Do
              </p>
              <ul className="space-y-3 text-sm text-[#3E3832]">
                {LOGO_USAGE_RULES.dos.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-spec text-xs font-medium text-[#1C3128] mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F5F0E8] border border-[#DFD5C7] rounded-xl p-7">
              <p className="font-spec text-xs font-medium text-[#7D2E2E] mb-3">
                Prohibited Usage · Don’t
              </p>
              <ul className="space-y-3 text-sm text-[#3E3832]">
                {LOGO_USAGE_RULES.donts.map((rule, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="font-spec text-xs font-medium text-[#7D2E2E] mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 06. Color & Typography System */}
      <section className="py-20 md:py-28 bg-[#F5F0E8] border-b border-[#DFD5C7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="mb-12">
            <p className="font-spec text-xs text-[#4A3222] mb-3">
              06. Color &amp; Typography System
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.025em] text-[#181512]">
              Earth-drawn pigments &amp;{' '}
              <span className="font-editorial italic font-medium text-[#1C3128]">
                expressive type.
              </span>
            </h2>
          </div>

          {/* 4 Color Swatches */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRAND_COLORS.map((swatch) => {
              const isCopied = copiedHex === swatch.hex;
              return (
                <div
                  key={swatch.id}
                  className="bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl overflow-hidden flex flex-col justify-between shadow-card-flat"
                >
                  <button
                    type="button"
                    onClick={() => handleCopyHex(swatch.hex)}
                    className="h-44 p-5 flex flex-col justify-between text-left transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C3128]"
                    style={{ backgroundColor: swatch.hex, color: swatch.textColor }}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="font-spec text-xs opacity-85">{swatch.pantone}</span>
                      <span className="inline-flex items-center gap-1.5 font-spec text-[11px] font-medium opacity-95">
                        {isCopied ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Copied
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> {swatch.hex}
                          </>
                        )}
                      </span>
                    </div>
                    <div>
                      <p className="text-lg font-bold tracking-tight">{swatch.name}</p>
                      <p className="text-xs opacity-85">{swatch.role}</p>
                    </div>
                  </button>

                  <div className="p-5 space-y-3">
                    <div className="space-y-1 font-spec text-xs text-[#4C453E]">
                      <div className="flex justify-between">
                        <span className="text-[#5A524A]">HEX</span>
                        <span className="font-medium text-[#181512]">{swatch.hex}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#5A524A]">RGB</span>
                        <span>{swatch.rgb}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#5A524A]">CMYK</span>
                        <span>{swatch.cmyk}</span>
                      </div>
                    </div>
                    <p className="text-xs text-[#5A524A] pt-3 border-t border-[#E8E1D5] leading-relaxed">
                      {swatch.usage}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Color Proportion Bar */}
          <div className="mt-6 bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <p className="text-sm font-semibold text-[#181512]">
                Palette Balance &amp; Visual Weight
              </p>
              <p className="font-spec text-xs text-[#5A524A]">
                45% Cream · 25% Forest · 15% Coffee Brown · 15% Muted Sand
              </p>
            </div>
            <div className="h-4 w-full rounded-md overflow-hidden flex border border-[#DFD5C7]">
              {BRAND_COLORS.map((c) => (
                <div
                  key={c.id}
                  style={{ width: `${c.proportion}%`, backgroundColor: c.hex }}
                  title={`${c.name} (${c.proportion}%)`}
                />
              ))}
            </div>
          </div>

          {/* Typography System & Interactive Specimen */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-10">
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl p-6">
                <p className="font-spec text-xs text-[#5A524A]">Primary Geometric Sans</p>
                <p className="text-3xl font-bold tracking-[-0.03em] text-[#181512] mt-2">
                  Plus Jakarta Sans
                </p>
                <p className="text-sm text-[#4C453E] mt-2 leading-relaxed">
                  Sharp contemporary geometric architecture with wide tracking options for
                  packaging headers, UI controls, and crisp editorial legibility.
                </p>
                <p className="font-sans text-xs font-semibold tracking-[0.18em] text-[#1C3128] mt-4 pt-3 border-t border-[#E8E1D5]">
                  ABCDEFGHIJKLMNOPQRSTUVWXYZ · 0123456789
                </p>
              </div>

              <div className="bg-[#FAF7F2] border border-[#DFD5C7] rounded-xl p-6">
                <p className="font-spec text-xs text-[#5A524A]">Expressive Editorial Serif</p>
                <p className="font-editorial italic text-4xl font-medium text-[#1C3128] mt-2">
                  Fraunces
                </p>
                <p className="text-sm text-[#4C453E] mt-2 leading-relaxed">
                  Sculpted soft-serif warmth with optical sizing reserved for the brand
                  mantra, origin storytelling, and tasting note poetry.
                </p>
                <p className="font-editorial italic text-lg text-[#4A3222] mt-4 pt-3 border-t border-[#E8E1D5]">
                  Aa Bb Cc · Slow Mornings. Better Coffee.
                </p>
              </div>
            </div>

            {/* Interactive Type Playground */}
            <div className="lg:col-span-7 bg-[#13221B] text-[#F5F0E8] rounded-xl p-7 md:p-8 flex flex-col justify-between shadow-studio">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                  <span className="font-spec text-xs text-[#C9B9A3]">
                    Interactive Specimen Tester
                  </span>
                  <div className="flex items-center gap-1 bg-[#1C3128] p-1 rounded-lg">
                    {(
                      [
                        ['editorial', 'Fraunces Italic'],
                        ['display', 'Jakarta Bold'],
                        ['label', 'Origin Spec'],
                      ] as const
                    ).map(([key, label]) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setTypeScalePreset(key)}
                        className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                          typeScalePreset === key
                            ? 'bg-[#F5F0E8] text-[#13221B]'
                            : 'text-[#C9B9A3] hover:text-[#FAF7F2]'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>

                <label htmlFor="nord-type-tester" className="sr-only">
                  Edit live typography sample
                </label>
                <textarea
                  id="nord-type-tester"
                  rows={3}
                  value={typePreviewText}
                  onChange={(e) => setTypePreviewText(e.target.value)}
                  className={`w-full bg-transparent border border-[#F5F0E8]/20 rounded-xl p-5 focus:outline-none focus:border-[#C9B9A3] resize-none ${
                    typeScalePreset === 'editorial'
                      ? 'font-editorial italic font-medium text-4xl md:text-5xl leading-[1.1] text-[#FAF7F2]'
                      : typeScalePreset === 'display'
                      ? 'font-sans font-bold text-3xl md:text-4xl tracking-[-0.03em] leading-[1.1] text-[#FAF7F2]'
                      : 'font-spec text-lg md:text-xl tracking-[0.14em] uppercase leading-relaxed text-[#C9B9A3]'
                  }`}
                />
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6 pt-5 border-t border-[#F5F0E8]/15 font-spec text-xs text-[#C9B9A3]">
                <div>
                  <span className="block text-[10px] opacity-70">Hero Display</span>
                  <span className="text-[#FAF7F2]">76px / 0.98</span>
                </div>
                <div>
                  <span className="block text-[10px] opacity-70">Editorial Accent</span>
                  <span className="text-[#FAF7F2]">48px / 1.08</span>
                </div>
                <div>
                  <span className="block text-[10px] opacity-70">Body Prose</span>
                  <span className="text-[#FAF7F2]">16px / 1.68</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 07. Graphic Elements & Patterns */}
      <section className="py-20 md:py-28 bg-[#FAF7F2] border-b border-[#DFD5C7]">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="font-spec text-xs text-[#4A3222] mb-3">
                07. Graphic Elements &amp; Patterns
              </p>
              <h2 className="text-3xl md:text-5xl font-bold tracking-[-0.025em] text-[#181512]">
                Organic motifs of{' '}
                <span className="font-editorial italic font-medium text-[#1C3128]">
                  origin &amp; roast.
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F5F0E8] border border-[#DFD5C7] rounded-lg">
              {(
                [
                  ['contours', 'Elevation Contours'],
                  ['botanical', 'Coffee Botanical'],
                  ['portal', 'Portal Repeat'],
                ] as [PatternKey, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActivePattern(key)}
                  className={`px-3.5 py-2 rounded-md text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    activePattern === key
                      ? 'bg-[#1C3128] text-[#F5F0E8]'
                      : 'text-[#4C453E] hover:bg-[#EAE3D7]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-xl overflow-hidden border border-[#DFD5C7] bg-[#F5F0E8]">
              <div className="h-56">
                <BrandPatternCanvas
                  pattern={activePattern}
                  fgColor="#1C3128"
                  bgColor="#F5F0E8"
                />
              </div>
              <div className="p-4 bg-[#FAF7F2] border-t border-[#DFD5C7] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#181512]">Tissue &amp; Sleeve Print</span>
                <span className="font-spec text-[#5A524A]">Forest on Cream</span>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#111F19] bg-[#1C3128]">
              <div className="h-56">
                <BrandPatternCanvas
                  pattern={activePattern}
                  fgColor="#F5F0E8"
                  bgColor="#1C3128"
                />
              </div>
              <div className="p-4 bg-[#111F19] border-t border-[#F5F0E8]/10 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#FAF7F2]">Pouch Gusset Texture</span>
                <span className="font-spec text-[#C9B9A3]">Cream on Forest</span>
              </div>
            </div>

            <div className="rounded-xl overflow-hidden border border-[#B8A68E] bg-[#C9B9A3]">
              <div className="h-56">
                <BrandPatternCanvas
                  pattern={activePattern}
                  fgColor="#4A3222"
                  bgColor="#C9B9A3"
                />
              </div>
              <div className="p-4 bg-[#DFD5C7] border-t border-[#B8A68E] flex items-center justify-between text-xs">
                <span className="font-semibold text-[#181512]">Kraft Interior Pattern</span>
                <span className="font-spec text-[#4A3222]">Brown on Sand</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
