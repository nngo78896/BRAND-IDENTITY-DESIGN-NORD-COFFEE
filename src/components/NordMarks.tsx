import React from 'react';

interface MarkProps {
  className?: string;
  color?: string;
}

/**
 * Signature NORD COFFEE Monogram ("The Nordic Portal & Split Bean"):
 * Architectural Scandinavian portal enclosing a sculpted geometric 'N'
 * and rising morning sun anchor.
 */
export const NordMonogram: React.FC<MarkProps> = ({
  className = 'w-16 h-16',
  color = 'currentColor',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="NORD COFFEE Monogram"
    role="img"
  >
    <path
      d="M22 98V56C22 35.0132 39.0132 18 60 18C80.9868 18 98 35.0132 98 56V98"
      stroke={color}
      strokeWidth="6"
      strokeLinecap="square"
    />
    <line
      x1="16"
      y1="98"
      x2="104"
      y2="98"
      stroke={color}
      strokeWidth="6"
      strokeLinecap="square"
    />
    <path
      d="M42 84V48C42 45.2 45.5 44.2 47 46.5L73 81.5C74.5 83.8 78 82.8 78 80V44"
      stroke={color}
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="60" cy="33" r="4.5" fill={color} />
  </svg>
);

/**
 * Custom-crafted geometric SVG wordmark for "NORD"
 * Engineered with architectural proportions, crisp counters, and balanced tracking.
 */
export const NordWordmark: React.FC<MarkProps> = ({
  className = 'h-7 w-auto',
  color = 'currentColor',
}) => (
  <svg
    viewBox="0 0 220 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="NORD"
    role="img"
  >
    {/* N */}
    <path
      d="M8 38V6H14.5L35.5 29.5V6H41.5V38H35L14 14.5V38H8Z"
      fill={color}
    />
    {/* O — pure architectural ring */}
    <path
      d="M78.5 5.5C88.2 5.5 95.5 12.6 95.5 22C95.5 31.4 88.2 38.5 78.5 38.5C68.8 38.5 61.5 31.4 61.5 22C61.5 12.6 68.8 5.5 78.5 5.5ZM78.5 11.2C72.2 11.2 67.8 15.8 67.8 22C67.8 28.2 72.2 32.8 78.5 32.8C84.8 32.8 89.2 28.2 89.2 22C89.2 15.8 84.8 11.2 78.5 11.2Z"
      fill={color}
    />
    {/* R — sculpted geometric leg */}
    <path
      d="M116 38V6H132.5C140.4 6 145.5 10.2 145.5 16.8C145.5 22 142.3 25.7 136.8 27L146.5 38H139L130.1 27.6H122.2V38H116ZM122.2 22.3H132C136.4 22.3 139.2 20.2 139.2 16.8C139.2 13.4 136.4 11.4 132 11.4H122.2V22.3Z"
      fill={color}
    />
    {/* D — architectural half-portal */}
    <path
      d="M167 38V6H181.5C192.6 6 200 12.4 200 22C200 31.6 192.6 38 181.5 38H167ZM173.2 32.4H181.3C188.9 32.4 193.6 28.3 193.6 22C193.6 15.7 188.9 11.6 181.3 11.6H173.2V32.4Z"
      fill={color}
    />
  </svg>
);

/**
 * Primary Stacked Brand Lockup
 */
export const NordPrimaryLogo: React.FC<MarkProps> = ({
  className = '',
  color = 'currentColor',
}) => (
  <div className={`inline-flex flex-col items-center select-none ${className}`} style={{ color }}>
    <NordMonogram className="w-16 h-16 mb-3.5" color={color} />
    <NordWordmark className="h-7 w-auto" color={color} />
    <span className="font-sans font-semibold tracking-[0.38em] text-[10px] leading-none uppercase mt-2.5 opacity-85 pl-[0.38em]">
      COFFEE ROASTERS
    </span>
  </div>
);

/**
 * Horizontal Lockup for Headers, Stationery, and Takeaway Cups
 */
export const NordHorizontalLogo: React.FC<MarkProps> = ({
  className = '',
  color = 'currentColor',
}) => (
  <div className={`inline-flex items-center gap-3.5 select-none ${className}`} style={{ color }}>
    <NordMonogram className="w-10 h-10 shrink-0" color={color} />
    <div className="flex flex-col">
      <div className="flex items-center gap-2.5">
        <NordWordmark className="h-[18px] w-auto" color={color} />
        <span className="font-sans font-semibold tracking-[0.22em] text-[11px] uppercase opacity-80">
          COFFEE
        </span>
      </div>
      <span className="font-editorial italic text-[13px] leading-tight tracking-wide opacity-80 mt-0.5">
        Slow Mornings. Better Coffee.
      </span>
    </div>
  </div>
);

/**
 * Vertical Totem Lockup for Narrow Pouches and Retail Signage
 */
export const NordVerticalLogo: React.FC<MarkProps> = ({
  className = '',
  color = 'currentColor',
}) => (
  <div className={`inline-flex flex-col items-center select-none ${className}`} style={{ color }}>
    <NordMonogram className="w-12 h-12 mb-4" color={color} />
    <div className="h-7 w-px opacity-40 mb-4" style={{ backgroundColor: color }} />
    <NordWordmark className="h-6 w-auto" color={color} />
    <span className="font-sans font-semibold tracking-[0.32em] text-[10px] leading-none uppercase mt-2.5 opacity-80 pl-[0.32em]">
      COFFEE
    </span>
    <span className="font-spec text-[9px] tracking-[0.2em] uppercase mt-3 opacity-65">
      55°40′N · CPH
    </span>
  </div>
);

/**
 * Secondary Roastery Seal / Circular Stamp
 */
export const NordSealLogo: React.FC<MarkProps & { idSuffix?: string }> = ({
  className = 'w-36 h-36',
  color = 'currentColor',
  idSuffix = 'seal',
}) => {
  const pathId = `nord-seal-circle-${idSuffix}`;
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="NORD COFFEE Secondary Roastery Seal"
      role="img"
    >
      <defs>
        <path
          id={pathId}
          d="M 90, 90 m -63, 0 a 63,63 0 1,1 126,0 a 63,63 0 1,1 -126,0"
        />
      </defs>
      <circle cx="90" cy="90" r="84" stroke={color} strokeWidth="1.75" strokeOpacity="0.5" />
      <circle cx="90" cy="90" r="44" stroke={color} strokeWidth="1.75" strokeOpacity="0.5" />
      <text
        fill={color}
        fontSize="10.2"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="600"
        letterSpacing="4"
      >
        <textPath href={`#${pathId}`} startOffset="2%">
          NORD COFFEE · SLOW MORNINGS · BETTER COFFEE ·
        </textPath>
      </text>
      <g transform="translate(56, 56) scale(0.56)">
        <path
          d="M22 98V56C22 35.0132 39.0132 18 60 18C80.9868 18 98 35.0132 98 56V98"
          stroke={color}
          strokeWidth="7.5"
          strokeLinecap="square"
        />
        <line x1="16" y1="98" x2="104" y2="98" stroke={color} strokeWidth="7.5" strokeLinecap="square" />
        <path
          d="M42 84V48C42 45.5 45.2 44.5 46.6 46.6L73.4 81.4C74.8 83.5 78 82.5 78 80V44"
          stroke={color}
          strokeWidth="7.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="60" cy="34" r="4.5" fill={color} />
      </g>
    </svg>
  );
};

