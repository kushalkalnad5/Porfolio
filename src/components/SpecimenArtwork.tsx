import { useState } from 'react';
import type { SpecimenVariant } from '../data/projects';

interface SpecimenArtworkProps {
  variant: SpecimenVariant;
  title: string;
  category: string;
  indexNumber: string;
  imageUrl?: string;
  aspectClass?: string;
  caption?: string;
}

export function SpecimenArtwork({
  variant,
  title,
  category,
  indexNumber,
  imageUrl,
  aspectClass = 'aspect-[4/3]',
  caption,
}: SpecimenArtworkProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#EAE8E1] ${aspectClass}`}>
        <img
          src={imageUrl}
          alt={`${title} — ${category}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full overflow-hidden border border-[#DAD9D4] bg-[#ECEAE3] ${aspectClass}`}
      aria-label={`${title} visual placeholder`}
    >
      <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]">
        {variant === 'identity' && <IdentityPlate indexNumber={indexNumber} />}
        {variant === 'packaging' && <PackagingPlate indexNumber={indexNumber} />}
        {variant === 'marketing' && <MarketingPlate indexNumber={indexNumber} />}
        {variant === 'signage' && <SignagePlate indexNumber={indexNumber} />}
        {variant === 'typography' && <TypographyPlate indexNumber={indexNumber} />}
        {variant === 'digital' && <DigitalPlate indexNumber={indexNumber} />}
        {variant === 'behance' && <IdentityPlate indexNumber={indexNumber} />}
      </div>

      {/* Subtle architectural label indicating editable artwork slot */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-[#DAD9D4]/80 bg-[#F5F4F0]/90 px-4 py-2.5 text-[11px] tracking-[0.12em] text-[#6E6D68]">
        <span className="truncate">{caption || `ARTWORK SLOT · ${category.toUpperCase()}`}</span>
        <span className="ml-3 shrink-0 tabular-nums text-[#171717]">PLATE {indexNumber}</span>
      </div>
    </div>
  );
}

function IdentityPlate({ indexNumber }: { indexNumber: string }) {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" role="img" aria-hidden="true">
      <rect width="800" height="600" fill="#EAE8E1" />
      <g stroke="#DAD9D4" strokeWidth="1">
        <line x1="120" y1="0" x2="120" y2="600" />
        <line x1="400" y1="0" x2="400" y2="600" />
        <line x1="680" y1="0" x2="680" y2="600" />
        <line x1="0" y1="120" x2="800" y2="120" />
        <line x1="0" y1="300" x2="800" y2="300" />
        <line x1="0" y1="480" x2="800" y2="480" />
      </g>
      <circle cx="400" cy="285" r="145" fill="none" stroke="#171717" strokeWidth="1.5" />
      <circle cx="400" cy="285" r="92" fill="#171717" />
      <circle cx="452" cy="233" r="24" fill="#C7FF45" />
      <rect x="336" y="276" width="128" height="18" fill="#F5F4F0" />
      <text
        x="140"
        y="96"
        fill="#6E6D68"
        fontSize="14"
        fontFamily="Manrope, sans-serif"
        letterSpacing="3"
      >
        GRID RATIO 1:1.618 — {indexNumber}
      </text>
    </svg>
  );
}

function PackagingPlate({ indexNumber }: { indexNumber: string }) {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" role="img" aria-hidden="true">
      <rect width="800" height="600" fill="#E5E3DC" />
      {/* Structural dieline schematic */}
      <g stroke="#171717" strokeWidth="1.5" fill="none">
        <rect x="170" y="130" width="150" height="310" fill="#F5F4F0" />
        <rect x="320" y="130" width="160" height="310" fill="#171717" />
        <rect x="480" y="130" width="150" height="310" fill="#F5F4F0" />
        <polygon points="320,130 345,78 455,78 480,130" strokeDasharray="6 4" />
        <polygon points="320,440 345,492 455,492 480,440" strokeDasharray="6 4" />
      </g>
      <rect x="348" y="210" width="104" height="104" fill="#C7FF45" />
      <line x1="170" y1="210" x2="320" y2="210" stroke="#DAD9D4" strokeWidth="1.5" />
      <line x1="480" y1="360" x2="630" y2="360" stroke="#DAD9D4" strokeWidth="1.5" />
      <text
        x="170"
        y="95"
        fill="#6E6D68"
        fontSize="14"
        fontFamily="Manrope, sans-serif"
        letterSpacing="3"
      >
        STRUCTURAL DIELINE · BLEED 3MM — {indexNumber}
      </text>
    </svg>
  );
}

function MarketingPlate({ indexNumber }: { indexNumber: string }) {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" role="img" aria-hidden="true">
      <rect width="800" height="600" fill="#EFECE5" />
      <rect x="90" y="85" width="290" height="400" fill="#171717" />
      <rect x="410" y="85" width="300" height="190" fill="#F5F4F0" stroke="#171717" strokeWidth="1.5" />
      <rect x="410" y="295" width="300" height="190" fill="#C7FF45" />
      <text
        x="120"
        y="165"
        fill="#F5F4F0"
        fontSize="44"
        fontFamily="DM Serif Display, Georgia, serif"
      >
        Campaign
      </text>
      <text
        x="120"
        y="215"
        fill="#C7FF45"
        fontSize="44"
        fontFamily="DM Serif Display, Georgia, serif"
        fontStyle="italic"
      >
        Collateral
      </text>
      <line x1="120" y1="420" x2="340" y2="420" stroke="#777777" strokeWidth="1.5" />
      <text
        x="435"
        y="345"
        fill="#171717"
        fontSize="14"
        fontFamily="Manrope, sans-serif"
        fontWeight="700"
        letterSpacing="2.5"
      >
        PRINT + DIGITAL SUITE · {indexNumber}
      </text>
    </svg>
  );
}