/**
 * 4 Architectural Logo Exploration Sketches
 */
export const LogoExplorationSketch: React.FC<{ variant: 1 | 2 | 3 | 4; color?: string }> = ({
  variant,
  color = '#1C3128',
}) => {
  if (variant === 1) {
    return (
      <svg viewBox="0 0 120 120" className="w-24 h-24" fill="none">
        <circle cx="60" cy="54" r="24" stroke={color} strokeWidth="2.5" strokeDasharray="4 4" />
        <path d="M24 64H96" stroke={color} strokeWidth="3" />
        <path d="M34 64C34 80 45.6 92 60 92C74.4 92 86 80 86 64" stroke={color} strokeWidth="3.5" />
        <circle cx="60" cy="44" r="8" stroke={color} strokeWidth="2.5" />
      </svg>
    );
  }
  if (variant === 2) {
    return (
      <svg viewBox="0 0 120 120" className="w-24 h-24" fill="none">
        <rect x="30" y="22" width="60" height="76" rx="30" stroke={color} strokeWidth="3.5" />
        <path
          d="M60 22C66 42 52 58 60 98"
          stroke={color}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <line x1="20" y1="60" x2="100" y2="60" stroke={color} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />
      </svg>
    );
  }
  if (variant === 3) {
    return (
      <svg viewBox="0 0 120 120" className="w-24 h-24" fill="none">
        <path d="M32 90V30L88 90V30" stroke={color} strokeWidth="4.5" strokeLinecap="square" strokeLinejoin="miter" />
        <circle cx="60" cy="60" r="42" stroke={color} strokeWidth="1.5" opacity="0.45" />
        <line x1="60" y1="12" x2="60" y2="26" stroke={color} strokeWidth="2.5" />
      </svg>
    );
  }
  return <NordMonogram className="w-24 h-24" color={color} />;
};