function SignagePlate({ indexNumber }: { indexNumber: string }) {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" role="img" aria-hidden="true">
      <rect width="800" height="600" fill="#1E1E1D" />
      <g stroke="#323230" strokeWidth="1">
        <line x1="0" y1="150" x2="800" y2="150" />
        <line x1="0" y1="300" x2="800" y2="300" />
        <line x1="0" y1="450" x2="800" y2="450" />
        <line x1="200" y1="0" x2="200" y2="600" />
        <line x1="400" y1="0" x2="400" y2="600" />
        <line x1="600" y1="0" x2="600" y2="600" />
      </g>
      <rect x="85" y="135" width="630" height="290" fill="#F5F4F0" />
      <rect x="85" y="135" width="170" height="290" fill="#C7FF45" />
      <text
        x="290"
        y="255"
        fill="#171717"
        fontSize="52"
        fontFamily="DM Serif Display, Georgia, serif"
      >
        Large Format
      </text>
      <text
        x="290"
        y="310"
        fill="#6E6D68"
        fontSize="18"
        fontFamily="Manrope, sans-serif"
        letterSpacing="4"
      >
        SCALE 1:10 · CMYK PRE-PRESS — {indexNumber}
      </text>
      {/* Grommet crop marks */}
      <circle cx="105" cy="155" r="5" fill="#171717" />
      <circle cx="695" cy="155" r="5" fill="#171717" />
      <circle cx="105" cy="405" r="5" fill="#171717" />
      <circle cx="695" cy="405" r="5" fill="#171717" />
    </svg>
  );
}

function TypographyPlate({ indexNumber }: { indexNumber: string }) {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" role="img" aria-hidden="true">
      <rect width="800" height="600" fill="#F5F4F0" />
      <line x1="60" y1="300" x2="740" y2="300" stroke="#C7FF45" strokeWidth="20" />
      <text
        x="75"
        y="340"
        fill="#171717"
        fontSize="240"
        fontFamily="DM Serif Display, Georgia, serif"
      >
        Aa
      </text>
      <text
        x="430"
        y="255"
        fill="#171717"
        fontSize="78"
        fontFamily="DM Serif Display, Georgia, serif"
        fontStyle="italic"
      >
        Form
      </text>
      <text
        x="430"
        y="345"
        fill="#6E6D68"
        fontSize="16"
        fontFamily="Manrope, sans-serif"
        letterSpacing="3"
      >
        TYPE SPECIMEN · {indexNumber}
      </text>
      <rect x="60" y="75" width="680" height="410" fill="none" stroke="#DAD9D4" strokeWidth="1.5" />
    </svg>
  );
}

function DigitalPlate({ indexNumber }: { indexNumber: string }) {
  return (
    <svg viewBox="0 0 800 600" className="h-full w-full" role="img" aria-hidden="true">
      <rect width="800" height="600" fill="#E8E6DF" />
      <rect x="110" y="95" width="240" height="360" fill="#171717" />
      <rect x="380" y="95" width="240" height="360" fill="#F5F4F0" stroke="#171717" strokeWidth="1.5" />
      <rect x="650" y="95" width="120" height="360" fill="#C7FF45" />
      <circle cx="230" cy="275" r="56" fill="#C7FF45" />
      <rect x="410" y="135" width="180" height="16" fill="#171717" />
      <rect x="410" y="165" width="120" height="10" fill="#777777" />
      <rect x="410" y="220" width="180" height="180" fill="#EAE8E1" />
      <text
        x="110"
        y="74"
        fill="#6E6D68"
        fontSize="14"
        fontFamily="Manrope, sans-serif"
        letterSpacing="3"
      >
        CAROUSEL & SOCIAL GRID · {indexNumber}
      </text>
    </svg>
  );
}

export function AboutComposition() {
  return (
    <div className="relative h-full min-h-[420px] w-full overflow-hidden border border-[#DAD9D4] bg-[#171717] p-8 text-[#F5F4F0] sm:p-10">
      {/* Editorial print-registration grid composition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, #DAD9D4 1px, transparent 1px), linear-gradient(to bottom, #DAD9D4 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-10">
        <div className="flex items-start justify-between border-b border-[#F5F4F0]/20 pb-6">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.2em] text-[#C7FF45]">
              STUDIO MONOGRAPH
            </p>
            <p className="mt-1 text-xs text-[#DAD9D4]">VISUAL COMMUNICATION & PRINT</p>
          </div>
          <span className="font-mono text-xs tabular-nums text-[#DAD9D4]">2026</span>
        </div>

        <div className="my-auto py-4">
          <div className="relative inline-block">
            <span className="block font-editorial text-7xl leading-none tracking-tight text-[#F5F4F0] sm:text-8xl">
              KK.
            </span>
            <div className="mt-4 h-1.5 w-24 bg-[#C7FF45]" />
          </div>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-[#DAD9D4]">
            Balancing expressive editorial form with technical pre-press precision and visual clarity.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 border-t border-[#F5F4F0]/20 pt-6 text-[11px] tracking-[0.14em] text-[#DAD9D4]">
          <div>
            <span className="block text-[#777777]">FOCUS</span>
            <span className="mt-1 block text-[#F5F4F0]">IDENTITY</span>
          </div>
          <div>
            <span className="block text-[#777777]">CRAFT</span>
            <span className="mt-1 block text-[#F5F4F0]">TYPOGRAPHY</span>
          </div>
          <div>
            <span className="block text-[#777777]">EXECUTION</span>
            <span className="mt-1 block text-[#F5F4F0]">PRINT & DIGITAL</span>
          </div>
        </div>
      </div>
    </div>
  );
}