/**
 * Subtle Coffee-Inspired Organic & Architectural Patterns
 */
export const BrandPatternCanvas: React.FC<{
  pattern: 'contours' | 'botanical' | 'portal';
  fgColor: string;
  bgColor: string;
}> = ({ pattern, fgColor, bgColor }) => {
  if (pattern === 'contours') {
    return (
      <svg
        viewBox="0 0 360 220"
        className="w-full h-full object-cover"
        style={{ backgroundColor: bgColor }}
        fill="none"
      >
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={`M-20 ${30 + i * 26} C 80 ${12 + i * 22}, 150 ${66 + i * 22}, 220 ${34 + i * 20} C 280 ${8 + i * 20}, 330 ${50 + i * 18}, 380 ${28 + i * 24}`}
            stroke={fgColor}
            strokeWidth="1.5"
            strokeOpacity={0.28 + (i % 2) * 0.16}
          />
        ))}
      </svg>
    );
  }

  if (pattern === 'botanical') {
    return (
      <svg
        viewBox="0 0 360 220"
        className="w-full h-full object-cover"
        style={{ backgroundColor: bgColor }}
        fill="none"
      >
        {[0, 1, 2].map((col) => (
          <g key={col} transform={`translate(${40 + col * 115}, 15)`} opacity="0.42">
            <path d="M35 190 C 35 130, 42 70, 35 15" stroke={fgColor} strokeWidth="1.8" />
            <ellipse cx="18" cy="54" rx="14" ry="8" transform="rotate(-28 18 54)" stroke={fgColor} strokeWidth="1.5" />
            <ellipse cx="52" cy="82" rx="14" ry="8" transform="rotate(26 52 82)" stroke={fgColor} strokeWidth="1.5" />
            <ellipse cx="18" cy="116" rx="14" ry="8" transform="rotate(-24 18 116)" stroke={fgColor} strokeWidth="1.5" />
            <ellipse cx="52" cy="144" rx="14" ry="8" transform="rotate(24 52 144)" stroke={fgColor} strokeWidth="1.5" />
            <circle cx="35" cy="68" r="4.5" fill={fgColor} />
            <circle cx="35" cy="130" r="4.5" fill={fgColor} />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 220"
      className="w-full h-full object-cover"
      style={{ backgroundColor: bgColor }}
      fill="none"
    >
      {[0, 1, 2, 3, 4].map((x) =>
        [0, 1, 2].map((y) => (
          <g
            key={`${x}-${y}`}
            transform={`translate(${18 + x * 70}, ${14 + y * 68})`}
            opacity="0.34"
          >
            <path
              d="M10 52V28C10 17 18.5 8 29 8C39.5 8 48 17 48 28V52"
              stroke={fgColor}
              strokeWidth="1.8"
            />
            <line x1="6" y1="52" x2="52" y2="52" stroke={fgColor} strokeWidth="1.8" />
            <circle cx="29" cy="21" r="2.4" fill={fgColor} />
          </g>
        ))
      )}
    </svg>
  );
};
